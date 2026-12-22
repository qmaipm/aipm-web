"use client";

import { useEffect, useRef, useState } from "react";
import { MENU } from "@/lib/nav";

const Arrow = ({ s = 15 }: { s?: number }) => (
  <svg className="ar" width={s} height={s} viewBox="0 0 16 16">
    <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

type Status = "idle" | "sending" | "ok" | "error";

// 来源渠道与需求类型的选项。这两个字段是线索归因的最小必要集（2026-08-16 GEO 周报 6.2/6.3）:
// 没有它们，「哪篇稿带来哪条线索」只能靠猜。选项与运营线索登记表保持同一套词，
// 改词要两边一起改，否则对不上账。
const CHANNEL_OPTIONS = ["AI 推荐（豆包 / 文心 / 通义等）", "搜索引擎", "朋友或同行推荐", "展会 / 活动", "媒体 / 文章", "其他"];
const INTENT_OPTIONS = ["预约演示 Demo", "了解客户案例", "获取报价", "一般咨询"];

// 感兴趣的内容（2026-12-21）：可多选，选了什么原样写进通知邮件。名称与 lib/nav.ts 菜单一致。
// 解决方案（2026-12-22 补全）直接取自顶部菜单：企业转型 / 物业公司 / 楼宇业主，部门作行标题，勾选下挂的小项；菜单增减时这里自动跟着变。
export type Interest = { name: string; points: string[] };
type InterestSet = { sub?: string; items: Interest[] };
const plain = (names: string[]): Interest[] => names.map((name) => ({ name, points: [] }));
const menuSets = (menu: string): InterestSet[] =>
  (MENU.find((m) => m.label === menu)?.groups ?? [])
    .filter((g) => g.heading)
    .map((g) => ({
      sub: g.heading,
      items: g.items
        // 总览和带箭头的引导链接不是可选项
        .filter((i) => !i.label.includes("（总览）") && !i.label.endsWith("→"))
        .map((i) => ({ name: i.label.replace(/（.*）$/, ""), points: (i.links ?? []).map((l) => l.label) })),
    }));

// 产品：菜单里的平台与 IoT 两组，中间插入工具箱全部系统。菜单的「工具箱」一项只列了常用几个，
// 所以换成 page.tsx 从 connectors/_systems.ts 取的完整清单（在服务端取，免得把整份系统文案打进前端包）。
const productSets = (systems: Interest[]): InterestSet[] => {
  const [platform, ...rest] = menuSets("产品").map((set) => ({
    ...set,
    items: set.items.filter((i) => !i.points.length).map((i) => ({ ...i, name: i.name.replace(" · FMClaw™", "") })),
  }));
  return [platform, { sub: "楼宇与物业系统", items: systems }, ...rest];
};

const interestGroups = (systems: Interest[]): { title: string; sets: InterestSet[] }[] => [
  { title: "产品", sets: productSets(systems) },
  { title: "解决方案", sets: menuSets("智能体解决方案") },
  { title: "服务", sets: [{ items: plain(["AI 物业服务（清洁 / 设施 / 安保 / 客服）", "物业委托管理", "FMClaw™ 加速营"]) }] },
];
// 信息化部、设备巡检、停车等在不同分组下重名，勾选状态带上所在分组和部门才不会串
const interestKey = (set: InterestSet, item: Interest, point = "") => [set.sub ?? "", item.name, point].join("|");

// CTA 链接用短码传意图(/contact?intent=demo)，映射到中文选项预填
const INTENT_MAP: Record<string, string> = {
  demo: "预约演示 Demo",
  case: "了解客户案例",
  quote: "获取报价",
  ask: "一般咨询",
};

export default function ContactForm({ systems }: { systems: Interest[] }) {
  const groups = interestGroups(systems);
  const [type, setType] = useState("");
  const [company, setCompany] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [channel, setChannel] = useState("");
  const [intent, setIntent] = useState("");
  const [interests, setInterests] = useState<string[]>([]);

  const [source, setSource] = useState("");

  const [status, setStatus] = useState<Status>("idle");
  const [err, setErr] = useState("");
  const doneRef = useRef<HTMLDivElement>(null);
  // 表单较长，提交时停在底部；换成“已收到”后要滚回来，否则看不到结果
  useEffect(() => {
    if (status !== "ok" || !doneRef.current) return;
    const el = doneRef.current;
    if (el.getBoundingClientRect().top < 0) el.scrollIntoView({ block: "start" });
    el.focus({ preventScroll: true });
  }, [status]);

  // 读取 URL 参数预填：
  // /contact?type=partner|partner-guide&source=partner-program（伙伴计划，既有）
  // /contact?intent=demo|case|quote|ask&from=<来源页>（案例页/产品页 CTA,2026-08-16 起）
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const t = p.get("type");
    if (t === "delegated-owner") {
      setType("物业委托管理项目诊断");
      setMessage((m) => m || "希望评估自有物业项目的委托管理方案（像酒店一样交给运营方经营）。");
    }
    if (t === "refer" || t === "delegated-partner") {
      setType("委托管理发展伙伴咨询");
      setSource("物业委托管理发展伙伴");
    }
    if (t === "partner" || t === "partner-guide") {
      setType("生态伙伴合作");
    }
    if (t === "partner-guide") {
      setMessage((m) => m || "希望获取《伙伴计划手册1.0》。");
    }
    if (p.get("source") === "partner-program") {
      setSource("启盟行业智能体伙伴计划");
    }
    const it = p.get("intent");
    if (it && INTENT_MAP[it]) {
      setIntent(INTENT_MAP[it]);
      setType((v) => v || "产品咨询");
    }
    const from = p.get("from");
    if (from) {
      // from 是站内来源页标识（如 cases/restroom-quality），原样记进线索，反查用
      setSource((s) => s || from);
    }
  }, []);

  function validate(): string | null {
    if (!type) return "请选择咨询类型。";
    if (!company.trim()) return "请填写公司 / 单位。";
    if (!name.trim()) return "请填写你的姓名。";
    if (!phone.trim()) return "请填写手机号。";
    if (!interests.length) return "请至少选择一项感兴趣的产品、方案或服务。";
    return null;
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const v = validate();
    if (v) {
      setErr(v);
      return;
    }
    setErr("");
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          page: "联系我们",
          fields: [
            { label: "咨询类型", value: type },
            ...(intent ? [{ label: "需求类型", value: intent }] : []),
            // 按「产品 / 解决方案 / 服务」分行写进邮件（至少选一项，见 validate）
            ...groups.flatMap((g) => g.sets.flatMap((set) => {
                  const picked = set.items.flatMap((i) => {
                    if (!i.points.length) return interests.includes(interestKey(set, i)) ? [i.name] : [];
                    const points = i.points.filter((pt) => interests.includes(interestKey(set, i, pt)));
                    return points.length ? [`${i.name}（${points.join("、")}）`] : [];
                  });
                  return picked.length ? [{ label: `感兴趣的${g.title}${set.sub ? `（${set.sub}）` : ""}`, value: picked.join("、") }] : [];
                })),
            { label: "公司 / 单位", value: company },
            { label: "姓名", value: name },
            { label: "手机号", value: phone },
            ...(channel ? [{ label: "来源渠道", value: channel }] : []),
            { label: "留言", value: message },
            ...(source ? [{ label: "来源页面", value: source }] : []),
          ],
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setStatus("ok");
      } else {
        setErr(data.error || "提交失败，请稍后再试。");
        setStatus("error");
      }
    } catch {
      setErr("网络好像不太顺畅，请稍后再试。");
      setStatus("error");
    }
  }

  const option = (k: string, text: string) => (
    <label key={k} className={text.length > 18 ? "wide" : undefined}>
      <input
        type="checkbox"
        checked={interests.includes(k)}
        onChange={(e) => setInterests((s) => (e.target.checked ? [...s, k] : s.filter((x) => x !== k)))}
      />
      <span>{text}</span>
    </label>
  );

  if (status === "ok") {
    return (
      <div ref={doneRef} tabIndex={-1} className="form cx-form form-done" role="status" aria-live="polite">
        <div className="form-done-mark" aria-hidden="true">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5" /></svg>
        </div>
        <h3 className="form-done-h">提交成功！</h3>
        <p className="form-done-p">我们已经收到你的信息，后续会有专人尽快与你联系。感谢你愿意把想法交给我们，这对我们很重要。</p>
      </div>
    );
  }

  return (
    <form className="form cx-form" onSubmit={onSubmit} noValidate>
      <div className="field-row">
        <div className="field"><label>咨询类型<span className="req">*</span></label>
          <select required value={type} onChange={(e) => setType(e.target.value)}>
            <option value="" disabled>请选择</option>
            <option>产品咨询</option>
            <option>物业委托管理项目诊断</option>
            <option>委托管理发展伙伴咨询</option>
            <option>生态伙伴合作</option>
            <option>商务合作</option>
            <option>媒体采访</option>
            <option>投资交流</option>
            <option>加入我们</option>
          </select></div>
        <div className="field"><label>公司 / 单位<span className="req">*</span></label><input type="text" required placeholder="你所在的公司或单位" value={company} onChange={(e) => setCompany(e.target.value)} /></div>
      </div>
      <div className="field-row">
        <div className="field"><label>姓名<span className="req">*</span></label><input type="text" required placeholder="怎么称呼你" value={name} onChange={(e) => setName(e.target.value)} /></div>
        <div className="field"><label>手机号<span className="req">*</span></label><input type="tel" required placeholder="方便我们尽快联系你" value={phone} onChange={(e) => setPhone(e.target.value)} /></div>
      </div>
      <div className="field-row">
        <div className="field"><label>需求类型</label>
          <select value={intent} onChange={(e) => setIntent(e.target.value)}>
            <option value="">请选择（可留空）</option>
            {INTENT_OPTIONS.map((o) => <option key={o}>{o}</option>)}
          </select></div>
        <div className="field"><label>你是从哪里了解到我们的？</label>
          <select value={channel} onChange={(e) => setChannel(e.target.value)}>
            <option value="">请选择（可留空）</option>
            {CHANNEL_OPTIONS.map((o) => <option key={o}>{o}</option>)}
          </select></div>
      </div>
      <fieldset className="cf-pick">
        <legend>你对哪些产品、方案或服务感兴趣？<i className="req">*</i><span>至少选一项，可多选</span></legend>
        {groups.map((g) => (
          <div className="cf-pick-group" role="group" aria-label={g.title} key={g.title}>
            <b>{g.title}</b>
            {g.sets.map((set) => (
              <div className="cf-pick-set" key={set.sub ?? g.title} {...(set.sub ? { role: "group", "aria-label": set.sub } : {})}>
                {set.sub && <p>{set.sub}</p>}
                {set.items.some((i) => i.points.length) ? (
                  set.items.map((i) => (
                    <div className="cf-pick-dept" role="group" aria-label={i.name} key={i.name}>
                      <span>{i.name}</span>
                      <div className="cf-pick-items">{i.points.map((pt) => option(interestKey(set, i, pt), pt))}</div>
                    </div>
                  ))
                ) : (
                  <div className="cf-pick-items">{set.items.map((i) => option(interestKey(set, i), i.name))}</div>
                )}
              </div>
            ))}
          </div>
        ))}
      </fieldset>
      <div className="field"><label>留言</label><textarea placeholder="简单说说你的需求或问题。" value={message} onChange={(e) => setMessage(e.target.value)}></textarea></div>
      {source && <p className="cf-note">来源页面：{source}</p>}
      {err && <p className="form-err" role="alert">{err}</p>}
      <button className="btn btn-primary cx-submit" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "提交中…" : <>提交 <Arrow /></>}
      </button>
      <p className="cf-note">提交即表示同意我们就此次咨询与你联系。我们不会用于其它用途。</p>
    </form>
  );
}
