// 浏览器端地图（高德 JS API 2.0）：地点搜索、逆地址解析走服务端 /api/map 转发，Key 不下发。
// 与生态伙伴系统 qm-sale-web 的 src/components/map/tmap.ts 同一套（2026-12-21 移植）。坐标为 GCJ-02，不用换算。

/** 坐标保留 6 位小数 */
const round6 = (n: number) => Math.round(n * 1e6) / 1e6

export interface PlaceHit {
  id: string
  title: string
  /** 已去掉省市区前缀，并带上地点名 */
  address: string
  province: string
  city: string
  district: string
  adcode: string
  lng: number
  lat: number
}

export interface GeoResult {
  province: string
  city: string
  district: string
  adcode: string
  address: string
}

export interface MapHandle {
  /** 点击地图（高德 JS API 2.0 点底图地标不给名称，poiName 总是空；附近 30 米内的地点由逆地址解析带上） */
  onClick(cb: (lng: number, lat: number, poiName?: string) => void): void
  /** 放置（或移动）标记；传 null 移除 */
  setMarker(p: { lng: number; lat: number } | null): void
  setCenter(lng: number, lat: number, zoom?: number): void
  destroy(): void
}

// ---------- 文本整理 ----------

/** 去掉开头的省 / 市 / 区，只留详细地址 */
export function stripRegionPrefix(text: string, parts: ReadonlyArray<string | undefined>): string {
  let out = text.trim()
  for (const part of parts) {
    if (part && out.startsWith(part)) out = out.slice(part.length)
  }
  return out.trim()
}

/**
 * 地址后面带上地点名：地址里已有地点名就不重复；地点名本身以地址开头（如“长椿街东里20号楼-1单元”）就只用地点名；
 * 地址结尾与地点名开头重叠（至少 2 个字）时去掉最长的重叠再拼（“三庙小区-长椿街东里” + “长椿街东里20号楼”）。
 */
export function withTitle(address: string, title: string): string {
  if (!address || title.startsWith(address)) return title
  if (address.includes(title)) return address
  for (let k = Math.min(address.length, title.length); k >= 2; k--) {
    if (address.endsWith(title.slice(0, k))) return address + title.slice(k)
  }
  return `${address}${title}`
}

/** 高德的空值是 []（或缺省）：统一成字符串 */
export function str(v: unknown): string {
  return typeof v === 'string' ? v.trim() : typeof v === 'number' ? String(v) : ''
}

/** "lng,lat" → 数字；格式不对返回 null */
function lngLat(s: unknown): { lng: number; lat: number } | null {
  const [lng, lat] = str(s).split(',').map(Number)
  return Number.isFinite(lng) && Number.isFinite(lat) && str(s) !== '' ? { lng: round6(lng), lat: round6(lat) } : null
}

// ---------- 高德 Web 服务（经服务端 /api/map 转发） ----------

/** 调服务端转发；返回高德的 JSON。status 不是 '1'（Key 不对、超额等）或 HTTP 出错就抛错 */
async function getJson<T extends { status?: string; info?: string }>(action: 'search' | 'regeo', q: Record<string, string>): Promise<T> {
  const res = await fetch(`/api/map/${action}?${new URLSearchParams(q).toString()}`, { cache: 'no-store' })
  if (!res.ok) throw new Error(`地图服务出错（${res.status}）`)
  const body = (await res.json()) as T
  if (body.status !== '1') throw new Error(`地图服务出错（${body.info ?? '未知'}）`)
  return body
}

interface AmapPoi {
  id?: unknown
  name?: unknown
  address?: unknown
  location?: unknown
  pname?: unknown
  cityname?: unknown
  adname?: unknown
  adcode?: unknown
}

/** 关键字搜地点（全国范围，最多 10 条）；直辖市的 cityname 就是省名，原样用 */
export async function searchPlaces(keyword: string): Promise<PlaceHit[]> {
  const r = await getJson<{ status?: string; info?: string; pois?: AmapPoi[] }>('search', { keyword })
  return (r.pois ?? []).flatMap((p, i) => {
    const at = lngLat(p.location)
    if (!at) return []
    const title = str(p.name)
    const province = str(p.pname)
    const city = str(p.cityname) || province
    const district = str(p.adname)
    return [
      {
        id: str(p.id) || `${title}-${i}`,
        title,
        address: withTitle(stripRegionPrefix(str(p.address), [province, city === province ? undefined : city, district]), title),
        province,
        city,
        district,
        adcode: /^\d{6}$/.test(str(p.adcode)) ? str(p.adcode) : '',
        lng: at.lng,
        lat: at.lat,
      },
    ]
  })
}

/** 附近地点在这个距离（米）内，才把它的名称带进地址 */
const NEAR_POI_METERS = 30

interface AmapRegeo {
  status?: string
  info?: string
  regeocode?: {
    formatted_address?: unknown
    addressComponent?: {
      province?: unknown
      city?: unknown
      district?: unknown
      township?: unknown
      adcode?: unknown
      streetNumber?: { street?: unknown; number?: unknown }
    }
    pois?: Array<{ name?: unknown; address?: unknown; distance?: unknown }>
  }
}

/** 逆地址解析（GCJ-02） */
export async function reverseGeocode(lng: number, lat: number, poiName?: string): Promise<GeoResult> {
  const r = await getJson<AmapRegeo>('regeo', { location: `${round6(lng)},${round6(lat)}` })
  const g = r.regeocode
  if (!g) throw new Error('地址解析失败')
  const c = g.addressComponent ?? {}
  const province = str(c.province)
  const city = str(c.city) || province
  const district = str(c.district)
  const street = `${str(c.streetNumber?.street)}${str(c.streetNumber?.number)}`
  const road = street || stripRegionPrefix(str(g.formatted_address), [province, city === province ? undefined : city, district, str(c.township)])
  const pois = g.pois ?? []
  const named = poiName
    ? (pois.find((p) => str(p.name) === poiName) ?? { name: poiName, address: '' })
    : pois.find((p) => Number(str(p.distance) || Infinity) <= NEAR_POI_METERS)
  const title = named ? str(named.name) : ''
  return {
    province,
    city,
    district,
    adcode: /^\d{6}$/.test(str(c.adcode)) ? str(c.adcode) : '',
    address: title ? withTitle(str(named?.address) || road, title) : road,
  }
}

// ---------- 地图显示（高德 JS API 2.0） ----------

interface ALngLat {
  getLng(): number
  getLat(): number
}
interface AMapInstance {
  on(event: 'click', cb: (e: { lnglat: ALngLat }) => void): void
  setCenter(p: [number, number]): void
  setZoomAndCenter(z: number, p: [number, number]): void
  destroy(): void
}
interface AMarker {
  setPosition(p: [number, number]): void
  setMap(m: AMapInstance | null): void
}
interface AMapNs {
  Map: new (el: HTMLElement, opts: Record<string, unknown>) => AMapInstance
  Marker: new (opts: Record<string, unknown>) => AMarker
}

declare global {
  interface Window {
    AMap?: AMapNs
    _AMapSecurityConfig?: { securityJsCode: string }
  }
}

let loader: Promise<AMapNs> | null = null

/** 加载 JS API（并发共用一次）；失败后清掉，下一次调用会重新加载。安全密钥要在脚本加载前放到 window._AMapSecurityConfig */
function loadMapLib({ jsKey, jsCode }: { jsKey: string; jsCode: string }): Promise<AMapNs> {
  if (typeof window === 'undefined') return Promise.reject(new Error('no window'))
  if (window.AMap) return Promise.resolve(window.AMap)
  loader ??= new Promise<AMapNs>((resolve, reject) => {
    window._AMapSecurityConfig = { securityJsCode: jsCode }
    const script = document.createElement('script')
    const fail = () => {
      loader = null
      script.remove()
      reject(new Error('地图加载失败'))
    }
    script.src = `https://webapi.amap.com/maps?v=2.0&key=${encodeURIComponent(jsKey)}`
    script.async = true
    script.onload = () => (window.AMap ? resolve(window.AMap) : fail())
    script.onerror = fail
    document.head.appendChild(script)
  })
  return loader
}

export interface CreateMapOptions {
  center?: { lng: number; lat: number }
  zoom?: number
  /** 加载完成后再问一次调用方是否还需要地图；返回 false（如 effect 已清理）就不创建，免得两张地图建在同一个元素上 */
  isAlive?: () => boolean
}

/** 选中搜索结果后的缩放级别（楼宇级） */
export const PLACE_ZOOM = 16

const DEFAULT_CENTER = { lng: 116.39747, lat: 39.908823 }

/** 创建地图；调用方在加载期间已取消（isAlive 返回 false）时返回 null，不创建 */
export async function createMap(el: HTMLElement, keys: { jsKey: string; jsCode: string }, opts: CreateMapOptions = {}): Promise<MapHandle | null> {
  const A = await loadMapLib(keys)
  if (opts.isAlive && !opts.isAlive()) return null
  const c = opts.center ?? DEFAULT_CENTER
  // resizeEnable：放在弹窗、抽屉里时容器尺寸会变，跟着重算
  const map = new A.Map(el, { center: [c.lng, c.lat], zoom: opts.zoom ?? (opts.center ? PLACE_ZOOM : 11), resizeEnable: true, viewMode: '2D' })
  let marker: AMarker | null = null
  return {
    onClick(cb) {
      map.on('click', (e) => cb(round6(e.lnglat.getLng()), round6(e.lnglat.getLat())))
    },
    setMarker(p) {
      if (!p) {
        marker?.setMap(null)
        marker = null
        return
      }
      if (marker) marker.setPosition([p.lng, p.lat])
      else marker = new A.Marker({ position: [p.lng, p.lat], map })
    },
    setCenter(lng, lat, zoom) {
      if (zoom) map.setZoomAndCenter(zoom, [lng, lat])
      else map.setCenter([lng, lat])
    },
    destroy() {
      marker?.setMap(null)
      marker = null
      map.destroy()
    },
  }
}
