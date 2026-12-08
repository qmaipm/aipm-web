import type { Metadata } from "next";
import Link from "next/link";
import SeoFaq from "@/components/SeoFaq";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/pageMetadata";
import { SolPage, SolHero, SolSection, SolSteps, SolCols, SolCases, SolAside, SolMore, SolEnd } from "../_tpl/Sol";
import { HandoffLane } from "../_tpl/Diagrams";

// 供应商与分包管理（2026-12-07 重写，原「服务分包管理」，路径不变）。大纲：docs/SOLUTIONS-OUTLINE-AND-IMAGE-RULES.md §四-4。
// 企业转型写法：一条跨部门流程（出勤与服务记录 → 按合同核量 → 对账 → 结算）。
// 原页的示例指标（182 h、98.6% 等）与「260 人/天/月」不在 §4a 白名单，已删除。财务部门的对账细节仍在 /solutions/vendor。
export const metadata: Metadata = pageMetadata("/solutions/subcontract", {
  title: "物业外包供应商与分包管理 · 按合同核量、对账、结算 | 启盟科技",
  description:
    "物业外包供应商与分包管理方案：出勤与服务记录自动采集，按合同条款核量，对账和结算用同一份记录，多家供应商用同一套标准比较。超级工厂 4 家保洁供应商同尺衡量。",
});

const LANE = [
  { t: "服务记录", before: "供应商月底整理出勤和工作量报表", agent: "工牌和点位记录出勤、服务与时长" },
  { t: "按合同核量", before: "项目经理对着合同一项项核", agent: "合同条款变成核算规则，自动核量", human: "确认规则" },
  { t: "对账", before: "财务和供应商来回对表", agent: "差异自动列出，附记录依据" },
  { t: "结算", before: "人工出账单，月底才定", agent: "按考核结果生成账单草稿", human: "审批付款" },
];

const SITE_URL = process.env.SITE_URL || "https://www.aipm.cn";
const LD = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "启盟科技", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "智能体解决方案", item: `${SITE_URL}/solutions` },
    { "@type": "ListItem", position: 3, name: "企业转型", item: `${SITE_URL}/solutions#transform` },
    { "@type": "ListItem", position: 4, name: "供应商与分包管理", item: `${SITE_URL}/solutions/subcontract` },
  ],
};

export default function Page() {
  return (
    <SolPage>
      <JsonLd data={LD} />
      <SolHero
        crumbRoot={{ href: "/solutions#transform", label: "企业转型" }}
        crumb="供应商与分包管理"
        title={["供应商做了多少，", "按记录结算"]}
        lead={<>外包考核要项目、品质、财务三方一起核。<b>服务记录、合同核量、对账、结算接在同一份数据上，供应商也用这份记录证明履约。</b></>}
        cta={{ href: "/workshop/demo-day", label: "预约 Demo Day" }}
        secondary={{ href: "#lane", label: "看这条流程" }}
        proof={["出勤与服务自动记录", "按合同条款核量", "多家供应商同一把尺子"]}
        image={{ src: "/solutions/subcontract-hero.webp", alt: "园区连廊上，物业项目经理和外包保洁班长一起看平板上的服务记录，远处保洁员在清扫（场景示意）" }}
      />

      <SolSection id="lane" title="一条跨部门流程，从服务记录到结算"
        sub="过去每一步换一个部门，数字靠对表。现在智能体全程参与，人在两个节点做决定。">
        <HandoffLane
          label="供应商结算流程：服务记录、按合同核量、对账、结算；过去部门接力，现在智能体全程参与"
          steps={LANE}
          caption={<>相关系统：<Link href="/products/fmclaw/connectors/sensing">服务感知</Link> · <Link href="/products/fmclaw/connectors/workforce">工时与考勤</Link> · <Link href="/products/fmclaw/connectors/contracts">合同与供应商结算</Link></>}
        />
      </SolSection>

      <SolSection id="dims" title="考核看哪几项" tone="mist" split
        img={{ src: "/scene/vd-invoice.webp", alt: "财务人员对照供应商账单和电脑核对金额" }}
        sub="合同里写了什么，就按什么核。下面是常见的四类。">
        <SolSteps items={[
          { meta: "出勤", title: "人有没有到", body: "合同人数、出勤工时、在场工时。" },
          { meta: "服务", title: "服务做没做够", body: "点位频次、停留时长、漏做次数。" },
          { meta: "质量", title: "做得好不好", body: "照片评分、问题整改时效。", href: "/solutions/quality", linkText: "服务品质管理" },
          { meta: "响应", title: "工单办没办完", body: "及时接单率、及时完成率。" },
        ]} />
        <SolAside title="考核数据还能从这些地方补" body="合同之外的考核项，可以从现有渠道接入。" items={["飞书", "钉钉", "企业微信", "原有业务系统"]}
          href="/products/fmclaw/connectors#platforms" linkText="渠道怎么接" />
      </SolSection>

      <SolSection id="hard" title="难在哪" split
        img={{ src: "/solutions/subcontract-hard.webp", alt: "物业公司采购、项目负责人和供应商代表在会议桌两侧讨论服务合同条款（场景示意）" }}
        sub="系统能算账，难的是下面两件事。所以这件事要一把手推动。">
        <SolCols items={[
          { title: "服务要有记录", body: "点位和工牌要先部署。双方认同一份记录，核量和结算才顺。", href: "/products/fmclaw/connectors/sensing", linkText: "服务感知" },
          { title: "合同要跟着改", body: "按结果付费，合同条款要写清考核项和计算方式，和供应商提前谈好。" },
        ]} />
      </SolSection>

      <SolSection id="numbers" title="公开的结果" tone="mist"
        sub="口径见对应案例页。">
        <SolCases items={[
          { scene: "上海某新能源汽车超级工厂", result: <>600 多位保洁人员、<b>4 家</b>供应商交付同尺衡量</>, href: "/cases/gigafactory-4-vendor-cleaning" },
          { scene: "全球化共享办公企业", result: <><b>近 90 个</b>社区、10 多家供应商用同一套标准考核</>, href: "/cases/coworking-supplier-reconciliation" },
        ]} />
      </SolSection>

      <SolSection id="start" title="怎么开始" split
        img={{ src: "/solutions/subcontract-start.webp", alt: "财务人员和部署工程师坐在窗边，对照外包合同和上月账单，笔记本上是逐项核对的表格（场景示意）" }}
        sub="带一份外包合同和上个月的账单来，用一场 Demo Day 看哪些项能自动核。">
        <SolSteps items={[
          { meta: "Demo Day · 半天到 1 天", title: "带一份合同来验证", body: "把合同条款写成核算规则，对着真实记录算一遍。", href: "/workshop/demo-day", linkText: "Demo Day" },
          { meta: "FDE 服务", title: "工程师到现场陪着跑", body: "点位部署、规则配置、账单流程一起落地。", href: "/workshop/fde", linkText: "FDE 服务" },
        ]} />
        <SolMore>财务对账的细节见 <Link href="/solutions/vendor">供应商管理与自动对账</Link> · 业主方和物业公司共用一份记录，见 <Link href="/solutions/property-service-oversight">物业服务监督与考核</Link></SolMore>
      </SolSection>

      <SeoFaq
        heading="供应商与分包管理，常被问到的问题"
        serviceName="物业供应商与分包管理"
        serviceDesc="出勤与服务记录自动采集，按合同条款核量，对账和结算用同一份记录，多家外包供应商用同一套标准考核。"
        items={[
          { q: "怎么管好物业的外包供应商？", a: "关键是从数人头转向看结果：用服务感知和智能工牌采集到岗、工时、服务频次等过程数据，按合同里可衡量的成果考核和对账。多家供应商用同一套标准，交付好坏放在一起比。" },
          { q: "什么是 OBC 成果导向合约？", a: "OBC（Outcome-Based Contracting）以可衡量的绩效成果作为合同要求与付费依据，而不是人员编制数量。它给供应商改进的动力，也让甲方买到确定的结果。前提是成果能被记录和核验。" },
          { q: "外包服务账单怎么自动生成？", a: "先把合同条款整理成核算规则：合同总额、人数与工时要求、考核项和扣分方式。系统把出勤、服务、质量、工单数据按规则计算，通过 FMClaw™ 工作流生成账单草稿，差异附记录依据，最后由人审批付款。" },
          { q: "供应商对账成本高怎么办？", a: "用过程记录替代手工收集。双方看到的是同一份服务记录，差异自动列出并附依据，对账从逐项核对变成只看差异。供应商做到的部分有据可查，结算也更快。" },
          { q: "供应商与分包管理和供应商对账页有什么区别？", a: "本页讲整条流程：从服务记录、合同核量到对账结算，适合需要一把手推动的转型。供应商管理与自动对账页讲财务部门的对账细节：按合同核量、对比历史与市场、圈出异常。" },
        ]}
      />

      <SolEnd
        title={["带一份外包合同来，", "看账单能不能自动出"]}
        sub="从一家供应商、一类服务开始。"
        cta={{ href: "/workshop/demo-day", label: "预约 Demo Day" }}
        alt={<>同属企业转型：<Link href="/solutions/cost">降本增效与人员成本</Link> · <Link href="/solutions/quality">服务品质管理</Link> · 延伸阅读：<Link href="/insights/obc-practice">OBC 成果导向合约怎么落地</Link> · <Link href="/insights/obc-in-china">OBC 在中国的实践</Link></>}
      />
    </SolPage>
  );
}
