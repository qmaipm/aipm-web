// 解决方案栏目 · 代码绘制示意图（2026-12-07）。
// 规则（docs/SOLUTIONS-OUTLINE-AND-IMAGE-RULES.md §七）：HTML + CSS 绘制，文字可被检索；
// 颜色只用蓝绿（智能体、数据）与琥珀（人做决定）。不做装饰，每张图只讲一件事。
import Link from "next/link";
import type { ReactNode } from "react";
import "./diagrams.css";

type Node = { t: string; s?: ReactNode; href?: string; id?: string; human?: boolean };

function NodeItem({ n, side }: { n: Node; side: "l" | "r" }) {
  const inner = (<><b>{n.t}</b>{n.s && <span>{n.s}</span>}</>);
  return (
    <li className={`dg-node is-${side}${n.human ? " is-human" : ""}`} id={n.id}>
      {n.href ? <Link href={n.href}>{inner}</Link> : <div>{inner}</div>}
    </li>
  );
}

/** 汇聚图：左列 → 中枢 → 右列。flow="in" 两侧都流入中枢；flow="through" 左侧流入、右侧流出。 */
export function HubDiagram({
  label, left, right, hub, flow = "in", caption,
}: {
  label: string;
  left: { title: string; items: Node[] };
  right: { title: string; items: Node[] };
  hub: { k: string; t: string; s: string; tags?: string[] };
  flow?: "in" | "through";
  caption?: ReactNode;
}) {
  return (
    <figure className={`dg dg-hub is-${flow}`} aria-label={label}>
      <div className="dg-frame">
        <div className="dg-hub__grid">
          <div className="dg-col is-l" style={{ ["--n" as string]: left.items.length }}>
            <p className="dg-col__t">{left.title}</p>
            <ul>{left.items.map((n) => <NodeItem key={n.t} n={n} side="l" />)}</ul>
          </div>
          <div className="dg-core">
            <div className="dg-core__box">
              <span className="k">{hub.k}</span>
              <strong>{hub.t}</strong>
              <span className="s">{hub.s}</span>
              {hub.tags && <span className="tags">{hub.tags.map((x) => <i key={x}>{x}</i>)}</span>}
            </div>
          </div>
          <div className="dg-col is-r" style={{ ["--n" as string]: right.items.length }}>
            <p className="dg-col__t">{right.title}</p>
            <ul>{right.items.map((n) => <NodeItem key={n.t} n={n} side="r" />)}</ul>
          </div>
        </div>
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

/** 跨部门泳道：上排「过去」几个岗位接力；下排智能体全程参与，琥珀色为人做决定的节点。 */
export function HandoffLane({
  label, steps, caption,
}: {
  label: string;
  steps: { t: string; before: string; agent: string; human?: string }[];
  caption?: ReactNode;
}) {
  const n = steps.length;
  return (
    <figure className="dg dg-lane" aria-label={label}>
      <div className="dg-frame">
        <div className="dg-lane__grid" style={{ ["--n" as string]: n }}>
          <span className="dg-lane__rh is-h" aria-hidden="true" />
          {steps.map((s, i) => (
            <span className="dg-lane__step" key={s.t} style={{ gridColumn: i + 2 }}>
              <i>{String(i + 1).padStart(2, "0")}</i>{s.t}
            </span>
          ))}

          <span className="dg-lane__rh" style={{ gridRow: 2 }}>过去</span>
          {steps.map((s, i) => (
            <span className="dg-lane__old" key={s.t} style={{ gridColumn: i + 2, gridRow: 2 }}>
              <em>{s.before}</em>
              {i < n - 1 && <small className="hand">交接</small>}
            </span>
          ))}

          <span className="dg-lane__rh is-a" style={{ gridRow: 3 }}>智能体</span>
          <span className="dg-lane__band" style={{ gridColumn: `2 / ${n + 2}`, gridRow: 3 }} aria-hidden="true" />
          {steps.map((s, i) => (
            <span className="dg-lane__ai" key={s.t} style={{ gridColumn: i + 2, gridRow: 3 }}>{s.agent}</span>
          ))}

          <span className="dg-lane__rh is-p" style={{ gridRow: 4 }}>人</span>
          {steps.map((s, i) => (
            <span className={`dg-lane__p${s.human ? " on" : ""}`} key={s.t} style={{ gridColumn: i + 2, gridRow: 4 }}>
              {s.human ?? ""}
            </span>
          ))}
        </div>

        {/* 窄屏：按步骤纵向排 */}
        <ol className="dg-lane__m">
          {steps.map((s, i) => (
            <li key={s.t}>
              <p className="t"><i>{String(i + 1).padStart(2, "0")}</i>{s.t}</p>
              <p className="o"><small>过去</small>{s.before}</p>
              <p className="a"><small>智能体</small>{s.agent}</p>
              {s.human && <p className="p"><small>人</small>{s.human}</p>}
            </li>
          ))}
        </ol>

        <p className="dg-legend" aria-hidden="true">
          <span className="a">智能体做</span><span className="p">人做决定</span><span className="o">过去的岗位接力</span>
        </p>
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

/** 证据链：横向 3–4 个节点，每个节点列出这一步留下的记录。human 为琥珀标注。 */
export function EvidenceChain({
  label, nodes, caption,
}: {
  label: string;
  /** rec：短记录清单（带勾）；p：一段说明文字（不带勾）。两者都可省略。 */
  nodes: { t: string; s: string; rec?: string[]; p?: string; human?: string }[];
  caption?: ReactNode;
}) {
  return (
    <figure className="dg dg-chain" aria-label={label}>
      <div className="dg-frame">
        <ol className="dg-chain__row" style={{ ["--n" as string]: nodes.length }}>
          {nodes.map((n, i) => (
            <li key={n.t}>
              <span className="no">{String(i + 1).padStart(2, "0")}</span>
              <b>{n.t}</b>
              <span className="s">{n.s}</span>
              {n.p && <p className="p">{n.p}</p>}
              {n.rec && n.rec.length > 0 && <ul>{n.rec.map((r) => <li key={r}>{r}</li>)}</ul>}
              {n.human && <span className="hm">{n.human}</span>}
            </li>
          ))}
        </ol>
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
