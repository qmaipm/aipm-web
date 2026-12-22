"use client";
import { useState } from "react";
import Link from "next/link";
import { GRADES, PARTNER_PATH, POLICY, ROLES, estimateReturns, money, percent, type Grade, type Role } from "@/lib/delegated-policy";
import { COOPERATION_DIRECTIONS } from "@/lib/delegated-presentation";

/** 提交成功后：编号、合作方向，和给推荐伙伴选看的收益情景（只在本页计算，不提交） */
export default function RatingOutcome({ sid, grade }: { sid: string; grade: Grade }) {
  const [role, setRole] = useState<Role>("refer");
  const [strategic, setStrategic] = useState(false);
  const [fixed, setFixed] = useState("");
  const [efficiency, setEfficiency] = useState("");
  const [months, setMonths] = useState("36");
  const direction = COOPERATION_DIRECTIONS[grade];
  const base = estimateReturns(grade, role, strategic, 0, 0, 12);
  let estimate: ReturnType<typeof estimateReturns> | null = null;
  let problem = "";
  if (fixed !== "" && efficiency !== "") {
    try { estimate = estimateReturns(grade, role, strategic, Number(fixed) * 10000, Number(efficiency) * 10000, Number(months)); }
    catch (e) { problem = (e as Error).message; }
  }
  return <div className="dp-review">
    <div role="status"><h2 className="dp-step-title">已收到你的项目评级</h2>
      <p>受理人核对资料后会与你联系。沟通时可以提供编号 <b>{sid}</b>。</p></div>
    <span className="dp-eyebrow">合作方向参考</span>
    <h3 className="dp-outcome">{direction.label}</h3>
    <p className="dp-direction-copy">{direction.description}</p>
    <details className="dp-disclosure dp-earnings"><summary>伙伴收益情景（选看）</summary>
      <p className="dp-small">推荐项目的伙伴可以展开查看，业主不用填写。这里的内容只在本页计算，不会提交。</p>
      {!GRADES[grade].opening ? <p className="dp-message">当前信息尚不适用标准奖励与分润测算。可先沟通合作需求，具体条件与报酬另行书面确认。</p> : <>
        <div className="dp-field"><label htmlFor="dp-role">预计参与角色</label><select id="dp-role" value={role} onChange={(e) => setRole(e.target.value as Role)}>{Object.entries(ROLES).map(([k, r]) => <option key={k} value={k}>{r.label}</option>)}</select><small>{ROLES[role].work}。最终角色需书面确认。</small></div>
        <label className="dp-checkbox"><input type="checkbox" checked={strategic} onChange={(e) => setStrategic(e.target.checked)} /><span>按获得 S 战略标签的情景计算<small style={{ display: "block" }}>S 标签需提供正式证明材料并经专项确认，勾选不代表已获批。</small></span></label>
        <dl className="dp-money-list"><div><dt>开业奖励{strategic ? "（S 获批情景）" : ""}</dt><dd>{money(base.opening)}</dd></div><div><dt>固定酬金分润比例</dt><dd>{percent(base.fixedRate)}</dd></div><div><dt>提效酬金分润比例</dt><dd>{percent(base.efficiencyRate)}</dd></div></dl>
        <p className="dp-small">标准政策不是应付金额。开业奖励需满足合同生效、正式进场、运营启动及首笔固定管理酬金回款条件。</p>
        <h3>有酬金假设时，再算金额</h3>
        <div className="dp-field"><label htmlFor="dp-fixed">预计固定管理酬金（万元／年）</label><input id="dp-fixed" type="number" inputMode="decimal" min="0" step="any" value={fixed} onChange={(e) => setFixed(e.target.value)} placeholder="未知时不必填写" /></div>
        <div className="dp-field"><label htmlFor="dp-efficiency">提效管理酬金情景（万元／年）</label><input id="dp-efficiency" type="number" inputMode="decimal" min="0" step="any" value={efficiency} onChange={(e) => setEfficiency(e.target.value)} placeholder="可填 0 查看无提效酬金情景" /><small>实际计提需成果达到约定条件，并经客户确认。不填写项目总体降本金额。</small></div>
        <div className="dp-field"><label htmlFor="dp-months">情景期限（月）</label><input id="dp-months" type="number" min="1" max={POLICY.maxMonths} step="1" value={months} onChange={(e) => setMonths(e.target.value)} /><small>自正式运营起最长连续 {POLICY.maxMonths} 个月；应使用实际有效合同期限。</small></div>
        {problem && <p className="dp-message" role="alert">{problem}</p>}
        {estimate && <div className="dp-message" aria-live="polite"><b>假设酬金每年相同、满足全部形成条件并全额回款</b><dl className="dp-money-list"><div><dt>一次开业奖励</dt><dd>{money(estimate.opening)}</dd></div><div><dt>{months} 个月固定酬金分润</dt><dd>{money(estimate.fixed)}</dd></div><div><dt>{months} 个月提效酬金分润</dt><dd>{money(estimate.efficiency)}</dd></div><div><dt>情景合计，非收益承诺</dt><dd>{money(estimate.total)}</dd></div></dl></div>}
      </>}
    </details>
    <div className="dp-actions"><Link className="btn btn-ghost" href={PARTNER_PATH}>返回发展伙伴计划</Link></div>
  </div>;
}
