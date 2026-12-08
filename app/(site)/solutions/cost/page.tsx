import type { Metadata } from "next";
import Link from "next/link";
import SeoFaq from "@/components/SeoFaq";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/pageMetadata";
import { SolPage, SolHero, SolSection, SolSteps, SolCols, SolCases, SolMore, SolEnd } from "../_tpl/Sol";
import { HandoffLane } from "../_tpl/Diagrams";

// 降本增效与人员成本（2026-12-07 重写，企业转型写法）。大纲：docs/SOLUTIONS-OUTLINE-AND-IMAGE-RULES.md §四-2。
// 核心取自草稿「成本解决方案：优化人员配置与排班」+ 原三阶段（源头 / 过程 / 持续）。
// 草稿里的「降低 10–20% 人力成本」不在 §4a 白名单，不发布。爱物管数字按 §4a 口径带「小规模自营验证」标注。
// 原「决策三问」长段落挪进 FAQ（GEO 层），人看层只留结论。
export const metadata: Metadata = pageMetadata("/solutions/cost", {
  title: "物业降本增效与成本控制 · 人员配置、排班、考勤、算薪一条线 | 启盟科技",
  description:
    "物业公司的 AI 降本增效方案：按服务点位和频次测算编制，排班、考勤、算薪用同一份数据，分源头、过程、持续三个阶段把人力成本降下来。华南 6 万㎡ 综合体约 76% 执行环节自动化，项目扭亏为盈。",
});

const LANE = [
  { t: "编制测算", before: "顾问或项目经理凭经验估", agent: "按点位和频次算出人机编制", human: "定编制" },
  { t: "排班", before: "主管手排，一人一张表", agent: "按编制和工作模式自动排班" },
  { t: "考勤", before: "打卡、补卡、人工核对", agent: "无感考勤，在场与作业工时自动记" },
  { t: "算薪", before: "财务月底汇总再算", agent: "按工时和考核自动算薪", human: "审核发放" },
];

const STAGES = [
  { meta: "源头降本 · 服务设计智能体群", title: "项目启动前，按数据定编制", body: "按服务点位和等级匹配标准，算出人机编制和预算。", href: "/solutions/service-design", linkText: "服务设计智能体群" },
  { meta: "过程降本 · 运营管理智能体群", title: "运营中，管理损耗交给智能体", body: "调度、核验、结算自动完成，管理岗只处理需要判断的事。", href: "/solutions/operations", linkText: "运营管理智能体群" },
  { meta: "持续降本 · 服务优化智能体群", title: "每月复盘，找出还能调的地方", body: "对着运营数据看人员和物料，调整意见进入下一轮编制。", href: "/solutions/optimization", linkText: "服务优化智能体群" },
];

const SITE_URL = process.env.SITE_URL || "https://www.aipm.cn";
const LD = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "启盟科技", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "智能体解决方案", item: `${SITE_URL}/solutions` },
    { "@type": "ListItem", position: 3, name: "企业转型", item: `${SITE_URL}/solutions#transform` },
    { "@type": "ListItem", position: 4, name: "降本增效与人员成本", item: `${SITE_URL}/solutions/cost` },
  ],
};

export default function Page() {
  return (
    <SolPage>
      <JsonLd data={LD} />
      <SolHero
        crumbRoot={{ href: "/solutions#transform", label: "企业转型" }}
        crumb="降本增效与人员成本"
        title={["人员配置与排班，", "按真实数据来"]}
        lead={<>编制、排班、考勤、算薪原本分在三四个岗位。<b>接在同一份数据上之后，人力成本才算得清、降得下。</b></>}
        cta={{ href: "/workshop/demo-day", label: "预约 Demo Day" }}
        secondary={{ href: "#lane", label: "看这条流程" }}
        proof={["编制按点位和频次算", "排班、考勤、算薪一条线", "三个阶段持续降"]}
        image={{ src: "/solutions/cost-hero.webp", alt: "写字楼员工通道换班时，主管拿着平板看排班，保洁和安保人员戴着工牌经过考勤机（场景示意）" }}
      />

      <SolSection id="lane" title="一条跨部门流程，从编制到算薪"
        sub="过去每一步换一个岗位，数据靠交接。现在智能体全程参与，人在两个节点做决定。">
        <HandoffLane
          label="人员成本流程：编制测算、排班、考勤、算薪；过去岗位接力，现在智能体全程参与"
          steps={LANE}
          caption={<>相关系统：<Link href="/products/fmclaw/connectors/space">空间与服务标准</Link> · <Link href="/products/fmclaw/connectors/workforce">工时与考勤排班</Link> · <Link href="/solutions/payroll">人员薪酬</Link></>}
        />
      </SolSection>

      <SolSection id="stages" title="源头、过程、持续，三个阶段" tone="mist" split
        img={{ src: "/scene/cost-review.webp", alt: "财务经理和项目经理一起核对项目预算" }}
        sub="每个阶段由一个智能体群承担，数据在三段之间往下传。">
        <SolSteps items={STAGES} />
      </SolSection>

      <SolSection id="hard" title="难在哪" split
        img={{ src: "/solutions/cost-hard.webp", alt: "总经理站在会议桌一端，运营、财务、人力负责人围坐讨论跨部门流程（场景示意）" }}
        sub="软件装上不难，难的是下面两件事。所以这件事要一把手推动。">
        <SolCols items={[
          { title: "数据要接得进来", body: "考勤、工单、点位记录分散在几套系统里。接不进来，编制和排班还是靠估。", href: "/solutions/data-governance", linkText: "数据治理" },
          { title: "部门边界要有人打破", body: "排班归运营，算薪归财务，编制归经营。流程连起来，岗位分工也要跟着调。", href: "/products/fmclaw/workflow-engine", linkText: "工作流引擎" },
        ]} />
      </SolSection>

      <SolSection id="numbers" title="公开的结果" tone="mist"
        sub="人力成本约占物业企业总成本 57.8%（平安证券物业管理行业研报）。案例口径见对应案例页，不同项目起点不同，实际幅度会有差异。">
        <SolCases items={[
          { scene: "华南 6 万㎡ 商业综合体", result: <>114 个执行环节约 <b>76%</b> 自动化，项目扭亏为盈</>, href: "/cases/south-china-mixed-use-6-to-1" },
          { scene: "爱物管 · 小规模自营验证", result: <>管理层 <b>69 → 5</b> 人，非行业普遍值</>, href: "/company/aipm-validation", img: "/cases/aipm-cover.jpg" },
        ]} />
      </SolSection>

      <SolSection id="start" title="怎么开始" split
        img={{ src: "/solutions/cost-start.webp", alt: "部署工程师和项目经理并排坐着，笔记本上是编制测算图，桌上放着组织架构和月度成本表（场景示意）" }}
        sub="带一个项目的人员架构和近 12 个月收支来，用一场 Demo Day 看编制测算的结果。">
        <SolSteps items={[
          { meta: "Demo Day · 半天到 1 天", title: "带一条流程来验证", body: "用你的真实数据跑一遍编制测算和排班。", href: "/workshop/demo-day", linkText: "Demo Day" },
          { meta: "FDE 服务", title: "工程师到现场陪着跑", body: "产品加顾问服务，按阶段落到项目里。", href: "/workshop/fde", linkText: "FDE 服务" },
        ]} />
        <SolMore>不想自己推动这场调整，也可以把项目整体委托给我们经营，见 <Link href="/ai-service/delegated-operation">物业委托管理</Link>。</SolMore>
      </SolSection>

      <SeoFaq
        heading="物业降本增效，常被问到的问题"
        serviceName="物业公司 AI 降本增效方案"
        serviceDesc="按服务点位和频次测算编制，排班、考勤、算薪用同一份数据，分源头、过程、持续三阶段降低物业人力成本。"
        items={[
          { q: "物业公司做 AI 降本增效，通常先从哪里开始？", a: "先从现在正靠人盯着、结果又能被数据核验的一段工作开始，不从组织架构开始。多数物业公司的第一步是品质核验或设备巡检：这两件事有了数据，后面的人员配置、排班、供应商考核才有依据；第二步才是用测算重排人机编制。华南 6 万㎡ 综合体的顺序就是这样：先把 114 个执行环节里的约 76% 交给系统运行，人员调整是随之而来的结果。" },
          { q: "物业成本控制从哪里入手？", a: "从人力成本入手，它约占物业企业总成本的 57.8%（平安证券物业管理行业研报）。先按服务点位和频次核清真实工时，再看编制、排班和外包合同哪里有富余；物料和能耗放在第二步。不建议一开始就压单价或砍人，那样往往先伤服务品质。完整思路见《物业公司 AI 降本增效，有哪些推荐的解决方案》。" },
          { q: "物业人员配置和排班怎么优化？", a: "先按服务点位、服务等级和频次算出需要多少工时，再按人效数据折成人机编制；排班按编制和工作模式自动生成，考勤记录在场与作业工时，算薪直接用这份工时和考核结果。四步用同一份数据，哪个点位人多了、哪个时段人少了，复盘时一眼能看出来。" },
          { q: "哪些动作适合交给 AI？", a: "三类：核验（到岗、作业、读数是否真实）、调度（派单、排班、机器人任务）、汇总（对账、日报、复盘）。不适合交给 AI 的：面对面沟通、纠纷处理，以及对异常的最终处置决定。一个 30 万㎡ 园区的实际分工：AI 统一调度 23 名一线人员与 16 台机器人，人负责边角、突发与客户接触。" },
          { q: "怎么判断一个项目值不值得先推进？", a: "看三个条件：人力成本占比高（行业平均 57.8%，来源：平安证券物业管理行业研报）且有量化数据；管理层愿意改流程而不只是装系统；项目规模足够让一次改造摊得开，原则上 3 万㎡ 以上优先。只满足第一条的，建议先做巡检核验把数据补起来。" },
          { q: "AI 降本会不会只是减员？", a: "核心是提升人均产出。减少的是无效工时与管理损耗，人从重复劳动转向更需要人的服务。爱物管的自营验证中，管理层从 69 人到 5 人、项目经理从 51 人到 1 人，这是小规模自营验证结果，非行业普遍值。" },
          { q: "降本方案需要替换现有系统吗？", a: "不需要整体替换。可在现有考勤、工单、IoT 等数据之上接入，先用一个真实业务跑通，再逐步扩展。" },
        ]}
      />

      <SolEnd
        title={["把一个真实项目，", "跑一遍编制测算"]}
        sub="带上人员架构和近 12 个月收支。"
        cta={{ href: "/workshop/demo-day", label: "预约 Demo Day" }}
        alt={<>同属企业转型：<Link href="/solutions/quality">服务品质管理</Link> · <Link href="/solutions/subcontract">供应商与分包管理</Link> · 延伸阅读：<Link href="/insights/property-ai-cost-reduction">AI 降本增效的三阶段方案</Link> · <Link href="/insights/digital-labor">数字劳动力</Link> · <Link href="/insights/digital-labor-trends">数字劳动力的发展趋势</Link></>}
      />
    </SolPage>
  );
}
