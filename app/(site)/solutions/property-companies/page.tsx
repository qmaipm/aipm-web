import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/pageMetadata";
import JsonLd from "@/components/JsonLd";
import SeoFaq from "@/components/SeoFaq";
import { SolPage, SolHero, SolSection, SolDepts, SolGroupCards, SolFigure, SolCases, SolMore, SolEnd } from "../_tpl/Sol";
import { HubDiagram } from "../_tpl/Diagrams";

// 物业公司 · 设施服务商身份页（2026-12-07）。大纲：docs/SOLUTIONS-OUTLINE-AND-IMAGE-RULES.md §一。
// 人看层：一句话 + 图 + 表；定义、清单、长答案放 FAQ。数字只用 §4a 白名单。
const SITE_URL = process.env.SITE_URL || "https://www.aipm.cn";
const PATH = "/solutions/property-companies";
const C = "/products/fmclaw/connectors";

export const metadata: Metadata = pageMetadata(PATH, {
  title: "物业公司 AI 解决方案 · 客服、工程、安保、品质、财务各部门怎么用 | 启盟科技",
  description:
    "物业公司和设施服务商的 AI 管理系统：客服、工程、秩序维护、环境、品质、财务、人力、信息化 8 个部门接在同一个 FMClaw™ 行业数据本体上，现有收费、工单系统原样接入，从一个部门开始用。",
});

const DEPTS = [
  { id: "customer", t: "客服部", s: "报修、投诉", alt: "物业服务中心前台，戴耳麦的客服人员听业主描述问题，同事在电脑上建单（场景示意）" },
  { id: "engineering", t: "工程部", s: "巡检、设备", alt: "设备机房里，工程人员对着压力表核对平板上的读数照片（场景示意）" },
  { id: "security", t: "秩序维护部", s: "巡更、门禁、车场", alt: "傍晚的园区广场，保安手持巡更设备经过立柱上的巡更点（场景示意）" },
  { id: "environment", t: "环境部", s: "保洁、绿化", alt: "园区步道旁，绿化工修剪绿篱，保洁员推着清洁车经过楼门口（场景示意）" },
  { id: "quality", t: "品质部", s: "检查、评分", alt: "茶水间里，品质主管用手机拍下刚清洁的台面，保洁员在旁等候（场景示意）" },
  { id: "finance", t: "财务与经营部", s: "收费、结算", alt: "物业公司财务室，财务经理和会计一起看屏幕上的账单核对表（场景示意）" },
  { id: "hr", t: "人力行政", s: "考勤、薪酬", alt: "人力行政办公室，同事给新入职保洁员发工牌，旁边屏幕上是排班表（场景示意）" },
  { id: "it", t: "信息化部", s: "系统、数据", alt: "集团信息化部，两位同事看屏幕上的数据关系图和看板（场景示意）" },
];
const DEPT_IMG: Record<string, string> = { customer: "pc-customer", engineering: "pc-engineering", security: "pc-security", environment: "pc-environment", quality: "pc-quality", finance: "pc-finance", hr: "pc-hr", it: "pc-it" };

const L = ({ href, children }: { href: string; children: string }) => <Link href={href}>{children}</Link>;
const ROWS = [
  ["客服部", "一句话报修，自动建单，超时升级", <><L href={`${C}/owner`}>业主与租户小程序</L> · <L href="/solutions/customer">报事报修与投诉</L></>],
  ["工程部", "按甲方标准巡检，读数自动识别", <><L href={`${C}/equipment`}>设施设备管理</L> · <L href={`${C}/building`}>楼宇自控与设备能耗</L> · <L href="/solutions/inspection">设备巡检</L></>],
  ["秩序维护部", "漏巡自动列出，消防巡查自动成记录", <><L href={`${C}/patrol`}>安保巡更</L> · <L href={`${C}/fire-patrol`}>消防巡查</L> · <L href={`${C}/access`}>门禁与访客</L> · <L href={`${C}/parking`}>停车场</L></>],
  ["环境部", "保洁做没做、做了多久都有数", <><L href={`${C}/cleaning`}>保洁管理系统</L> · <L href={`${C}/sensing`}>服务感知</L> · <L href="/solutions/assessment">质量评估智能体群</L></>],
  ["品质部", "照片自动评分，问题划到责任方", <><L href={`${C}/quality`}>品质巡查与飞行检查</L> · <L href="/solutions/quality">服务品质管理</L></>],
  ["财务与经营部", "业务发生自动出账，按合同核量", <><L href={`${C}/billing`}>物业收费</L> · <L href={`${C}/contracts`}>合同与供应商结算</L> · <L href="/solutions/procurement">采购</L></>],
  ["人力行政", "无感考勤，自动算薪", <><L href={`${C}/workforce`}>工时与考勤排班</L> · <L href="/solutions/payroll">人员薪酬</L></>],
  ["信息化部", "现有系统原样接入，口径统一", <><L href="/solutions/data-governance">数据治理</L> · <L href="/solutions/ask-data">智能问数</L> · <L href={`${C}/reports`}>报表大屏</L></>],
];

const FAQ = [
  { q: "AI 物业管理系统和智慧物业管理系统有什么区别？", a: "智慧物业管理系统一般指收费、工单、门禁、停车等信息化系统，把业务记录下来。AI 物业管理系统在这些记录之上，让智能体接手核验、派单、出账、出报告这类重复工作，人只处理需要判断的事。启盟的做法是把现有系统接进 FMClaw™，同一份数据既给系统用，也给智能体用。" },
  { q: "物业公司上 AI，从哪个部门开始？", a: "从现在最靠人盯、结果又能用记录核对的那个部门开始。常见起点是工程部的设备巡检、环境部的保洁核验或客服部的报事报修。一个部门跑通后，其他部门直接用同一份数据，不用重新接。" },
  { q: "已经在用别家的收费、工单系统，要换掉吗？", a: "不用。现有系统和设备原样接进 FMClaw™，结果可以写回原系统；缺的功能再按模块补。数据授权、接口与安全条件具备后，原则上 72 小时内完成必要数据接入与可用性验证。" },
  { q: "各部门的数据怎么连起来？", a: "靠 FMClaw™ 行业数据本体。它把项目里的人、空间、设备、服务标准和规则统一成一套业务事实，报修、巡检、考勤、收费都挂在同一个空间和设备上。项目大脑由行业数据本体和行业模型组成，各部门的智能体都从这里取数，所以一个部门的记录，另一个部门直接能用。" },
  { q: "物业公司用 AI 能降多少成本？", a: "看项目起点。公开案例中，华南一个 6 万㎡ 商业综合体 114 个执行环节中约 76% 实现自动化，项目扭亏为盈；一个 30 万㎡ 科技园由 23 人搭配 16 台机器人运营。不同项目起点不同，实际幅度会有差异。" },
  { q: "业主方要按记录考核，对物业公司有什么用？", a: "记录是双方共用的一份。物业公司做到的服务有据可查，问题能在业主发现之前整改，月度考核和结算少了来回对表。服务记录和月报可以按项目开放给业主方指定的人，开放范围按合同约定。" },
  { q: "多个项目、多个部门的权限怎么分？", a: "按岗位和项目授权。集团、区域、项目三级各看各的范围，部门之间按需共享；智能体的每次操作和人工接管都有记录，可以在控制台查到。" },
];

const LD = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "启盟科技", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "智能体解决方案", item: `${SITE_URL}/solutions` },
    { "@type": "ListItem", position: 3, name: "物业公司 · 设施服务商", item: `${SITE_URL}${PATH}` },
  ],
};

export default function Page() {
  return (
    <SolPage>
      <JsonLd data={LD} />
      <SolHero
        crumb="物业公司 · 设施服务商"
        title={["物业公司 ·", "设施服务商"]}
        lead={<>8 个部门的日常工作，接在同一个 FMClaw™ 行业数据本体上。<b>每个部门先用一个系统，数据自动连起来。</b></>}
        cta={{ href: "/workshop/demo-day", label: "预约 Demo Day" }}
        secondary={{ href: "#depts", label: "按部门看" }}
        proof={["8 个部门", "现有系统原样接入", "从一个部门开始"]}
        image={{ src: "/solutions/property-companies-hero.webp", alt: "早班会上，项目经理拿着平板，和保洁、工程、安保、客服人员一起布置当天工作（场景示意）" }}
      />

      <SolSection id="ontology" title="各部门用的是同一份数据"
        sub={<>报修、巡检、考勤、收费不再各记一本账。一个部门的记录，另一个部门直接能用。定义见 <Link href="/products/fmclaw/ontology">项目大脑</Link>。</>}>
        <HubDiagram
          label="物业公司 8 个部门接入同一个 FMClaw 行业数据本体"
          left={{ title: "部门", items: DEPTS.slice(0, 4).map((d) => ({ t: d.t, s: d.s, href: `#${d.id}` })) }}
          right={{ title: "部门", items: DEPTS.slice(4).map((d) => ({ t: d.t, s: d.s, href: `#${d.id}` })) }}
          hub={{ k: "FMCLAW™", t: "行业数据本体", s: "人、空间、设备、服务标准与规则，统一成一套业务事实", tags: ["工单", "巡检", "考勤", "收费", "合同"] }}
          caption="示意：部门名可点击，跳到下方对应的一行。"
        />
      </SolSection>

      <SolSection id="depts" title="每个部门接手的事" tone="mist"
        sub="每个部门先用一个系统。能力说明都在对应的系统页。">
        <SolDepts items={DEPTS.map((d, i) => ({
          id: d.id, t: d.t, s: d.s, does: ROWS[i][1] as string,
          img: `/solutions/${DEPT_IMG[d.id]}.webp`, alt: d.alt, links: ROWS[i][2],
        }))} />
      </SolSection>

      <SolSection id="agents" title="四个智能体群，从服务设计到结算"
        sub="部门按人分，智能体群按管理过程分。同一个智能体群服务多个部门，四个群共有 50 多个岗位智能体。">
        <SolGroupCards />
        <SolMore>四个群怎么接力，见 <Link href="/agents">物业管理智能体矩阵</Link>。</SolMore>
      </SolSection>

      <SolSection title="真实界面" tone="mist"
        sub="FMClaw™ 首页。中间是项目的行业数据本体图谱，两侧是各智能体入口，底部是各类感知数据。">
        <SolFigure ui src="/solutions/fmclaw-home-real.webp" w={1024} h={635}
          alt="FMClaw 智能物业空间首页真实界面：中间是行业数据本体的关系图谱与实体、关系数量，左侧是服务报价与运营管理智能体入口，右侧是质量评估与汇报结算入口，下方是服务感知、设施设备、数据源、视觉感知、环境感知与机器人数据卡片"
          caption="真实界面 · FMClaw™ 首页：行业数据本体图谱与智能体入口（客户与项目名称已遮盖）" />
      </SolSection>

      <SolSection title="在用的项目">
        <SolCases items={[
          { scene: "头部互联网大厂总部 · 工程部", result: <>设备巡检逐次核验，运行班组达标率 <b>35% → 98%</b></>, href: "/cases/fmclaw-equipment-inspection" },
          { scene: "上海一家三级综合国际医院 · 客服与工程", result: <>六周内工单及时接单率 <b>24% → 95%</b></>, href: "/cases/intl-hospital-medical-grade-fm" },
          { scene: "一家百强物业集团 · 信息化部", result: <><b>500 多个项目</b>的运营报告每天自动送达</>, href: "/cases/property-group-auto-operation-report" },
        ]} />
        <SolMore>业主方考核和结算时用的也是这份服务记录，物业公司可以拿它证明履约，见 <Link href="/solutions/owners#together">楼宇业主 · 园区运营方</Link> · <Link href="/solutions/property-service-oversight">物业服务监督与考核</Link>。</SolMore>
      </SolSection>

      <SeoFaq heading="物业公司用 AI，常被问到的问题" serviceName="物业公司 AI 解决方案"
        serviceDesc="面向物业公司与设施服务商：客服、工程、秩序维护、环境、品质、财务、人力、信息化 8 个部门接在同一个 FMClaw 行业数据本体上，现有系统原样接入。"
        items={FAQ} />

      <SolEnd
        title={["先选一个部门，", "用一场 Demo Day 看它跑不跑得通"]}
        sub="带上这个部门最常见的一件事和一份真实数据。"
        cta={{ href: "/workshop/demo-day", label: "预约 Demo Day" }}
        alt={<>想按系统挑，见 <Link href={C}>全部系统</Link> · 一把手推动的转型，见 <Link href="/solutions/cost">降本增效</Link> · <Link href="/solutions/quality">服务品质</Link> · <Link href="/solutions/subcontract">供应商与分包</Link> · 延伸阅读：<Link href="/insights/ai-products-for-property-management-efficiency">提升管理效率的 AI 产品</Link> · <Link href="/scenarios/dispatch">智能派单场景</Link></>}
      />
    </SolPage>
  );
}
