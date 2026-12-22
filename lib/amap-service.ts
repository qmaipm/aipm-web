// 服务端调高德 Web 服务（地点搜索、逆地址解析）：Key 和数字签名私钥只在服务端，浏览器经 /api/map/* 调用。
// 与生态伙伴系统 qm-sale-web 的 src/lib/amap-service.ts 同一套（2026-12-21 移植），环境变量名也一致。
// 只放行两个接口，参数由这里定死，浏览器只能给关键字或坐标，别人拿不到 Key、也不能借它调别的接口。
import { createHash } from 'node:crypto'

const API = 'https://restapi.amap.com'
const TIMEOUT_MS = 8_000

/** 高德 Web服务 Key（TMAP_KEY）和数字签名私钥（TMAP_SECRET，控制台没开数字签名就不填）；都是运行时读 */
export function amapServerKeys(): { key: string; secret: string } {
  return { key: (process.env.TMAP_KEY ?? '').trim(), secret: (process.env.TMAP_SECRET ?? '').trim() }
}

/** 数字签名：参数按名字排序拼成 k=v&k=v（值不转义），后面接私钥，取 MD5 */
export function amapSig(params: Record<string, string>, secret: string): string {
  const raw = Object.keys(params)
    .sort()
    .map((k) => `${k}=${params[k]}`)
    .join('&')
  return createHash('md5').update(raw + secret, 'utf8').digest('hex')
}

export type AmapAction = 'search' | 'regeo'

const LOCATION_RE = /^-?\d{1,3}(\.\d{1,8})?,-?\d{1,2}(\.\d{1,8})?$/
const MAX_KEYWORD = 50

/** 浏览器给的参数 → 发给高德的路径和参数；不合法返回 null */
export function amapRequest(action: string, q: URLSearchParams): { path: string; params: Record<string, string> } | null {
  if (action === 'search') {
    const keywords = (q.get('keyword') ?? '').trim()
    if (!keywords || keywords.length > MAX_KEYWORD) return null
    return { path: '/v5/place/text', params: { keywords, page_size: '10' } }
  }
  if (action === 'regeo') {
    const location = (q.get('location') ?? '').trim()
    if (!LOCATION_RE.test(location)) return null
    return { path: '/v3/geocode/regeo', params: { location, extensions: 'all', radius: '200' } }
  }
  return null
}

/** 发给高德；返回高德的 JSON 原样（status 为 '0' 时由浏览器端报错）。网络错误、超时、非 2xx 抛错 */
export async function callAmap(path: string, params: Record<string, string>, keys = amapServerKeys()): Promise<unknown> {
  const all: Record<string, string> = { ...params, key: keys.key }
  if (keys.secret) all.sig = amapSig(all, keys.secret)
  const res = await fetch(`${API}${path}?${new URLSearchParams(all).toString()}`, { signal: AbortSignal.timeout(TIMEOUT_MS), cache: 'no-store' })
  if (!res.ok) throw new Error(`amap ${res.status}`)
  return res.json()
}

/** 下发给浏览器的地图配置：JS API Key 和安全密钥本来就会出现在加载地图的请求里；三项缺一就不显示地图，改为手工填写地址 */
export type MapConfig = { jsKey: string; jsCode: string } | null;
export function mapConfig(): MapConfig {
  const jsKey = (process.env.TMAP_JS_KEY ?? '').trim()
  const jsCode = (process.env.TMAP_JS_CODE ?? '').trim()
  return jsKey && jsCode && amapServerKeys().key ? { jsKey, jsCode } : null
}
