/**
 * 项目分级评分规则 V3.2：与生态伙伴系统 qm-sale 的 src/rating/rating.v32.ts 同一套（2026-12-21 移植），
 * 选项代码、分值、城市名单、人数换算都一致。那边改了规则，这里要一起改。
 * 纯函数，浏览器和服务端共用；区间一律含下限、不含上限。
 */
import { gradeForScore, type Grade } from "./delegated-policy";

export const RATING_VERSION = "3.2";
// ── 城市系数 ──

export type CityTier = 'tier1' | 'capital' | 'developed' | 'other';
export const CITY_TIERS: Record<CityTier, { label: string; coefficient: number }> = {
  tier1: { label: '北上广深', coefficient: 1.5 },
  capital: { label: '省会', coefficient: 1.2 },
  developed: { label: '非省会经济发达城市', coefficient: 1.0 },
  other: { label: '其他', coefficient: 0.85 },
};
export const CITY_TIER_KEYS = Object.keys(CITY_TIERS) as CityTier[];

const TIER1 = ['北京', '上海', '广州', '深圳'];
/** 其余 26 个省会和首府，加天津、重庆 */
const CAPITALS = [
  '石家庄', '太原', '呼和浩特', '沈阳', '长春', '哈尔滨', '南京', '杭州', '合肥', '福州', '南昌', '济南', '郑州', '武汉', '长沙',
  '南宁', '海口', '成都', '贵阳', '昆明', '拉萨', '西安', '兰州', '西宁', '银川', '乌鲁木齐', '天津', '重庆',
];
/** V3.2 名单（带＊的算在内；河南“第三名待核”未列）。每年更新一次 */
const DEVELOPED = [
  // 江苏 12
  '苏州', '无锡', '南通', '常州', '徐州', '扬州', '盐城', '泰州', '镇江', '淮安', '连云港', '宿迁',
  // 浙江 10
  '宁波', '温州', '绍兴', '嘉兴', '金华', '台州', '湖州', '衢州', '丽水', '舟山',
  // 珠三角 7
  '佛山', '东莞', '惠州', '珠海', '中山', '江门', '肇庆',
  '青岛', '烟台', '潍坊', '泉州', '厦门', '漳州', '绵阳', '宜宾', '德阳', '洛阳', '南阳', '宜昌', '襄阳', '荆州',
  '唐山', '沧州', '大连', '大庆', '鄂尔多斯', '包头', '榆林', '咸阳', '长治', '岳阳', '常德', '芜湖', '滁州',
  '赣州', '九江', '遵义', '毕节', '曲靖', '红河', '柳州', '桂林',
];
const MUNICIPALITIES = ['北京', '上海', '天津', '重庆'];

/**
 * 项目所在城市的档位：城市名按前缀匹配（“温州市”“红河哈尼族彝族自治州”都能命中）；
 * 直辖市的 city 可能是“市辖区”“县”之类，按省份再认一次。没有城市时为 other。
 */
export function cityTierOf(province: string | null | undefined, city: string | null | undefined): CityTier {
  const names = [city ?? '', ...(MUNICIPALITIES.some((m) => (province ?? '').startsWith(m)) ? [province ?? ''] : [])]
    .map((s) => s.trim()).filter(Boolean);
  const hit = (list: string[]) => names.some((n) => list.some((c) => n.startsWith(c)));
  if (hit(TIER1)) return 'tier1';
  if (hit(CAPITALS)) return 'capital';
  if (hit(DEVELOPED)) return 'developed';
  return 'other';
}

// ── 选项与分值 ──

export type V32Location = 'core' | 'mature' | 'general' | 'suburb';
export type V32Strategic = 4 | 2 | 1 | 0;
export type V32AreaBand = 'a_ge100k' | 'a_50k_100k' | 'a_30k_50k' | 'a_10k_30k' | 'a_lt10k';
export type V32HeadcountBand = 'h35' | 'h30' | 'h25' | 'h18' | 'h12';
export type V32Guarantee = 'full' | 'partial' | 'o75' | 'o60' | 'o40' | 'lt40';

export interface V32Input {
  location: V32Location;
  strategic: V32Strategic;
  areaBand: V32AreaBand;
  headcountBand: V32HeadcountBand;
  guarantee: V32Guarantee;
}

interface Choice<V> { value: V; label: string; points: number }

export const LOCATION_OPTIONS: Choice<V32Location>[] = [
  { value: 'core', label: '核心商务区、重点产业区、国家级或省级园区', points: 11 },
  { value: 'mature', label: '成熟商务区或市级园区', points: 9 },
  { value: 'general', label: '一般城区', points: 6 },
  { value: 'suburb', label: '郊区或县域', points: 3 },
];
export const STRATEGIC_OPTIONS: Choice<V32Strategic>[] = [
  { value: 4, label: '有正式材料的重点项目', points: 4 },
  { value: 2, label: '有明确示范或复制价值', points: 2 },
  { value: 1, label: '有一定展示价值', points: 1 },
  { value: 0, label: '无', points: 0 },
];
/** representative：估算人员密度用的面积代表值（㎡） */
export const AREA_OPTIONS: (Choice<V32AreaBand> & { representative: number })[] = [
  { value: 'a_ge100k', label: '10万㎡及以上', points: 20, representative: 120000 },
  { value: 'a_50k_100k', label: '5万—10万㎡以下', points: 16, representative: 75000 },
  { value: 'a_30k_50k', label: '3万—5万㎡以下', points: 12, representative: 40000 },
  { value: 'a_10k_30k', label: '1万—3万㎡以下', points: 8, representative: 20000 },
  { value: 'a_lt10k', label: '1万㎡以下', points: 4, representative: 6000 },
];
export const GUARANTEE_OPTIONS: Choice<V32Guarantee>[] = [
  { value: 'full', label: '财政或国企书面全额保障，或大企业自用并全额承担', points: 20 },
  { value: 'partial', label: '部分保障、最低保障或补贴', points: 14 },
  { value: 'o75', label: '无保障，入住率 75% 及以上', points: 10 },
  { value: 'o60', label: '无保障，入住率 60%—75% 以下', points: 8 },
  { value: 'o40', label: '无保障，入住率 40%—60% 以下', points: 6 },
  { value: 'lt40', label: '无保障，入住率 40% 以下', points: 3 },
];

/** 折算人数（= 在岗人数 × 城市系数，不取整）的档：下限 → 分 */
const HEADCOUNT_TIERS: { value: V32HeadcountBand; min: number; points: number }[] = [
  { value: 'h35', min: 60, points: 35 },
  { value: 'h30', min: 40, points: 30 },
  { value: 'h25', min: 25, points: 25 },
  { value: 'h18', min: 15, points: 18 },
  { value: 'h12', min: 0, points: 12 },
];
/** 每万㎡ 实际人数 → 分 */
const DENSITY_BANDS: [number, number][] = [[5, 10], [3.5, 8], [2.5, 6], [1.5, 4], [-Infinity, 2]];

export interface HeadcountOption { value: V32HeadcountBand; label: string; points: number; representative: number }

/**
 * 在岗人数的选项：按城市系数换算成实际人数。实际人数 n 落在折算档 T 当且仅当 n × 系数 ≥ T，即 n ≥ ceil(T ÷ 系数)，
 * 所以按这些选项算出的 35 分与按真实人数算的一致。representative 是估算密度用的人数代表值
 * （区间中点；最高档 = 下限 × 1.2；最低档 = 上限 ÷ 2）。
 */
export function headcountOptions(tier: CityTier): HeadcountOption[] {
  const coef = CITY_TIERS[tier].coefficient;
  const lows = HEADCOUNT_TIERS.map((t) => Math.ceil(t.min / coef - 1e-9));
  return HEADCOUNT_TIERS.map((t, i) => {
    const lo = lows[i];
    const hi = i === 0 ? null : lows[i - 1] - 1;
    if (hi === null) return { value: t.value, label: `${lo}人及以上`, points: t.points, representative: lo * 1.2 };
    if (i === HEADCOUNT_TIERS.length - 1) return { value: t.value, label: `${hi + 1}人以下`, points: t.points, representative: (hi + 1) / 2 };
    return { value: t.value, label: lo === hi ? `${lo}人` : `${lo}—${hi}人`, points: t.points, representative: (lo + hi) / 2 };
  });
}

export interface V32Scores { location: number; strategic: number; area: number; headcount: number; density: number; guarantee: number }
export interface V32Result { scores: V32Scores; total: number; grade: Grade }

const find = <V>(options: Choice<V>[], v: V) => options.find((o) => o.value === v)!;

/** 计分：人员密度没有确切的人数和面积，按人数档代表值 ÷（面积档代表值 ÷ 1 万）估算 */
export function computeV32(input: V32Input, tier: CityTier): V32Result {
  const hc = headcountOptions(tier).find((o) => o.value === input.headcountBand)!;
  const area = AREA_OPTIONS.find((o) => o.value === input.areaBand)!;
  const perWan = hc.representative / (area.representative / 10000);
  const density = DENSITY_BANDS.find(([min]) => perWan >= min)![1];
  const scores: V32Scores = {
    location: find(LOCATION_OPTIONS, input.location).points,
    strategic: find(STRATEGIC_OPTIONS, input.strategic).points,
    area: area.points,
    headcount: hc.points,
    density,
    guarantee: find(GUARANTEE_OPTIONS, input.guarantee).points,
  };
  const total = scores.location + scores.strategic + scores.area + scores.headcount + scores.density + scores.guarantee;
  return { scores, total, grade: gradeForScore(total) };
}

export const V32_LABELS = {
  location: '城市区位', strategic: '战略属性', areaBand: '实际管理面积', headcountBand: '在岗人数', guarantee: '保障与入住率',
} as const;

export type V32Draft = { [K in keyof V32Input]: V32Input[K] | null };
export const EMPTY_DRAFT: V32Draft = { location: null, strategic: null, areaBand: null, headcountBand: null, guarantee: null };
export const DRAFT_KEYS = Object.keys(EMPTY_DRAFT) as (keyof V32Input)[];

/** 某一项的选项；在岗人数按城市系数换算 */
export function optionsOf(key: keyof V32Input, tier: CityTier): { value: string | number; label: string }[] {
  if (key === "location") return LOCATION_OPTIONS;
  if (key === "strategic") return STRATEGIC_OPTIONS;
  if (key === "areaBand") return AREA_OPTIONS;
  if (key === "headcountBand") return headcountOptions(tier);
  return GUARANTEE_OPTIONS;
}
export function answerText(key: keyof V32Input, value: V32Draft[keyof V32Input], tier: CityTier): string {
  return optionsOf(key, tier).find((o) => o.value === value)?.label ?? "未选";
}
/** 只留五项合法代码；没选为 null，出现不认识的代码返回 null（整体不合法） */
export function parseDraft(body: unknown): V32Draft | null {
  if (!body || typeof body !== "object" || Array.isArray(body)) return null;
  const o = body as Record<string, unknown>;
  for (const k of DRAFT_KEYS) {
    if (o[k] != null && !optionsOf(k, "other").some((x) => x.value === o[k])) return null;
  }
  return Object.fromEntries(DRAFT_KEYS.map((k) => [k, o[k] ?? null])) as V32Draft;
}
export const isComplete = (d: V32Draft): d is V32Input => DRAFT_KEYS.every((k) => d[k] !== null);

/** 项目位置。没有地图坐标（手工填写）时 lng / lat 为 null；坐标为 GCJ-02 */
export type ProjectLocation = {
  province: string; city: string; district: string; address: string; adcode: string;
  lng: number | null; lat: number | null;
};
export const EMPTY_LOCATION: ProjectLocation = { province: "", city: "", district: "", address: "", adcode: "", lng: null, lat: null };
export function regionText(l: ProjectLocation): string {
  return [l.province, l.city === l.province ? "" : l.city, l.district, l.address].filter(Boolean).join("");
}
/** 联系电话：手机、座机都收 */
export const validPhone = (s: string) => /^\+?[\d ()-]{7,32}$/.test(s) && s.replace(/\D/g, "").length >= 7;
