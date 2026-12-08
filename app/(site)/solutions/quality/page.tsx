import type { Metadata } from "next";
import Link from "next/link";
import SeoFaq from "@/components/SeoFaq";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/pageMetadata";
import { SolPage, SolHero, SolSection, SolSteps, SolCols, SolCases, SolMore, SolEnd } from "../_tpl/Sol";
import { HandoffLane } from "../_tpl/Diagrams";

// 服务品质管理（2026-12-07 重写，企业转型写法）。大纲：docs/SOLUTIONS-OUTLINE-AND-IMAGE-RULES.md §四-3。
// 核心取自草稿「质量解决方案：服务质量全链路」+ 原四个维度（过程、调度、评估、考核）。
// 草稿里的「投诉率下降 60%」不在 §4a 白名单，不发布。原文「闭环」「管控」已按禁用词表改写。
export const metadata: Metadata = pageMetadata("/solutions/quality", {
  title: "物业服务品质管理 · 定标准、管执行、评质量、做优化全链路 | 启盟科技",
  description:
    "物业服务品质管理方案：按空间和档次定服务标准，传感器记录每次服务，照片由 AI 评分并划分责任，考核与优化用同一份数据。医院案例六周内工单及时接单率 24% → 95%。",
});

const LANE = [
  { t: "定标准", before: "标准写在文件里，现场各做各的", agent: "按空间和档次匹配服务标准与频次", human: "确认标准" },
  { t: "管执行", before: "主管巡场、签到表、打电话", agent: "传感器记录每次服务，漏做自动派单" },
  { t: "评质量", before: "每月抽查，凭检查人判断", agent: "照片按同一标准评分，问题划到责任方" },
  { t: "做优化", before: "月底汇总，问题下月再说", agent: "日报月报自动生成，附调整建议", human: "定奖罚与调整" },
];

const SITE_URL = process.env.SITE_URL || "https://www.aipm.cn";
const LD = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "启盟科技", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "智能体解决方案", item: `${SITE_URL}/solutions` },
    { "@type": "ListItem", position: 3, name: "企业转型", item: `${SITE_URL}/solutions#transform` },
    { "@type": "ListItem", position: 4, name: "服务品质管理", item: `${SITE_URL}/solutions/quality` },
  ],
};

export default function Page() {
  return (
    <SolPage>
      <JsonLd data={LD} />
      <SolHero
        crumbRoot={{ href: "/solutions#transform", label: "企业转型" }}
        crumb="服务品质管理"
        title={["服务质量，", "从标准到考核一条链"]}
        lead={<>品质部、运营、项目经理各管一段时，质量只能靠抽查。<b>四段接在同一份数据上，每次服务都有记录。</b></>}
        cta={{ href: "/workshop/demo-day", label: "预约 Demo Day" }}
        secondary={{ href: "#lane", label: "看这条流程" }}
        proof={["按空间和档次定标准", "每次服务有记录", "考核与优化同一份数据"]}
        image={{ src: "/solutions/quality-hero.webp", alt: "写字楼大堂卫生间通道，保洁员推着清洁车出来，品质主管拿着手机查看刚做完的区域（场景示意）" }}
      />

      <SolSection id="lane" title="一条跨部门流程，从定标准到做优化"
        sub="过去每一段归一个部门，数据靠月底汇总。现在智能体全程参与，人在两个节点做决定。">
        <HandoffLane
          label="服务品质流程：定标准、管执行、评质量、做优化；过去部门接力，现在智能体全程参与"
          steps={LANE}
          caption={<>相关系统：<Link href="/products/fmclaw/connectors/space">空间与服务标准</Link> · <Link href="/products/fmclaw/connectors/sensing">服务感知</Link> · <Link href="/products/fmclaw/connectors/quality">品质巡查</Link> · <Link href="/products/fmclaw/connectors/reports">报表</Link></>}
        />
      </SolSection>

      <SolSection id="system" title="两个智能体群管执行和评估" tone="mist" split
        img={{ src: "/scene/qa-photo.webp", alt: "保洁员用手机拍下清洁完成后的洗手台" }}
        sub="执行交给运营管理智能体群，评估交给质量评估智能体群，考核由人定规则。">
        <SolSteps items={[
          { meta: "运营管理智能体群", title: "过程记录", body: "点位传感器和智能工牌记录谁来过、做了多久。", href: "/solutions/operations", linkText: "运营管理智能体群" },
          { meta: "运营管理智能体群", title: "智能调度", body: "识别质量风险点位，派人去做，项目经理只做审核。" },
          { meta: "质量评估智能体群", title: "质量评估", body: "主管按指引拍照，AI 识别问题，严重的自动派整改。", href: "/solutions/assessment", linkText: "质量评估智能体群" },
          { meta: "管理动作", title: "考核", body: "工作量和质量一起算，自有员工和外包用同一套指标。" },
        ]} />
      </SolSection>

      <SolSection id="hard" title="难在哪" split
        img={{ src: "/solutions/quality-hard.webp", alt: "品质经理和人力经理并排坐在桌前，一起修改员工考核表和激励方案（场景示意）" }}
        sub="四段都上系统不难，难的是下面两件事。所以这件事要一把手推动。">
        <SolCols items={[
          { title: "数据要接得进来", body: "点位传感器要装到位，照片和工单要进同一个地方。缺一段，考核就回到人工判断。", href: "/products/iot", linkText: "IoT 感知" },
          { title: "考核要跟着变", body: "指标进了考核，员工激励和外包合同都要相应调整。只上系统不改考核，推不动。", href: "/solutions/subcontract", linkText: "供应商与分包管理" },
        ]} />
      </SolSection>

      <SolSection id="numbers" title="公开的结果" tone="mist"
        sub="口径见对应案例页。">
        <SolCases items={[
          { scene: "上海一家三级综合国际医院", result: <>六周内工单及时接单率 <b>24% → 95%</b>，<b>414 项</b>服务标准数字化建模</>, href: "/cases/intl-hospital-medical-grade-fm" },
          { scene: "通信设备龙头 · 13 城 21 园区", result: <>2000 多个卫生间，达标率稳定 <b>95% 以上</b></>, href: "/cases/restroom-quality" },
        ]} />
      </SolSection>

      <SolSection id="start" title="怎么开始" split
        img={{ src: "/solutions/quality-start.webp", alt: "公区走廊里，部署工程师拿着平板上的照片记录，和拿纸质检查表的品质主管逐项对照（场景示意）" }}
        sub="带一类服务和现在的检查表来，用一场 Demo Day 看哪些项能换成记录。">
        <SolSteps items={[
          { meta: "Demo Day · 半天到 1 天", title: "带一条流程来验证", body: "用真实点位和照片跑一遍评分和派单。", href: "/workshop/demo-day", linkText: "Demo Day" },
          { meta: "FDE 服务", title: "工程师到现场陪着跑", body: "传感器部署、标准配置、考核规则一起落地。", href: "/workshop/fde", linkText: "FDE 服务" },
        ]} />
        <SolMore>业主方用同一份记录考核和结算，见 <Link href="/solutions/property-service-oversight">物业服务监督与考核</Link>。</SolMore>
      </SolSection>

      <SeoFaq
        heading="服务品质管理，常被问到的问题"
        serviceName="物业服务品质管理"
        serviceDesc="按空间和档次定服务标准，传感器记录每次服务，照片由 AI 评分并划分责任，考核与优化用同一份数据。"
        items={[
          { q: "物业服务质量怎么量化考核？", a: "把「好」拆成可衡量的指标：服务频次与到位率、停留时长、照片评分、问题整改时效、报修响应时间、投诉数量。数据来自点位传感器、智能工牌、现场照片和工单，自动生成达成率报告，自有员工和外包用同一套指标。" },
          { q: "什么是 AI 质检？", a: "用 AI 对现场照片和过程数据做自动核查：先判断空间类型和档次，再识别问题、划分责任、计算扣分。它替代一部分人工抽查，让检查更高频、扣分标准更统一，严重问题自动派整改工单。" },
          { q: "服务质量全链路包括哪些环节？", a: "四段：定标准（按空间和档次匹配服务内容与频次）、管执行（记录每次服务，漏做自动派单）、评质量（照片评分与责任划分）、做优化（日报月报与调整建议，进入下一轮标准）。四段用同一份数据，所以考核有依据，优化有方向。" },
          { q: "品质管理方案需要什么前提？", a: "三件事：服务点位装好传感器、员工佩戴智能工牌，过程数据自动采集；主管按指引去现场拍照，整改动作真的做；指标进考核，落到员工激励和外包合同上。三者都到位，质量才能提上来。" },
          { q: "「质价相符」对物业意味着什么？", a: "服务定价要与可衡量的服务质量挂钩。质量数据化后，物业公司能向业主说清楚钱花在哪，也能据此调整对外包服务商的考核和结算。" },
        ]}
      />

      <SolEnd
        title={["带上现在的检查表，", "看哪些项能换成记录"]}
        sub="从一类服务、一个项目开始。"
        cta={{ href: "/workshop/demo-day", label: "预约 Demo Day" }}
        alt={<>同属企业转型：<Link href="/solutions/cost">降本增效与人员成本</Link> · <Link href="/solutions/subcontract">供应商与分包管理</Link> · 延伸阅读：<Link href="/insights/restroom-complaint-ai-solution">卫生间投诉从抽检到全量追踪</Link> · <Link href="/scenarios/inspection">AI 质检场景</Link></>}
      />
    </SolPage>
  );
}
