// 工具箱 · 系统子页共用模板（2026-10-27）。18 个子页同一结构，改一处全部生效。
// 2026-12-12：面包屑中段显示所属分组（设施设备运维 / 物业服务 / 用户服务 / 经营管理）；「一套感知」段按 sensing 标记显示。
// 首屏 → 是什么（可整段引用）→ 常见问题 → 常用功能 → AI 多做的 →（现场管理组：一套感知共用）→ 对照 → 联动 → 界面/案例 → 怎么开通 → FAQ → 其他系统。
// 文案原则：用客户的叫法；只写已有能力；外部数据注明来源；数字只用 SEO-GEO-STRATEGY §4a 白名单。
import Link from "next/link";
import type { ReactNode } from "react";
import JsonLd from "@/components/JsonLd";
import SeoFaq from "@/components/SeoFaq";
import { FmFoot } from "../_brain";
import {
  SolPage, SolHero, SolDefine, SolSection, SolCompare, SolSteps, SolCols, SolTable, SolFigure, SolCases, SolMore, SolEnd,
} from "../../../solutions/_tpl/Sol";
import { HubDiagram, EvidenceChain } from "../../../solutions/_tpl/Diagrams";
import { HUB, GROUPS, SYSTEMS, SOLS, USED_IN, sysHref, groupOf, groupHref, usesSensing, type SysSlug } from "./_systems";
import { casesUsing } from "../../../cases/cases";
import "./sys.css";

const SITE_URL = process.env.SITE_URL || "https://www.aipm.cn";

type QA = { q: string; a: string };

export type SysProps = {
  slug: SysSlug;
  hero: { title: string[]; lead: ReactNode; proof: string[] };
  define: ReactNode;
  /** head 缺省为「问题 / 具体表现」两列；设备页用三列（问题 / 出现在 / 具体表现）。 */
  pains: { rows: ReactNode[][]; note?: ReactNode; head?: string[] };
  base: string[];
  ai: { title: string; body: ReactNode }[];
  aiImg: { src: string; alt: string };
  /** AI 板块之后的补充内容（如停车日报样表、门禁适用场景） */
  extra?: { title: string; sub?: ReactNode; body: ReactNode };
  /** 2026-12-13：需要两段补充内容时用 extras（底色自动交替）；与 extra 二选一。 */
  extras?: { title: string; sub?: ReactNode; body: ReactNode }[];
  /** 2026-12-07：同一份数据，物业公司与业主两种用法（门禁、停车、楼宇自控）。 */
  uses?: { rows: { k: string; pm: ReactNode; owner: ReactNode }[]; more?: ReactNode };
  compare: { k: string; before: ReactNode; after: ReactNode }[];
  /** 对照表左列名，默认按组：设施设备运维「传统楼宇系统」，其余「传统物业系统」。 */
  compareLabel?: string;
  links: { title: string; body: ReactNode; href?: string; linkText?: string }[];
  ui?: { src: string; alt: string; caption: string; w: number; h: number };
  /** 2026-12-13：「在用的项目」由 cases.ts 的 systems 字段自动生成（casesUsing）。
   *  这里只放不是案例页的补充证据（如方案页里的测算），会排在案例后面。 */
  cases?: { scene: string; result: ReactNode; href: string }[];
  faq: QA[];
  /** 延伸阅读：对应的研究文章 */
  reads?: { href: string; title: string }[];
  serviceDesc: string;
  updated: string;
};

export function SysPage(p: SysProps) {
  const sys = SYSTEMS.find((s) => s.slug === p.slug)!;
  const path = sysHref(p.slug);
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "启盟科技", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "AI 物业经理 FMClaw™", item: `${SITE_URL}/products/fmclaw` },
      { "@type": "ListItem", position: 3, name: "工具箱 · 楼宇与物业系统", item: `${SITE_URL}${HUB}` },
      { "@type": "ListItem", position: 4, name: sys.full, item: `${SITE_URL}${path}` },
    ],
  };
  const others = SYSTEMS.filter((s) => s.slug !== p.slug);
  const usedBy = [
    ...casesUsing(p.slug).map((c) => ({ scene: c.who, result: <>{c.cardMetric}</>, href: `/cases/${c.slug}` })),
    ...(p.cases ?? []).filter((x) => !x.href.startsWith("/cases/")),
  ];
  const grp = groupOf(p.slug);
  const extras = p.extras ?? (p.extra ? [p.extra] : []);
  // 2026-12-13：中段按顺序交替底色（一套感知段为白底时从 mist 起），避免相邻两段同色。
  const seq = [
    ...extras.map((x) => `x:${x.title}`),
    ...(p.uses ? ["uses"] : []),
    "compare", "links",
    ...(p.ui ? ["ui"] : []),
    ...(usedBy.length > 0 ? ["cases"] : []),
    "sols",
  ];
  const tone: Record<string, "mist" | undefined> = {};
  let mist = !usesSensing(p.slug); // AI 段是 mist；有一套感知段时它是白底
  for (const k of seq) { mist = !mist; tone[k] = mist ? "mist" : undefined; }

  return (
    <SolPage>
      <JsonLd data={breadcrumbLd} />

      <SolHero
        crumbRoot={{ href: HUB, label: "工具箱 · 楼宇与物业系统" }}
        crumb={`${grp.title} · ${sys.name}`}
        title={p.hero.title}
        lead={p.hero.lead}
        cta={{ href: `/contact?intent=demo&from=${path}`, label: "预约演示" }}
        secondary={{ href: "#ai", label: "看 AI 多做了什么" }}
        proof={p.hero.proof}
        image={{ src: sys.img, alt: sys.alt }}
      />

      <SolDefine term={`${sys.full}是什么`}>{p.define}</SolDefine>

      <SolSection title="用传统系统，常遇到这些问题" tone="mist">
        <SolTable head={p.pains.head ?? ["问题", "具体表现"]} rows={p.pains.rows} />
        {p.pains.note && <p className="spt-note">{p.pains.note}</p>}
      </SolSection>

      <SolSection title="常用功能，都有" sub="同类系统常见的功能，这里都有，不用另买一套。">
        <ul className="sys-base">{p.base.map((x) => <li key={x}>{x}</li>)}</ul>
      </SolSection>

      <SolSection id="ai" title="加了 AI，多出来这几件事" tone="mist" split img={p.aiImg}>
        <SolSteps items={p.ai} />
      </SolSection>

      {usesSensing(p.slug) && (
        <SolSection title="一套感知，保洁、工程、安保共用"
          sub="不用每个工种各装一套。点位传感器装一次，每个人戴一张智能工牌，同一份记录同时用在下面几个系统里。">
          <SolCols items={[
            { title: "点位传感器装一次", body: "装在卫生间、机房、消防点位、巡更点这些服务点位上，无需布线，所有工种共用。" },
            { title: "每人一张智能工牌", body: "已经给保洁布了点位的项目，安保、工程加工牌就能用；反过来也一样。" },
            { title: "一份记录，多处用", body: "同一份点位记录，同时用于保洁达标、巡更、设备巡检的人单合一、消防巡查、品质复核和工时核算。", ...(p.slug === "sensing" ? {} : { href: sysHref("sensing"), linkText: "服务感知系统" }) },
          ]} />
        </SolSection>
      )}

      {extras.map((x) => (
        <SolSection key={x.title} title={x.title} sub={x.sub} tone={tone[`x:${x.title}`]}>
          {x.body}
        </SolSection>
      ))}

      {p.uses && (
        <SolSection id="uses" title="物业公司怎么用，业主怎么用" tone={tone.uses}
          sub="同一份数据，两边看的重点不同。">
          <SolTable head={["看什么", "物业公司", "业主"]} rows={p.uses.rows.map((r) => [r.k, r.pm, r.owner])} />
          {p.uses.more && <SolMore>{p.uses.more}</SolMore>}
        </SolSection>
      )}

      <SolSection title="和传统做法比" tone={tone.compare}>
        {/* 2026-12-12 二改：楼宇系统和物业系统分开比，设施设备运维组对照「传统楼宇系统」，其余对照「传统物业系统」。 */}
        <SolCompare labels={[p.compareLabel ?? (grp.id === "asset" ? "传统楼宇系统" : "传统物业系统"), "加了 AI 之后"]} rows={p.compare} />
      </SolSection>

      <SolSection title="和其他系统连在一起" tone={tone.links}
        sub="几个系统用的是同一套数据，所以一件事能从头办到尾，不用人在系统之间来回抄。">
        <HubDiagram
          label={`${sys.full}和其他系统接在同一个行业数据本体上`}
          flow="through"
          left={{ title: sys.name, items: sys.ai.map((a) => ({ t: a })) }}
          hub={{ k: "FMCLAW™", t: "行业数据本体", s: "人、空间、设备、服务标准与规则，统一成一套业务事实" }}
          right={{ title: "接着用这份数据", items: p.links.map((l) => ({ t: l.title, s: l.body, href: l.href })) }}
          caption={<>系统名可点击。全部系统见 <Link href={HUB}>楼宇与物业系统总览</Link>。</>}
        />
      </SolSection>

      {p.ui && (
        <SolSection title="真实界面" tone={tone.ui}>
          <SolFigure src={p.ui.src} alt={p.ui.alt} caption={p.ui.caption} ui w={p.ui.w} h={p.ui.h} />
        </SolSection>
      )}

      {usedBy.length > 0 && (
        <SolSection title="在用的项目" tone={tone.cases}>
          <SolCases items={usedBy} />
        </SolSection>
      )}

      {/* 2026-12-08：系统是产品，解决方案是组合。数据来自 _systems.ts USED_IN， */}
      <SolSection id="solutions" title="用在哪些解决方案" tone={tone.sols}
        sub={<>{sys.name}可以单独开通，也是下面几个解决方案的一部分。</>}>
        <SolCols items={USED_IN[p.slug].map((u) => ({ meta: SOLS[u.sol].who, title: SOLS[u.sol].label, body: u.role, href: SOLS[u.sol].href }))} />
        <SolMore>全部方案见 <Link href="/solutions">智能体解决方案</Link>。</SolMore>
      </SolSection>

      <SolSection title="已有系统怎么办，怎么开通">
        <EvidenceChain
          label="开通三步：已有系统原样接入、先开最急需的一个系统、跑出效果再加"
          nodes={[
            { t: "原样接进来", s: "在用的系统和设备不用换", rec: ["数据接进 FMClaw™", "结果写回原系统"] },
            { t: "先开这一个", s: "按模块开通，不用一次买齐", rec: ["从最急需的一个开始", "按项目报价"] },
            { t: "跑出效果再加", s: "缺什么功能再补什么", rec: ["同一份数据，不用重新接"], human: "加不加由你定" },
          ]}
          caption="上线服务、数据接入和硬件按项目报价。"
        />
      </SolSection>

      <SeoFaq
        heading={`关于${sys.full}，常被问到的问题`}
        serviceName={sys.full}
        serviceDesc={p.serviceDesc}
        items={p.faq}
      />

      <SolSection title="工具箱里的其他系统" tone="mist">
        <nav className="sys-nav2" aria-label="工具箱里的其他系统">
          {GROUPS.map((g) => {
            const list = others.filter((s) => s.group === g.id);
            if (!list.length) return null;
            return (
              <div key={g.id}>
                <p className="h"><Link href={groupHref(g.id)}>{g.title}</Link></p>
                <ul>{list.map((s) => <li key={s.slug}><Link href={sysHref(s.slug)}>{s.name}</Link></li>)}</ul>
              </div>
            );
          })}
          <div>
            <p className="h">总览</p>
            <ul><li><Link href={HUB}>楼宇与物业系统总览</Link></li><li><Link href="/products/iot">IoT 物理世界感知</Link></li></ul>
          </div>
        </nav>
        {p.reads && p.reads.length > 0 && (
          <ul className="sys-reads" aria-label="延伸阅读">
            {p.reads.map((r) => <li key={r.href}><Link href={r.href}><small>延伸阅读</small>{r.title}</Link></li>)}
          </ul>
        )}
        <SolMore>系统之外，AI 如何把一个项目的日常管理接下来，见 <Link href="/products/fmclaw">AI 物业经理 FMClaw™</Link> 与 <Link href="/solutions">解决方案</Link>。</SolMore>
      </SolSection>

      <FmFoot updated={p.updated} />

      <SolEnd
        title={["先开这一个系统，", "用你的数据跑一遍"]}
        sub="不换现有系统，先看 AI 在你的项目上能多做什么。"
        cta={{ href: `/contact?intent=demo&from=${path}`, label: "预约演示" }}
        alt={<>继续了解：<Link href={HUB}>楼宇与物业系统总览</Link> · <Link href="/cases">客户案例</Link></>}
      />
    </SolPage>
  );
}
