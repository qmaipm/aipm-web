"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { POLICY, PARTNER_PATH } from "@/lib/delegated-policy";
import type { MapConfig } from "@/lib/amap-service";
import {
  CITY_TIERS, DRAFT_KEYS, EMPTY_DRAFT, EMPTY_LOCATION, V32_LABELS, cityTierOf, isComplete, optionsOf, validPhone,
  type ProjectLocation, type V32Draft, type V32Input,
} from "@/lib/project-rating";
import type { Grade } from "@/lib/delegated-policy";
import LocationPicker from "./LocationPicker";
import RatingOutcome from "./RatingOutcome";

const SECTIONS: { title: string; hint?: string; fields: { key: keyof V32Input; compact?: boolean }[] }[] = [
  { title: "区位与战略属性", fields: [{ key: "location" }, { key: "strategic" }] },
  { title: "面积与人员", hint: "按项目当前真实、可核验的情况选择。人数计入自有人员和长期固定外包岗位，不含临时施工和非项目常驻人员。", fields: [{ key: "areaBand", compact: true }, { key: "headcountBand", compact: true }] },
  { title: "保障与入住率", fields: [{ key: "guarantee" }] },
];
const EMPTY_CONTACT = { name: "", phone: "", company: "", note: "", website: "" };

export default function ProjectTool({ map, analyticsEnabled = false }: { map: MapConfig; analyticsEnabled?: boolean }) {
  const [project, setProject] = useState("");
  const [location, setLocation] = useState<ProjectLocation>(EMPTY_LOCATION);
  const [rating, setRating] = useState<V32Draft>(EMPTY_DRAFT);
  const [contact, setContact] = useState(EMPTY_CONTACT);
  const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<{ at: string; text: string } | null>(null);
  const [done, setDone] = useState<{ sid: string; grade: Grade } | null>(null);
  const started = useRef(false);
  const sentSnap = useRef("");
  // 编号：同一次填写的提交和“中途离开”通知用同一个，便于受理人对应
  const [sid] = useState(() => Array.from({ length: 8 }, () => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[Math.floor(Math.random() * 32)]).join(""));

  const tier = cityTierOf(location.province, location.city);
  const city = location.city.trim();
  const locationReady = !!(location.province.trim() && city && location.address.trim());

  function track(event: string) {
    if (!analyticsEnabled) return;
    window._hmt = window._hmt || [];
    window._hmt.push(["_trackEvent", "delegated_partner", event, `rating_v3.2`]);
  }
  const device = () => (window.matchMedia("(max-width: 768px)").matches ? "mobile" : "desktop");

  // 没提交就离开：只发所在城市和已选的评级项，不发项目名称、详细地址和联系方式（页面上已说明）。同一份内容只发一次
  const onLeave = useRef<() => void>(() => {});
  onLeave.current = () => {
    if (done || busy || DRAFT_KEYS.every((k) => rating[k] === null)) return;
    const body = JSON.stringify({ trigger: "leave", sid, device: device(), rating, location: { province: location.province, city: location.city } });
    if (body === sentSnap.current) return;
    sentSnap.current = body;
    fetch("/api/delegated-assessment", { method: "POST", keepalive: true, headers: { "Content-Type": "application/json" }, body }).catch(() => {});
  };
  useEffect(() => {
    const hide = () => { if (document.visibilityState === "hidden") onLeave.current(); };
    const leave = () => onLeave.current();
    document.addEventListener("visibilitychange", hide);
    window.addEventListener("pagehide", leave);
    return () => { document.removeEventListener("visibilitychange", hide); window.removeEventListener("pagehide", leave); };
  }, []);

  /** 第一处没填好的地方：所在分组的 id 和提示；null 表示可以提交 */
  function problem(): [string, string] | null {
    const info = [!project.trim() && "项目名称", !location.province.trim() && "省", !city && "市", !location.address.trim() && "详细地址"].filter(Boolean);
    if (info.length) return ["dp-sec-info", `请补全：${info.join("、")}。`];
    const unrated = DRAFT_KEYS.filter((k) => rating[k] === null).map((k) => V32_LABELS[k]);
    if (unrated.length) return ["dp-sec-rating", `还有 ${unrated.length} 项没选：${unrated.join("、")}。`];
    if (!contact.name.trim()) return ["dp-sec-contact", "请填写联系人。"];
    if (!validPhone(contact.phone.trim())) return ["dp-sec-contact", "请填写有效的联系电话。"];
    if (!consent) return ["dp-sec-contact", "请先确认资料使用说明。"];
    return null;
  }
  // 结果面板在 setDone 之后才渲染出来，等它出现再滚到顶部
  useEffect(() => { if (done) jump("dp-panel"); }, [done]);
  function jump(id: string) {
    window.setTimeout(() => { const el = document.getElementById(id); el?.focus({ preventScroll: true }); el?.scrollIntoView({ block: "start" }); }, 0);
  }
  function changeLocation(next: ProjectLocation) {
    // 人数选项按城市系数换算，换了档位同一个选项代表的人数就变了，要重新选
    if (cityTierOf(next.province, next.city) !== tier) setRating((r) => ({ ...r, headcountBand: null }));
    setLocation(next); setError(null);
  }
  function choose(key: keyof V32Input, value: string | number) {
    if (!started.current) { started.current = true; track("assessment_start"); }
    setRating((r) => ({ ...r, [key]: value })); setError(null);
  }
  async function submit(e: FormEvent) {
    e.preventDefault();
    if (busy) return;
    const p = problem();
    if (p) { setError({ at: p[0], text: p[1] }); jump(p[0]); return; }
    if (!isComplete(rating)) return;
    track("assessment_complete"); track("report_start");
    setBusy(true); setError(null);
    try {
      const res = await fetch("/api/delegated-assessment", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ trigger: "submit", sid, device: device(), project, location, rating, contact, consent }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) throw new Error(data.error || "提交没有成功，请稍后重试。");
      track("report_submit");
      setDone({ sid, grade: data.grade });
    } catch (err) {
      setError({ at: "dp-submit", text: err instanceof TypeError ? "网络连接中断，请重试。" : (err as Error).message });
    } finally { setBusy(false); }
  }

  const text = (key: "name" | "phone" | "company", label: string, max: number, autoComplete: string) => (
    <div className="dp-field"><label htmlFor={`dp-contact-${key}`}>{label}</label>
      <input id={`dp-contact-${key}`} type={key === "phone" ? "tel" : "text"} autoComplete={autoComplete} maxLength={max} value={contact[key]} onChange={(e) => { setContact((c) => ({ ...c, [key]: e.target.value })); setError(null); }} /></div>
  );
  const progress: [string, boolean][] = [
    ["项目名称", !!project.trim()], ["项目位置", locationReady],
    ...DRAFT_KEYS.map((k): [string, boolean] => [V32_LABELS[k], rating[k] !== null]),
    ["联系人与电话", !!contact.name.trim() && validPhone(contact.phone.trim())],
  ];

  const alert = (at: string) => error?.at === at && <p className="dp-message" role="alert">{error.text}</p>;

  return <section className="dp-tool" id="project-tool"><div className="wrap">
    <noscript><p className="dp-message">在线评级需要启用 JavaScript。也可致电 020-8985 3580 联系受理人。</p></noscript>
    <div className={done ? undefined : "dp-tool-grid"}>
      {done ? <div className="dp-form-panel" id="dp-panel" tabIndex={-1}><RatingOutcome sid={done.sid} grade={done.grade} /></div> : <form className="dp-filing" onSubmit={submit} noValidate>
        <section className="dp-form-panel" id="dp-sec-info" tabIndex={-1} aria-labelledby="dp-h-info">
          <h2 className="dp-step-title" id="dp-h-info">项目信息</h2>
          {alert("dp-sec-info")}
          <div className="dp-field"><label htmlFor="dp-project">项目名称 *</label><input id="dp-project" maxLength={100} autoComplete="off" value={project} placeholder="如 某某科技园 A 区" onChange={(e) => { setProject(e.target.value); setError(null); }} /></div>
          <h3 className="dp-loc-title">项目位置</h3>
          <LocationPicker value={location} onChange={changeLocation} config={map} />
        </section>
        <section className="dp-form-panel" id="dp-sec-rating" tabIndex={-1} aria-labelledby="dp-h-rating">
          <h2 className="dp-step-title" id="dp-h-rating">评级输入</h2>
          {alert("dp-sec-rating")}
          <p className="dp-small">都是单选，每项都要选。</p>
          {city && <p className="dp-small">{`所在城市：${city}（${CITY_TIERS[tier].label}，系数 ${CITY_TIERS[tier].coefficient}），在岗人数的选项已按系数换算`}</p>}
          {SECTIONS.map((s) => <div className="dp-rate-section" key={s.title}>
            <h3>{s.title}</h3>{s.hint && <p className="dp-small">{s.hint}</p>}
            {s.fields.map(({ key, compact }) => <fieldset key={key}><legend>{V32_LABELS[key]} *</legend>
              <div className={`dp-radios${compact ? " compact" : ""}`}>{optionsOf(key, tier).map((o) => <label key={o.value}><input type="radio" name={`dp-${key}`} checked={rating[key] === o.value} onChange={() => choose(key, o.value)} /><span>{o.label}</span></label>)}</div>
            </fieldset>)}
          </div>)}
        </section>
        <section className="dp-form-panel" id="dp-sec-contact" tabIndex={-1} aria-labelledby="dp-h-contact">
          <h2 className="dp-step-title" id="dp-h-contact">联系方式</h2>
          {alert("dp-sec-contact")}
          <div className="dp-fields">{text("name", "联系人 *", 80, "name")}{text("phone", "联系电话 *", 32, "tel")}</div>
          {text("company", "公司或机构（选填）", 160, "organization")}
          <div className="dp-field"><label htmlFor="dp-contact-note">补充说明（选填）</label><textarea id="dp-contact-note" maxLength={1000} value={contact.note} placeholder="如业主目前的想法、现有合同何时到期、你与项目的关系" onChange={(e) => setContact((c) => ({ ...c, note: e.target.value }))} /></div>
          <div className="dp-honeypot" aria-hidden="true"><label htmlFor="dp-website">网站</label><input id="dp-website" tabIndex={-1} autoComplete="off" value={contact.website} onChange={(e) => setContact((c) => ({ ...c, website: e.target.value }))} /></div>
          <label className="dp-checkbox"><input type="checkbox" checked={consent} onChange={(e) => { setConsent(e.target.checked); setError(null); }} /><span>我已阅读<a href="#data-notice">资料使用说明</a>，确认有权提供上述信息，并同意启盟就本次评级与合作联系我。</span></label>
          {alert("dp-submit")}
          <div className="dp-actions"><button className="btn btn-primary" type="submit" disabled={busy}>{busy ? "正在提交…" : "提交项目评级"}</button></div>
        </section>
      </form>}
      {!done && <aside className="dp-result" aria-label="填写进度">
        <span className="dp-eyebrow">填写进度</span>
        <dl className="dp-progress-list">{progress.map(([label, ok]) => <div key={label}><dt>{label}</dt><dd>{ok ? "已填写" : "待填写"}</dd></div>)}</dl>
        <p>提交后显示合作方向，受理人会按你留的方式联系。</p>
        <p><a href="#scoring-rules">了解评级口径</a></p>
        <p><Link href={`${PARTNER_PATH}#policy`}>查看 V{POLICY.version} 奖励与分润政策</Link></p>
      </aside>}
    </div>
  </div></section>;
}
