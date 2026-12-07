import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/pageMetadata";
import JsonLd from "@/components/JsonLd";
import SeoFaq from "@/components/SeoFaq";
import { SolPage, SolHero, SolSection, SolTable, SolCompare, SolFigure, SolCases, SolMore, SolEnd } from "../_tpl/Sol";
import { HubDiagram } from "../_tpl/Diagrams";

// 楼宇业主 · 园区运营方身份页（2026-12-07）。大纲：docs/SOLUTIONS-OUTLINE-AND-IMAGE-RULES.md §二。
// 「业主」统称：企业自用、园区、写字楼、公共场馆、住宅业主均在内；不单独写业主组织名称（管理者 2026-12-07）。
// 卖的是软件与 AI；只想外包物业服务的，底部小字指向 AI 物业服务。
const SITE_URL = process.env.SITE_URL || "https://www.aipm.cn";
const PATH = "/solutions/owners";
const C = "/products/fmclaw/connectors";

export const metadata: Metadata = pageMetadata(PATH, {
  title: "楼宇业主与园区 AI 解决方案 · 楼宇系统接入、物业监督、能耗与车场 | 启盟科技",
  description:
    "楼宇业主和园区运营方的 AI 方案：楼宇自控、消防、门禁、停车、能耗等已建系统只读接入 FMClaw™，外包物业的服务有记录可考核，信息化、物业管理、经营、采购四个部门各看各的数据。",
});

const SYSTEMS = [
  { t: "楼宇自控", s: "暖通、给排水、照明" },
  { t: "变配电与能耗", s: "电表、水表" },
  { t: "消防报警", s: "水压、电气火灾" },
  { t: "安防与视频", s: "告警图片" },
  { t: "门禁与访客", s: "通行记录" },
  { t: "停车场", s: "进出与收费" },
];

const DEPTS = [
  { id: "it", t: "信息化部", s: "信息中心" },
  { id: "fm", t: "物业 / 设施管理部", s: "行政后勤" },
  { id: "asset", t: "经营与资产管理部", s: "经营数据" },
  { id: "purchase", t: "采购与供应链部", s: "合同履约" },
];

const L = ({ href, children }: { href: string; children: string }) => <Link href={href}>{children}</Link>;
const ROWS = [
  ["信息化部", "已建系统只读接入，不换设备", <><L href="/solutions/smart-building">智慧楼宇 AI 改造</L> · <L href={`${C}/building`}>楼宇自控与设备能耗</L> · <L href="/solutions/data-governance">数据治理</L></>],
  ["物业 / 设施管理部", "外包物业做没做，按记录考核", <><L href="/solutions/property-service-oversight">物业服务监督与考核</L> · <L href={`${C}/sensing`}>服务感知</L> · <L href="/solutions/inspection">设备巡检</L></>],
  ["经营与资产管理部", "能耗、车场收入每天有数", <><L href={`${C}/parking`}>停车场</L> · <L href={`${C}/building`}>设备能耗</L> · <L href="/solutions/ask-data">智能问数</L></>],
  ["采购与供应链部", "按合同核量，履约有记录", <><L href={`${C}/contracts`}>合同与供应商结算</L> · <L href="/solutions/vendor">供应商管理与对账</L></>],
];
const ALIAS = ["信息中心、网络中心、智慧园区部", "后勤管理处、行政部、机关服务中心", "资产运营部、招商运营部", "招标采购中心、采购部"];

const FAQ = [
  { q: "已经建好的智慧楼宇，能直接加 AI 吗？", a: "能，而且不用换系统。楼宇自控、消防、安防、门禁、停车、变配电等已建子系统只读接入 FMClaw™，原来靠人工巡检的部位加装传感器补盲，数据本体和项目大脑统一治理数据，智能体自动派单、复核、关单。一座省级公共文化场馆接入 12 个已建系统，9 周完成上线。" },
  { q: "楼宇自控、能耗系统是不同厂家的，能接到一起吗？", a: "能。边缘服务器上的连接器按接口逐个读取各子系统数据，不改原系统配置。上面提到的省级公共文化场馆，12 个已建系统来自 9 家以上厂商。" },
  { q: "业主方怎么监督外包物业公司？", a: "把监督从抽查改成看记录。服务点位有传感器，保洁、巡检、巡更做没做、谁做的、做了多久都有记录；照片由 AI 按同一标准评分并划分责任；日报、月报自动送到业主方。方法和评分表的写法，见物业服务监督与考核页。" },
  { q: "数据存在哪里，会不会外传？", a: "支持本地化部署，数据留在业主方指定的环境里。按岗位和项目授权，物业公司、业主各部门各看各的范围；每次访问和操作都有记录。" },
  { q: "信息化部门要投入多少人力配合？", a: "主要是开放接口、配合数据授权和安全评审。数据授权、接口与安全条件具备后，原则上 72 小时内完成必要数据接入与可用性验证；接入和调试由启盟的工程师完成。" },
  { q: "不想买软件，只想把物业服务外包，可以吗？", a: "可以。启盟另有 AI 物业服务，保洁、设施设备、安保、客服按工种外包，也可以整体委托管理。详见 AI 物业服务页。" },
];

const LD = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "启盟科技", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "智能体解决方案", item: `${SITE_URL}/solutions` },
    { "@type": "ListItem", position: 3, name: "楼宇业主 · 园区运营方", item: `${SITE_URL}${PATH}` },
  ],
};

export default function Page() {
  return (
    <SolPage>
      <JsonLd data={LD} />
      <SolHero
        crumb="楼宇业主 · 园区运营方"
        title={["楼宇业主 ·", "园区运营方"]}
        lead={<>楼里已建的系统接进 FMClaw™ 行业数据本体，外包物业的服务也有了记录。<b>信息化、物业管理、经营、采购四个部门各取所需。</b></>}
        cta={{ href: "/contact?intent=demo&from=owners", label: "预约方案沟通" }}
        secondary={{ href: "#depts", label: "按部门看" }}
        proof={["已建系统只读接入", "不换设备", "支持本地化部署"]}
        image={{ src: "/solutions/owners-hero.webp", alt: "写字楼中控机房外，两位业主方管理人员一起看平板上的楼宇数据（场景示意）" }}
      />

      <SolSection id="systems" title="已建系统接进来，不换设备"
        sub={<>原厂商、原系统继续运行。数据接进行业数据本体后，按部门分别使用。结构见 <Link href="/solutions/smart-building">智慧楼宇 AI 改造</Link>。</>}>
        <HubDiagram
          flow="through"
          label="楼宇已建系统接入 FMClaw 行业数据本体，再分给业主方四个部门使用"
          left={{ title: "已建系统 · 只读接入", items: SYSTEMS }}
          right={{ title: "业主方部门", items: DEPTS.map((d) => ({ t: d.t, s: d.s, href: `#${d.id}` })) }}
          hub={{ k: "FMCLAW™", t: "行业数据本体", s: "设备、空间、服务与合同统一成一套业务事实", tags: ["告警", "能耗", "通行", "服务记录"] }}
          caption="示意：左侧为常见已建系统，按项目实际接入；没有数据的部位加装传感器补盲。"
        />
      </SolSection>

      <SolSection id="depts" title="每个部门看到的东西" tone="mist"
        sub="不同单位叫法不同，表下注明了常见别名。">
        <SolTable
          head={["部门", "关心的事", "相关系统与方案"]}
          rows={ROWS.map((r, i) => [<span id={DEPTS[i].id} key="k">{r[0]}</span>, r[1], r[2]])}
          caption={`常见别名：${DEPTS.map((d, i) => `${d.t}（${ALIAS[i]}）`).join("；")}。`}
        />
      </SolSection>

      <SolSection id="two-uses" title="同一份门禁、停车数据，两种用法"
        sub="业主和物业公司看的是同一份记录，关心的重点不同。">
        <SolCompare labels={["物业公司看", "业主看"]} rows={[
          { k: "停车", before: "每天的停车日报，违规抬杆自动列出", after: "车场收入每天有数，异常放行有记录" },
          { k: "门禁与访客", before: "门禁点故障自动派单，访客一句话邀请", after: "通行记录可查，设备完好情况可查" },
          { k: "楼宇设备", before: "异常直接变工单，派到工程人员", after: "能耗同比环比，告警有没有处理完" },
        ]} />
        <SolMore>系统细节见 <Link href={`${C}/parking`}>停车场管理系统</Link> · <Link href={`${C}/access`}>门禁与访客管理</Link> · <Link href={`${C}/building`}>楼宇自控与设备能耗</Link>。</SolMore>
      </SolSection>

      <SolSection title="补上没有数据的部位" tone="mist" split
        img={{ src: "/cases/cultural-venue-sensor.jpg", alt: "设备机房里，工程师在消防水压表旁检查新加装的传感器" }}
        sub="消防水压、电气火灾、机房温湿度、水浸这类原来靠人工巡检的部位，加装传感器直接上报。">
        <SolFigure ui src="/images/agents/op-sensor.webp" w={2000} h={990}
          alt="点位日报真实界面：某栋 2 层走火通道的服务时长、到访人数、停留服务记录与每次进出时间"
          caption="真实界面 · 点位日报：外包服务在每个点位停留多久（数据已脱敏）" />
      </SolSection>

      <SolSection title="在用的项目">
        <SolCases items={[
          { scene: "省级公共文化场馆 · 信息化部", result: <><b>12 个已建系统</b>接入一个平台，<b>9 周</b>完成上线</>, href: "/cases/provincial-cultural-venue-smart-building" },
          { scene: "全球化共享办公企业 · 设施管理部", result: <><b>近 90 个社区</b>用同一套服务标准考核</>, href: "/cases/coworking-supplier-reconciliation" },
          { scene: "上海某新能源汽车超级工厂 · 行政后勤", result: <><b>4 家</b>保洁供应商按同一把尺子衡量</>, href: "/cases/gigafactory-4-vendor-cleaning" },
        ]} />
        <SolMore>只想把物业服务交出去？看 <Link href="/ai-service">AI 物业服务</Link>。</SolMore>
      </SolSection>

      <SeoFaq heading="楼宇业主用 AI，常被问到的问题" serviceName="楼宇业主与园区 AI 解决方案"
        serviceDesc="面向楼宇业主与园区运营方：已建楼宇系统只读接入 FMClaw 行业数据本体，外包物业服务按记录考核，信息化、物业管理、经营、采购四个部门各取所需。"
        items={FAQ} />

      <SolEnd
        title={["先接一个系统，", "看数据能不能用起来"]}
        sub="带上楼里的系统清单和最想解决的一件事。"
        cta={{ href: "/contact?intent=demo&from=owners", label: "预约方案沟通" }}
        alt={<>怎么考核外包物业，见 <Link href="/solutions/property-service-oversight">物业服务监督与考核</Link> · 物业公司的用法，见 <Link href="/solutions/property-companies">物业公司 · 设施服务商</Link></>}
      />
    </SolPage>
  );
}
