import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/pageMetadata";
import JsonLd from "@/components/JsonLd";
import SeoFaq from "@/components/SeoFaq";
import { SolPage, SolHero, SolSection, SolCompare, SolCols, SolShots, SolCases, SolMore, SolEnd } from "../_tpl/Sol";
import { EvidenceChain } from "../_tpl/Diagrams";

// 物业服务监督与考核（2026-12-07，SEO/GEO 主攻页）。大纲：docs/SOLUTIONS-OUTLINE-AND-IMAGE-RULES.md §三。
// 目标问法：物业服务考核标准、考核评分表、甲方怎么考核物业、业主方怎么监督物业。
// 口径：卖软件（考核工具），不卖物业服务；不写任何业主组织名称，统称「业主」；立场中性，不站在对立面写物业公司。
const SITE_URL = process.env.SITE_URL || "https://www.aipm.cn";
const PATH = "/solutions/property-service-oversight";
const C = "/products/fmclaw/connectors";

export const metadata: Metadata = pageMetadata(PATH, {
  title: "物业服务考核与监督 · 考核标准、评分表与过程记录 | 启盟科技",
  description:
    "物业服务考核怎么做：按空间和档次定考核标准，服务点位自动记录谁做的、做了多久，照片由 AI 按同一标准评分，考核结果直接用于结算。业主和物业公司看同一份记录。适用于企业行政后勤、园区与写字楼业主。",
});

const FAQ = [
  { q: "物业服务考核标准怎么定？", a: "按空间和档次定。先列出项目里的服务点位（大堂、卫生间、机房、消防点位等），再按档次给每类点位定服务内容和频次。最后定验收口径：做没做、做了多久、做得好不好。FMClaw™ 内置几十套服务标准，按空间类型和档次自动匹配，可以在此基础上改。" },
  { q: "物业服务考核评分表包含哪些内容？", a: "常见四类：一是服务完成情况（频次、到位率、停留时长）；二是服务质量（现场照片评分、问题数量与整改时效）；三是响应情况（报修接单与完成时效、投诉处理）；四是人员情况（到岗、工时）。每一项都写清数据来源，扣分才有依据。" },
  { q: "甲方怎么考核外包物业公司？", a: "把考核依据从抽查改成过程记录。服务点位的传感器和智能工牌记录每次服务是谁做的、做了多久；照片由 AI 按同一标准评分并划分责任；月度考核和结算直接用这些记录算，减少双方对扣分的分歧。物业公司也用这份记录说明自己做了什么。多家供应商可以用同一把尺子比较。" },
  { q: "业主方怎么监督物业服务？", a: "看三样东西：服务有没有按标准频次发生、问题有没有在时限内整改、报修投诉有没有办完。FMClaw™ 把这三样做成日报和月报，自动送到业主方指定的人；业主方也可以随时查某个点位的服务记录。" },
  { q: "考核数据会不会被改？", a: "服务记录来自点位传感器、智能工牌和现场照片，不靠人工填报；人工补录和修改都有记录，可以查到谁、在什么时间、改了什么。" },
  { q: "要换掉现在的物业公司才能用吗？", a: "不用。FMClaw™ 是考核工具，可以和现在的物业公司一起用，服务记录双方都能看到。很多物业公司也用同一套工具管理自己的项目和分包。" },
  { q: "物业公司愿意用这套考核吗？", a: "这份记录对物业公司同样有用：做到的服务有据可查，问题能在业主发现之前整改，月度考核和结算少了来回对表。很多物业公司本身也用 FMClaw™ 管理自己的项目和分包。" },
  { q: "住宅项目的业主能看到这些记录吗？", a: "可以。服务记录和月报可以按项目开放给业主方指定的人查看，开放范围由合同约定，数据按岗位和项目授权。" },
];

const LD = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "启盟科技", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "智能体解决方案", item: `${SITE_URL}/solutions` },
    { "@type": "ListItem", position: 3, name: "物业服务监督与考核", item: `${SITE_URL}${PATH}` },
  ],
};

export default function Page() {
  return (
    <SolPage>
      <JsonLd data={LD} />
      <SolHero
        crumbRoot={{ href: "/solutions/owners", label: "楼宇业主 · 园区运营方" }}
        crumb="物业服务监督与考核"
        title={["物业服务", "监督与考核"]}
        lead={<>常见做法是每月抽查几次、打一张评分表。<b>FMClaw™ 把每次服务记下来，业主按记录考核和结算，物业公司用同一份记录证明履约。</b></>}
        cta={{ href: "/contact?intent=demo&from=oversight", label: "预约方案沟通" }}
        secondary={{ href: "#steps", label: "看四个步骤" }}
        proof={["按空间和档次定标准", "每次服务有记录", "考核结果进结算"]}
        image={{ src: "/solutions/oversight-hero.webp", alt: "写字楼公区走廊，业主方行政人员和物业主管一起在平板上核对服务记录，远处保洁员推着清洁车（场景示意）" }}
      />

      <SolSection id="compare" title="抽查打分和按记录考核" tone="mist"
        sub="两种做法用的是同一张评分表，依据不同。">
        <SolCompare labels={["抽查打分", "按记录考核"]} rows={[
          { k: "考核依据", before: "每月抽查几次，看到什么算什么", after: "每次服务的点位记录" },
          { k: "扣分依据", before: "检查人的判断，双方常有分歧", after: "照片评分和停留时长，问题划到责任方" },
          { k: "月度报告", before: "人工汇总，月底才出", after: "日报、月报自动送达" },
          { k: "结算", before: "考核分和账单分开算", after: "考核结果直接用于结算" },
          { k: "多家供应商", before: "各报各的数，难以比较", after: "同一套标准，放在一起比" },
        ]} />
      </SolSection>

      <SolSection id="steps" title="从定标准到考核结算"
        sub="四步各留一份记录，最后一步由业主确认。">
        <EvidenceChain
          label="物业服务考核四步：定标准、记过程、评结果、考核与结算"
          nodes={[
            { t: "定标准", s: "按空间和档次匹配服务标准", rec: ["服务点位清单", "每个点位的频次", "验收口径"] },
            { t: "记过程", s: "谁、何时、做了多久", rec: ["点位到访记录", "停留时长", "漏做自动列出"] },
            { t: "评结果", s: "照片由 AI 按同一标准评分", rec: ["问题识别", "责任划分", "整改工单"] },
            { t: "考核与结算", s: "日报、月报自动送达", rec: ["考核得分与明细", "整改完成情况", "结算依据"], human: "业主确认考核与结算" },
          ]}
          caption={<>相关系统：<Link href={`${C}/space`}>空间与服务标准</Link> · <Link href={`${C}/sensing`}>服务感知</Link> · <Link href={`${C}/quality`}>品质巡查</Link> · <Link href={`${C}/reports`}>报表</Link></>}
        />
      </SolSection>

      <SolSection id="both" title="业主和物业公司，看同一份记录" tone="mist">
        <SolCols items={[
          { title: "业主", img: { src: "/solutions/oversight-owner.webp", alt: "业主方设施负责人坐在洽谈区，端着茶看平板上的月度服务报告（场景示意）" }, body: "定标准、看结果、做考核和结算。不用天天到现场，月度结果有据可查。", href: "/solutions/owners#together", linkText: "楼宇业主怎么用" },
          { title: "物业公司", img: { src: "/solutions/oversight-pm.webp", alt: "物业项目经理和保洁班长在走廊里看手机上的服务时间线，墙上装着点位传感器（场景示意）" }, body: "做到的服务有记录，用来证明履约。问题早发现早整改，考核少争议。", href: "/solutions/property-companies", linkText: "物业公司怎么用" },
        ]} />
      </SolSection>

      <SolSection id="evidence" title="双方看到的依据"
        sub="左边是一次 AI 评分，右边是一个点位一天的服务记录。">
        <SolShots items={[
          { src: "/images/qa-system.png", w: 1345, h: 1640, alt: "AI 评分真实界面：茶水间通道保洁质量报告，包括环境档次与空间类型判断、问题识别与责任归属、基础扣分与加重扣分", caption: "真实界面 · AI 评分：先判断档次和空间，再识别问题、划分责任（数据已脱敏）" },
          { src: "/images/agents/op-sensor.webp", w: 2000, h: 990, alt: "点位日报真实界面：某栋 2 层走火通道的服务时长、到访人数、停留服务记录与每次进出时间", caption: "真实界面 · 点位日报：每次进出时间和停留时长（数据已脱敏）" },
        ]} />
      </SolSection>

      <SolSection title="在用的项目" tone="mist">
        <SolCases items={[
          { scene: "全球化共享办公企业", result: <><b>近 90 个社区</b>、10 多家供应商用同一套标准考核</>, href: "/cases/coworking-supplier-reconciliation" },
          { scene: "上海某新能源汽车超级工厂", result: <><b>4 家</b>保洁供应商交付同尺衡量</>, href: "/cases/gigafactory-4-vendor-cleaning" },
          { scene: "通信设备龙头 · 13 城 21 园区", result: <>2000 多个卫生间，达标率稳定 <b>95% 以上</b></>, href: "/cases/restroom-quality" },
          { scene: "上海一家三级综合国际医院", result: <><b>414 项</b>服务标准数字化建模</>, href: "/cases/intl-hospital-medical-grade-fm" },
        ]} />
        <SolMore>物业公司管理自己的分包，见 <Link href="/solutions/subcontract">供应商与分包管理</Link>。</SolMore>
      </SolSection>

      <SeoFaq heading="物业服务考核，常被问到的问题" serviceName="物业服务监督与考核"
        serviceDesc="按空间和档次定物业服务考核标准，服务点位自动记录过程，照片由 AI 评分，考核结果用于结算；业主和物业公司看同一份记录，物业公司用它证明履约。"
        items={FAQ} />

      <SolEnd
        title={["带上现在的评分表，", "看哪些项能换成记录"]}
        sub="从一个项目、一类服务开始。"
        cta={{ href: "/contact?intent=demo&from=oversight", label: "预约方案沟通" }}
        alt={<>楼宇业主的完整用法，见 <Link href="/solutions/owners">楼宇业主 · 园区运营方</Link> · 只想把服务外包，见 <Link href="/ai-service">AI 物业服务</Link></>}
      />
    </SolPage>
  );
}
