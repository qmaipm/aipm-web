import { NextResponse } from "next/server";
import { createHash } from "node:crypto";
import nodemailer from "nodemailer";
import { GRADES } from "@/lib/delegated-policy";
import { COOPERATION_DIRECTIONS } from "@/lib/delegated-presentation";
import {
  CITY_TIERS, DRAFT_KEYS, RATING_VERSION, V32_LABELS, answerText, cityTierOf, computeV32, isComplete, parseDraft, validPhone,
  type ProjectLocation,
} from "@/lib/project-rating";

// 委托管理项目评级通知。规则为 V3.2（与生态伙伴系统 qm-sale 一致），得分和等级由服务端计算，不信任客户端结果。
//   submit：访客填完项目信息、评级和联系方式后提交，邮件带全部内容；发不出去要告诉访客（2026-12-21）。
//   leave ：没提交就离开，只带所在城市和已选的评级项，没有联系方式（2026-10-29 的测算通知沿用下来）。
// 收件人与 /api/contact 相同（MAIL_TO / MAIL_CC）。
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const headers = { "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" };
const answer = (data: object, status = 200) => NextResponse.json(data, { status, headers });
const bad = (error: string, status = 400) => answer({ ok: false, error }, status);

// 单实例兜底限流：每个来源 10 分钟最多 12 封，提交和离开通知分开计。
const buckets = new Map<string, { count: number; until: number }>();
function limited(key: string) {
  const now = Date.now();
  for (const [k, b] of buckets) if (b.until <= now) buckets.delete(k);
  const b = buckets.get(key);
  if (b) { b.count++; return b.count > 12; }
  if (buckets.size >= 10000) return true;
  buckets.set(key, { count: 1, until: now + 600000 });
  return false;
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export async function POST(req: Request) {
  const origin = req.headers.get("origin");
  // 同站校验：接受本机地址、SITE_URL，以及反向代理转发的 Host（避免代理后 req.url 与浏览器地址不一致而静默丢信）。
  const host = req.headers.get("x-forwarded-host") || req.headers.get("host");
  const proto = req.headers.get("x-forwarded-proto") || new URL(req.url).protocol.replace(":", "");
  const allowed = [new URL(req.url).origin, process.env.SITE_URL, host ? `${proto}://${host}` : null].filter(Boolean);
  if (!origin || !allowed.includes(origin)) return bad("请求来源不正确。", 403);
  if (!req.headers.get("content-type")?.startsWith("application/json")) return bad("提交格式不正确。", 415);
  let raw = "";
  try {
    raw = await req.text();
    if (raw.length > 16384) return bad("提交内容过长。", 413);
  } catch { return bad("提交格式不正确。"); }
  let v: Record<string, unknown>;
  try { v = JSON.parse(raw); } catch { return bad("提交格式不正确。"); }
  if (!v || typeof v !== "object" || Array.isArray(v)) return bad("提交格式不正确。");

  const sid = typeof v.sid === "string" && /^[A-Z0-9]{8}$/.test(v.sid) ? v.sid : null;
  const submit = v.trigger === "submit";
  if (!sid || (!submit && v.trigger !== "leave")) return bad("请刷新页面后重新提交。");

  const obj = (x: unknown) => (x && typeof x === "object" && !Array.isArray(x) ? (x as Record<string, unknown>) : {});
  // 单行文字：去掉控制字符和换行，截到上限；note 允许换行
  const str = (x: unknown, max: number, multiline = false) =>
    (typeof x === "string" ? x : "").replace(multiline ? /[\u0000-\u0009\u000b-\u001f\u007f]/g : /[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max);
  const coord = (x: unknown, max: number) => (typeof x === "number" && Number.isFinite(x) && Math.abs(x) <= max ? x : null);

  const rating = parseDraft(v.rating);
  if (!rating) return bad("请从给出的评级选项中选择。");
  const l = obj(v.location);
  const location: ProjectLocation = {
    province: str(l.province, 40), city: str(l.city, 40), district: str(l.district, 40), address: str(l.address, 200),
    adcode: typeof l.adcode === "string" && /^\d{6}$/.test(l.adcode) ? l.adcode : "", lng: coord(l.lng, 180), lat: coord(l.lat, 90),
  };
  const c = obj(v.contact);
  const contact = { name: str(c.name, 80), phone: str(c.phone, 32), company: str(c.company, 160), note: str(c.note, 1000, true) };
  const project = str(v.project, 100);
  const device = v.device === "mobile" ? "手机" : v.device === "desktop" ? "电脑" : "未知";

  if (submit) {
    if (c.website) return bad("提交未通过验证。");
    if (!project || !location.province || !location.city || !location.address) return bad("请补全项目名称和位置。");
    if (!isComplete(rating)) return bad("还有评级项没有选择。");
    if (!contact.name || !validPhone(contact.phone)) return bad("请填写联系人和有效的联系电话。");
    if (v.consent !== true) return bad("请先确认资料使用说明。");
  } else if (DRAFT_KEYS.every((k) => rating[k] === null)) return bad("没有可发送的内容。");

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || req.headers.get("x-real-ip") || "local";
  if (limited(`${submit ? "submit" : "leave"}:${createHash("sha256").update(ip).digest("hex")}`)) {
    return submit ? bad("提交较频繁，请十分钟后重试，或致电 020-8985 3580。", 429) : answer({ ok: true, mail: "throttled" }, 202);
  }

  const tier = cityTierOf(location.province, location.city);
  const result = isComplete(rating) ? computeV32(rating, tier) : null;
  const gradeLabel = result ? GRADES[result.grade].label : "未选全，无法定级";

  type Rows = [string, string][];
  const contactRows: Rows = [["联系人", contact.name], ["联系电话", contact.phone], ["公司或机构", contact.company || "未填"], ["补充说明", contact.note || "未填"]];
  const mapUrl = location.lng !== null && location.lat !== null ? `https://uri.amap.com/marker?position=${location.lng},${location.lat}&name=${encodeURIComponent(project)}` : "";
  const projectRows: Rows = [
    ["项目名称", project],
    ["省 / 市 / 区", [location.province, location.city, location.district].filter(Boolean).join(" / ")], ["详细地址", location.address],
    ["坐标（GCJ-02）", mapUrl ? `${location.lng}, ${location.lat}` : "手工填写地址，没有地图坐标"],
    ...(location.adcode ? ([["行政区划代码", location.adcode]] as Rows) : []),
    ...(mapUrl ? ([["地图", mapUrl]] as Rows) : []),
  ];
  const ratingRows: Rows = [
    ["所在城市", `${location.city || "未填"}（${CITY_TIERS[tier].label}，系数 ${CITY_TIERS[tier].coefficient}）`],
    ...DRAFT_KEYS.map((k): [string, string] => [V32_LABELS[k], answerText(k, rating[k], tier)]),
  ];
  const s = result?.scores;
  const scoreRows: Rows = s && result ? [
    ["区位与战略属性", `${s.location + s.strategic} / 15（区位 ${s.location}，战略 ${s.strategic}）`],
    ["实际管理面积", `${s.area} / 20`],
    ["人员编制", `${s.headcount + s.density} / 45（人数 ${s.headcount}，密度 ${s.density}，密度按所选区间估算）`],
    ["保障与入住率", `${s.guarantee} / 20`],
    ["总分", `${result.total} / 100`],
    ["初评等级", gradeLabel],
    ["对应的合作方向", COOPERATION_DIRECTIONS[result.grade].label],
  ] : [["初评等级", gradeLabel]];
  const when = new Date().toLocaleString("zh-CN", { timeZone: "Asia/Shanghai", hour12: false });
  const metaRows: Rows = [["编号", sid], ["时间", when], ["设备", device]];

  const sections: [string, Rows][] = [
    ...(submit ? ([["联系方式", contactRows], ["项目信息", projectRows]] as [string, Rows][]) : []),
    ["评级输入", ratingRows], [`评级结果（V${RATING_VERSION}）`, scoreRows], ["提交信息", metaRows],
  ];
  const title = submit ? "官网收到一份项目评级" : "官网项目评级：访客选了评级项，没有提交就离开了";
  const intro = submit ? "访客已留下联系方式，请核对资料后联系。" : `访客没有留下联系方式。如果之后提交，邮件里会带同一个编号 ${sid}。`;
  const cell = (val: string) => (val.startsWith("https://uri.amap.com/") ? `<a href="${esc(val)}">在高德地图中查看</a>` : esc(val).replace(/\n/g, "<br>"));
  const html = `<div style="font-size:14px;line-height:1.7;color:#17160F">
<p style="margin:0 0 8px"><strong>${esc(title)}</strong></p>
<p style="margin:0;color:#555">${esc(intro)}</p>
${sections.map(([name, rows]) => `<h3 style="margin:18px 0 6px;font-size:15px">${esc(name)}</h3><table style="border-collapse:collapse;font-size:14px">${rows
    .map(([k, val]) => `<tr><td style="padding:4px 14px 4px 0;color:#555;white-space:nowrap;vertical-align:top">${esc(k)}</td><td style="padding:4px 0">${cell(val)}</td></tr>`)
    .join("")}</table>`).join("\n")}
</div>`;
  const text = [title, intro, ...sections.map(([name, rows]) => `【${name}】\n${rows.map(([k, val]) => `${k}：${val}`).join("\n")}`)].join("\n\n");
  const score = result ? `${gradeLabel} ${result.total}分` : gradeLabel;
  const subject = submit ? `官网项目评级-${project}-${location.city}-${score}-${sid}` : `官网项目评级（未提交）-${location.city || "城市未填"}-${score}-${sid}`;

  const FAILED = "提交没有成功，请稍后重试，或致电 020-8985 3580。";
  const { SMTP_HOST = "smtp.qiye.aliyun.com", SMTP_PORT = "465", SMTP_USER, SMTP_PASS, MAIL_TO, MAIL_CC } = process.env;
  if (!SMTP_USER || !SMTP_PASS || !MAIL_TO) {
    console.error(`[delegated-assessment] 邮件未配置，${sid} 未发送`);
    return submit ? bad(FAILED, 500) : answer({ ok: true, mail: "skipped" }, 202);
  }
  try {
    const port = Number(SMTP_PORT) || 465;
    const transporter = nodemailer.createTransport({
      host: SMTP_HOST, port, secure: port === 465,
      connectionTimeout: 8000, greetingTimeout: 8000, socketTimeout: 12000,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    });
    await transporter.sendMail({ from: SMTP_USER, to: MAIL_TO, cc: MAIL_CC || undefined, subject, text, html });
  } catch {
    // 不记录联系方式和项目内容
    console.error(`[delegated-assessment] 邮件发送失败：${sid}`);
    return submit ? bad(FAILED, 502) : answer({ ok: true, mail: "failed" }, 202);
  }
  return answer({ ok: true, mail: "sent", ...(submit && result ? { grade: result.grade } : null) }, 202);
}
