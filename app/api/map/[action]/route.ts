import { NextResponse, type NextRequest } from "next/server";
import { amapRequest, amapServerKeys, callAmap } from "@/lib/amap-service";

// 项目评级页的地点搜索 / 逆地址解析：/api/map/search?keyword= 、/api/map/regeo?location=lng,lat → 高德 Web 服务。
// 官网没有登录，所以只收本站页面发来的请求，并按来源和全站两级限量，免得被人拿去刷高德额度。
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const headers = { "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" };
const fail = (status: number, info: string) => NextResponse.json({ status: "0", info }, { status, headers });

const PER_IP = 80; // 每个来源 10 分钟
const TOTAL = 1500; // 全站每小时
const buckets = new Map<string, { count: number; until: number }>();
function over(key: string, max: number, ms: number) {
  const now = Date.now();
  if (buckets.size > 5000) for (const [k, b] of buckets) if (b.until <= now) buckets.delete(k);
  const b = buckets.get(key);
  if (b && b.until > now) return ++b.count > max;
  buckets.set(key, { count: 1, until: now + ms });
  return false;
}

export async function GET(req: NextRequest, ctx: { params: Promise<{ action: string }> }) {
  // 浏览器自带、脚本改不了；很老的浏览器不发这个头，放行，由限量兜底
  const site = req.headers.get("sec-fetch-site");
  if (site && site !== "same-origin") return fail(403, "请求来源不正确");
  const { action } = await ctx.params;
  const r = amapRequest(action, req.nextUrl.searchParams);
  if (!r) return fail(400, "参数不对");
  const keys = amapServerKeys();
  if (!keys.key) return fail(503, "未配置地图 Key");
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || req.headers.get("x-real-ip") || "local";
  if (over(`ip:${ip}`, PER_IP, 600_000) || over("total", TOTAL, 3_600_000)) return fail(429, "查询太频繁，请稍后再试");
  try {
    return NextResponse.json(await callAmap(r.path, r.params, keys), { headers });
  } catch {
    return fail(502, "地图服务暂时不可用");
  }
}
