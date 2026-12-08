import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/pageMetadata";
import JsonLd from "@/components/JsonLd";
import SeoFaq from "@/components/SeoFaq";
import { SolPage, SolHero, SolSection, SolGroupCards, SolMore, SolEnd, Arrow } from "./_tpl/Sol";
import "./solutions-index.css";

// 智能体解决方案总览（2026-12-07 重排）。与顶部菜单同构：企业转型 / 物业公司 · 设施服务商 / 楼宇业主 · 园区运营方。
// 架构：docs/SOLUTIONS-ARCHITECTURE-PLAN.md §四；大纲：docs/SOLUTIONS-OUTLINE-AND-IMAGE-RULES.md §四-1。不新增图片。
const SITE_URL = process.env.SITE_URL || "https://www.aipm.cn";

export const metadata: Metadata = pageMetadata("/solutions", {
  title: "物业 AI 解决方案 · 企业转型、物业公司各部门、楼宇业主 | 启盟科技",
  description:
    "启盟科技 FMClaw™ 物业 AI 解决方案，按三种入口找：企业转型（降本增效、服务品质、流程自动化、供应商与分包）、物业公司 8 个部门、楼宇业主 4 个部门。所有方案共用一个行业数据本体。",
});

type Row = { href: string; title: string; body: string };

const TRANSFORM: Row[] = [
  { href: "/solutions/cost", title: "降本增效与人员成本", body: "编制、排班、考勤、算薪一条线，按真实数据配人。" },
  { href: "/solutions/quality", title: "服务品质管理", body: "定标准、管执行、评质量、做优化，质量全程有记录。" },
  { href: "/products/fmclaw/workflow-engine", title: "管理流程自动化", body: "跨部门流程交给工作流引擎，人只在关键节点确认。" },
  { href: "/solutions/subcontract", title: "供应商与分包管理", body: "按合同核量，对账和结算用同一份服务记录。" },
];

const PC: Row[] = [
  { href: "/solutions/property-companies#customer", title: "客服部", body: "一句话报修，自动建单，超时升级" },
  { href: "/solutions/property-companies#engineering", title: "工程部", body: "巡检逐次核验，读数自动识别" },
  { href: "/solutions/property-companies#security", title: "秩序维护部", body: "漏巡自动列出，消防巡查自动成记录" },
  { href: "/solutions/property-companies#environment", title: "环境部", body: "保洁做没做、做了多久都有数" },
  { href: "/solutions/property-companies#quality", title: "品质部", body: "照片自动评分，问题划到责任方" },
  { href: "/solutions/property-companies#finance", title: "财务与经营部", body: "业务发生自动出账，按合同核量" },
  { href: "/solutions/property-companies#hr", title: "人力行政", body: "无感考勤，自动算薪" },
  { href: "/solutions/property-companies#it", title: "信息化部", body: "现有系统原样接入，口径统一" },
];

const OW: Row[] = [
  { href: "/solutions/owners#fm", title: "物业 / 设施管理部", body: "外包服务按记录考核和结算" },
  { href: "/solutions/owners#it", title: "信息化部", body: "已建楼宇系统只读接入，不换设备" },
  { href: "/solutions/owners#asset", title: "经营与资产管理部", body: "能耗、车场收入每天有数" },
  { href: "/solutions/owners#purchase", title: "采购与供应链部", body: "按合同核量，履约有记录" },
];

const ALL = [...TRANSFORM, { href: "/solutions/property-companies", title: "物业公司 · 设施服务商", body: "8 个部门接在同一个行业数据本体上" }, { href: "/solutions/owners", title: "楼宇业主 · 园区运营方", body: "业主定标准、做考核，物业公司用同一份记录证明履约" }, { href: "/solutions/property-service-oversight", title: "物业服务监督与考核", body: "按空间和档次定标准，扣分有依据" }];

const LD = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "启盟科技物业 AI 解决方案",
  numberOfItems: ALL.length,
  itemListElement: ALL.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.title, description: s.body, url: `${SITE_URL}${s.href.split("#")[0]}` })),
};

function List({ rows }: { rows: Row[] }) {
  return (
    <ul className="sx-list">
      {rows.map((s) => (
        <li key={s.href}>
          <Link className="sx-row" href={s.href}>
            <span className="sx-row__t">{s.title}</span>
            <span className="sx-row__b">{s.body}</span>
            <span className="sx-row__a" aria-hidden="true"><Arrow s={14} /></span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function SolutionsIndex() {
  return (
    <SolPage>
      <JsonLd data={LD} />
      <SolHero
        crumb="全部解决方案"
        title={["智能体解决方案"]}
        lead={<>按企业转型、物业公司、楼宇业主三种入口找。<b>所有方案共用一个 FMClaw™ 行业数据本体</b>，上第二个不用重新接数据。</>}
        cta={{ href: "/workshop/demo-day", label: "预约 Demo Day" }}
        secondary={{ href: "#transform", label: "从企业转型开始看" }}
        proof={["企业转型 4 项", "物业公司 8 个部门", "楼宇业主 4 个部门"]}
        image={{ src: "/solutions/solutions-hero.jpg", alt: "清晨的写字楼大堂，物业项目负责人走过，保洁与安保人员在岗（场景示意）" }}
      />

      <nav className="sx-jump" aria-label="方案入口">
        <div className="wrap">
          <a href="#transform">企业转型<i>4</i></a>
          <a href="#property-companies">物业公司 · 设施服务商<i>8</i></a>
          <a href="#owners">楼宇业主 · 园区运营方<i>4</i></a>
          <a href="#agents">四个智能体群<i>4</i></a>
        </div>
      </nav>

      <SolSection id="transform" title="企业转型" split img={{ src: "/solutions/sx-transform.webp", alt: "集团董事长和两位高管在玻璃走廊里边走边谈，走向会议室（场景示意）" }}
        sub="跨部门的事，需要一把手推动。先用一场 Demo Day 带一条流程来验证。">
        <List rows={TRANSFORM} />
        <SolMore><Link href="/workshop/demo-day">先用一场 Demo Day 验证</Link></SolMore>
      </SolSection>

      <SolSection id="property-companies" title="物业公司 · 设施服务商" tone="mist" split img={{ src: "/scene/op-brief.webp", alt: "项目经理在早班会上给保洁、安保和工程人员布置工作" }}
        sub="8 个部门接在同一个行业数据本体上，每个部门先用一个系统。">
        <List rows={PC} />
        <SolMore><Link href="/solutions/property-companies">看物业公司怎么用</Link></SolMore>
      </SolSection>

      <SolSection id="owners" title="楼宇业主 · 园区运营方" split img={{ src: "/solutions/sx-owners.webp", alt: "园区运营负责人站在露台栏杆边拿着平板，俯瞰园区的办公楼、道路和停车场（场景示意）" }}
        sub="业主定标准、看结果、做考核和结算，物业公司用同一份记录证明履约。">
        <List rows={OW} />
        <SolMore><Link href="/solutions/owners">看楼宇业主怎么用</Link> · 考核外包物业，见 <Link href="/solutions/property-service-oversight">物业服务监督与考核</Link> · 只想把服务外包，见 <Link href="/ai-service">AI 物业服务</Link></SolMore>
      </SolSection>

      <SolSection id="agents" title="背后是四个智能体群" tone="mist"
        sub="部门按人分，智能体群按管理过程分。四个智能体群共有 50 多个岗位智能体。">
        <SolGroupCards />
        <SolMore><Link href="/agents">物业管理智能体矩阵</Link> · <Link href="/products/fmclaw/connectors">全部系统（工具箱）</Link> · <Link href="/cases">客户案例</Link></SolMore>
      </SolSection>

      <SeoFaq
        heading="关于物业 AI 解决方案，常被问到的问题"
        items={[
          { q: "物业 AI 解决方案有哪些？", a: "启盟按三种入口组织：企业转型类（降本增效与人员成本、服务品质管理、管理流程自动化、供应商与分包管理），物业公司按部门（客服、工程、秩序维护、环境、品质、财务与经营、人力行政、信息化），楼宇业主按部门（信息化、物业与设施管理、经营与资产管理、采购与供应链）。另有设备巡检、报事报修、智能问数、数据治理、智慧楼宇 AI 改造等专项方案。所有方案共用一个 FMClaw™ 行业数据本体。" },
          { q: "物业公司和楼宇业主用的有什么不同？", a: "物业公司用来把自己的服务做好、管好：派单、巡检、核验、出账、算薪。业主用来定标准、看结果、做考核和结算，物业公司用同一份记录证明履约；已建楼宇系统也一并接进来。门禁、停车、楼宇自控这类数据两边都用，物业公司看日报和异常，业主看收益、能耗和服务完成情况。" },
          { q: "物业 AI 解决方案应该从哪个开始？", a: "从流程重复、结果可核、现在正靠人盯着的那一件事开始。物业公司常从设备巡检、保洁核验或报事报修开始；业主常从外包服务考核或已建楼宇系统接入开始。先跑通一件，再沿着同一份数据扩展。" },
          { q: "需要替换现有的物业系统吗？", a: "不需要。FMClaw™ 通过连接器接入已有的 ERP、收费、工单、门禁、停车与钉钉、飞书、企业微信，在其上运行；结果可以写回原系统。" },
          { q: "AI 能直接提升物业费收缴率吗？", a: "我们不认为有方案能直接把收缴率提上去。收缴率是结果：服务做得更好、住户看得见服务真实发生、报修投诉有人接住并办完，缴费意愿才会上来。详见《物业费收缴率低，有什么 AI 解决方案？》。" },
        ]}
      />

      <SolEnd
        title={["带上你最想先解决的那件事，", "我们一起把它跑通"]}
        sub="从一个部门、一条流程开始。"
        cta={{ href: "/workshop/demo-day", label: "预约 Demo Day" }}
        alt={<>物业 AI 的六类应用各接手哪一段，见 <Link href="/insights/ai-applications-and-solutions-in-property-management">应用与解决方案全览</Link> · 收缴率为什么不能靠催，见 <Link href="/insights/ai-solution-for-low-property-fee-collection">收缴率 AI 解决方案</Link></>}
      />
    </SolPage>
  );
}
