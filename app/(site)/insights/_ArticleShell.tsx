import Link from "next/link";
import "./article.css";
import JsonLd from "@/components/JsonLd";
import { FMCLAW_URL } from "@/lib/nav";
import { getArticle, getRecommended, articlesOf, topicAnchor, TOPIC_PILLAR } from "./articles";

const SITE_URL = process.env.SITE_URL || "https://www.aipm.cn";

const Arrow = ({ s = 16 }: { s?: number }) => (
  <svg className="ar" width={s} height={s} viewBox="0 0 16 16" aria-hidden="true">
    <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* 转载配图：单图 */
export function Figure({
  src,
  alt,
  caption,
  portrait,
  width,
  height,
}: {
  src: string;
  alt: string;
  caption?: string;
  portrait?: boolean;
  width?: number;
  height?: number;
}) {
  return (
    <figure className={`fig${portrait ? " portrait" : ""}`}>
      <img src={src} alt={alt} width={width} height={height} loading="lazy" />
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}

/* 转载配图：多图一排（c2 / c3 / c4） */
export function FigRow({
  cols = 2,
  items,
}: {
  cols?: 2 | 3 | 4;
  items: { src: string; alt: string; caption?: string }[];
}) {
  return (
    <div className={`figrow c${cols}`}>
      {items.map((it) => (
        <figure className="fig" key={it.src}>
          <img src={it.src} alt={it.alt} loading="lazy" />
          {it.caption ? <figcaption>{it.caption}</figcaption> : null}
        </figure>
      ))}
    </div>
  );
}

// 文章 → AI 物业服务工种页回链（内链回路：研究文章把读者引向对应服务页）
const TRADE_LINKS: Record<string, { href: string; label: string }[]> = {
  "what-is-building-ai": [
    { href: "/solutions/smart-building", label: "智能体楼宇" },
    { href: "/cases/provincial-cultural-venue-smart-building", label: "省级公共文化场馆案例" },
  ],
  "smart-building-systems-list": [
    { href: "/solutions/smart-building", label: "智能体楼宇" },
    { href: "/products/fmclaw/connectors/building", label: "楼宇自控连接器" },
  ],
  "ibms-bms-bas-difference": [
    { href: "/solutions/smart-building", label: "智能体楼宇" },
    { href: "/products/fmclaw/ontology", label: "行业数据本体" },
  ],
  "smart-building-ai-retrofit-plan": [
    { href: "/solutions/smart-building", label: "智能体楼宇" },
    { href: "/partners/smart-building", label: "智能体楼宇伙伴" },
  ],
  // 2026-12-22 智能体楼宇第一批
  "how-to-choose-building-ai-vendor": [
    { href: "/solutions/smart-building", label: "智能体楼宇" },
    { href: "/cases/provincial-cultural-venue-smart-building", label: "省级公共文化场馆案例" },
  ],
  "building-alarm-auto-dispatch": [
    { href: "/solutions/smart-building", label: "智能体楼宇" },
    { href: "/products/fmclaw/connectors/building", label: "楼宇自控与设备能耗" },
  ],
  "smart-building-tender-ai-clauses": [
    { href: "/solutions/smart-building", label: "智能体楼宇" },
    { href: "/partners/smart-building", label: "智能体楼宇伙伴" },
  ],
  "ibms-multi-vendor-building-ai": [
    { href: "/solutions/smart-building", label: "智能体楼宇" },
    { href: "/products/fmclaw/ontology", label: "行业数据本体" },
  ],
  // 2026-12-31 知识中心主题总纲
  "property-onsite-management-ai": [
    { href: "/solutions/quality", label: "服务品质管理" },
    { href: "/solutions/inspection", label: "设备巡检" },
  ],
  "property-operations-data-guide": [
    { href: "/solutions/ask-data", label: "物业智能问数" },
    { href: "/solutions/data-governance", label: "数据治理" },
  ],
  // 2026-12-30 智能体楼宇第二批
  "smart-building-operations-ai": [
    { href: "/solutions/smart-building", label: "智能体楼宇" },
    { href: "/cases/provincial-cultural-venue-smart-building", label: "省级公共文化场馆案例" },
  ],
  "public-building-smart-operations": [
    { href: "/cases/intl-hospital-medical-grade-fm", label: "三级综合国际医院案例" },
    { href: "/cases/metro-3400-rooms-daily-inspection", label: "地铁巡检案例" },
  ],
  "how-to-do-property-ask-data": [
    { href: "/solutions/ask-data", label: "物业智能问数" },
    { href: "/solutions/data-governance", label: "数据治理" },
  ],
  "llm-for-building-operations": [
    { href: "/solutions/smart-building", label: "智能体楼宇" },
    { href: "/products/fmclaw/ontology", label: "行业数据本体" },
  ],
  "ai-applications-and-solutions-in-property-management": [
    { href: "/products/fmclaw", label: "FMClaw™ 平台" },
    { href: "/agents", label: "物业管理智能体矩阵" },
  ],
  "ai-products-for-property-management-efficiency": [
    { href: "/solutions/operations", label: "运营管理方案" },
    { href: "/products/fmclaw/workflow-engine", label: "工作流引擎" },
  ],
  "ai-solution-for-low-property-fee-collection": [
    { href: "/solutions/customer", label: "报事报修与投诉方案" },
    { href: "/ai-service/cleaning", label: "AI 清洁服务（服务可见）" },
    { href: "/ai-service/delegated-operation", label: "物业委托管理（亏损项目怎么办）" },
  ],
  "property-agent-vs-traditional-software": [
    { href: "/agents", label: "物业管理智能体矩阵" },
    { href: "/products/fmclaw", label: "FMClaw™ 平台" },
  ],
  "how-to-stop-equipment-inspection-going-through-motions": [
    { href: "/solutions/inspection", label: "设备巡检方案" },
    { href: "/products/iot", label: "IoT 物理世界感知" },
  ],
  "hotel-management-contract-model-beyond-hotels": [
    { href: "/ai-service/delegated-operation", label: "物业委托管理服务说明" },
    { href: "/partners/delegated-operation", label: "酒店开发人员：发展伙伴计划" },
    { href: "/company/aipm-validation", label: "爱物管自营验证（数据全文）" },
  ],
  "can-office-and-park-be-run-like-a-managed-hotel": [
    { href: "/ai-service/delegated-operation", label: "物业委托管理服务说明" },
    { href: "/company/aipm-validation", label: "爱物管自营验证（数据全文）" },
  ],
  "property-project-assessment-data": [
    { href: "/partners/delegated-operation", label: "发展伙伴完整政策" },
    { href: "/insights/hotel-property-referral-to-ai-operations", label: "项目推荐人参与指南" },
  ],
  "property-operations-handover-checklist": [
    { href: "/ai-service/delegated-operation", label: "物业委托管理服务说明" },
    { href: "/insights/property-software-outsourcing-or-delegated-operations", label: "业主如何选择委托范围" },
  ],
  "hotel-property-referral-to-ai-operations": [
    { href: "/partners/delegated-operation", label: "发展伙伴完整政策" },
    { href: "/insights/property-software-outsourcing-or-delegated-operations", label: "业主如何选择合作方式" },
  ],
  "property-software-outsourcing-or-delegated-operations": [
    { href: "/ai-service/delegated-operation", label: "了解物业委托管理" },
    { href: "/products/fmclaw", label: "了解 FMClaw™ 平台" },
  ],
  "ai-property-products-in-china": [
    { href: "/products/fmclaw", label: "AI 物业经理 FMClaw™" },
    { href: "/cases", label: "客户案例" },
  ],
  "ai-property-products-in-production": [
    { href: "/cases", label: "全部客户案例" },
    { href: "/products/fmclaw", label: "AI 物业经理 FMClaw™" },
  ],
  "ai-property-management-platforms": [
    { href: "/products/fmclaw", label: "AI 物业经理 FMClaw™" },
    { href: "/workshop/demo-day", label: "Demo Day" },
  ],
  "restroom-complaint-ai-solution": [
    { href: "/cases/restroom-quality", label: "2000+ 卫生间案例原文" },
    { href: "/solutions/quality", label: "品质管理方案" },
    { href: "/ai-service/cleaning", label: "AI 清洁服务" },
  ],
  "how-to-choose-ai-property-product": [
    { href: "/products/fmclaw", label: "FMClaw 物业智能体" },
    { href: "/cases", label: "客户案例" },
    { href: "/workshop/demo-day", label: "Demo Day" },
  ],
  "property-ai-cost-reduction": [
    { href: "/solutions/cost", label: "成本控制智能体方案" },
    { href: "/cases", label: "客户案例" },
    { href: "/workshop/demo-day", label: "Demo Day" },
  ],
  "what-is-physical-ai": [
    { href: "/products/iot", label: "物理感知与 IoT 数据接入平台" },
    { href: "/partners/embodied-ai-data", label: "具身智能与物理 AI 数据合作" },
    { href: "/cases", label: "客户案例" },
  ],
  "general-platform-vs-industry-agent": [
    { href: "/products/fmclaw/connectors#platforms", label: "工具箱 · 平台协同" },
    { href: "/workshop/demo-day", label: "Demo Day" },
  ],
  "how-to-run-ai-competition": [
    { href: "/workshop/competition", label: "AI 应用创新大赛" },
    { href: "/workshop/bootcamp", label: "FMClaw™ 加速营" },
  ],
  "demo-vs-system": [
    { href: "/workshop/demo-day", label: "Demo Day" },
    { href: "/workshop/fde", label: "FDE 服务" },
  ],
  "what-is-fde": [
    { href: "/workshop/fde", label: "FDE 服务" },
    { href: "/workshop/demo-day", label: "Demo Day" },
  ],
  "ai-transformation-bottom-up": [
    { href: "/workshop/competition", label: "AI 应用创新大赛" },
    { href: "/workshop/fde", label: "FDE 服务" },
  ],
  "property-management-second-half-ai-company": [{ href: "/ai-service", label: "AI 物业服务总览" }],
  "ai-property-staff-optimization": [{ href: "/ai-service", label: "AI 物业服务总览" }],
  "property-ai-savings-account": [
    { href: "/company/aipm-validation", label: "爱物管自营验证（数据全文）" },
    { href: "/solutions/cost", label: "成本控制智能体方案" },
  ],
  "who-pays-for-property-ai": [
    { href: "/partners/delegated-operation", label: "有项目资源？了解发展伙伴合作" },
    { href: "/ai-service/delegated-operation", label: "物业委托管理（像酒管公司管酒店一样）" },
    { href: "/company/aipm-validation", label: "爱物管自营验证（数据全文）" },
  ],
  "property-fee-collection-crisis-fourth-way": [
    { href: "/partners/delegated-operation", label: "委托管理项目推荐与报备" },
    { href: "/ai-service/delegated-operation", label: "物业委托管理（像酒管公司管酒店一样）" },
    { href: "/company/aipm-validation", label: "爱物管自营验证（数据全文）" },
  ],
  "how-to-choose-cleaning-robot-roi": [
    { href: "/ai-service/cleaning", label: "AI 清洁服务" },
    { href: "/workshop/demo-day", label: "Demo Day" },
  ],
  "digital-labor": [
    { href: "/ai-service", label: "AI 物业服务总览" },
    { href: "/workshop/bootcamp", label: "FMClaw™ 加速营" },
  ],
  "digital-labor-trends": [
    { href: "/ai-service", label: "AI 物业服务总览" },
    { href: "/workshop/bootcamp", label: "FMClaw™ 加速营" },
  ],
  "agentic-ai-property-management": [
    { href: "/workshop/demo-day", label: "Demo Day" },
    { href: "/workshop/bootcamp", label: "FMClaw™ 加速营" },
  ],
  "industry-llm": [
    { href: "/workshop/demo-day", label: "Demo Day" },
    { href: "/ai-service", label: "AI 物业服务总览" },
  ],
  "why-obc": [{ href: "/ai-service", label: "AI 物业服务总览" }],
  "about-obc": [{ href: "/ai-service", label: "AI 物业服务总览" }],
  "obc-practice": [{ href: "/ai-service/cleaning", label: "AI 清洁服务" }],
  "obc-impact": [{ href: "/ai-service", label: "AI 物业服务总览" }],
  "obc-in-china": [
    { href: "/ai-service", label: "AI 物业服务总览" },
    { href: "/workshop/fde", label: "FDE 服务" },
  ],
};

// 按读者意图选择下一步，不把项目业主与推荐人都引向加速营。
const OWNER_CTA = {
  title: "先确认你想交给谁来管",
  description: "带着项目现状与服务要求，先讨论责任范围，再判断适合哪种合作。",
  href: "/contact?type=delegated-owner&from=insights",
  label: "申请业主项目诊断",
};
const ARTICLE_CTA: Record<string, typeof OWNER_CTA> = {
  "what-is-building-ai": {
    title: "带一份楼里的系统清单来，看哪些能先交给智能体",
    description: "有哪些子系统、哪家厂商、哪些部位还靠人巡检，列出来就够。",
    href: "/solutions/smart-building",
    label: "看智能体楼宇",
  },
  // 2026-12-07 智慧楼宇专项：业主读者导向方案页，CTA 不放价格
  "smart-building-systems-list": {
    title: "带一份楼里的系统清单来，看哪些能先用起来",
    description: "有哪些子系统、哪家厂商、哪些部位还靠人巡检，列出来就够。",
    href: "/solutions/smart-building",
    label: "看智能体楼宇",
  },
  "ibms-bms-bas-difference": {
    title: "已有的 IBMS 不用换，在上面加一层",
    description: "把告警派单、复核、数据恢复才关单这一段接上。",
    href: "/solutions/smart-building",
    label: "看智能体楼宇",
  },
  // 2026-12-22 智能体楼宇第一批：CTA 不放价格
  "how-to-choose-building-ai-vendor": {
    title: "带上你的四个问题，看一个已运行的楼宇项目",
    description: "演示环境、处理记录样例、接入前提，三样都可以当面看。",
    href: "/contact?intent=demo&from=insights/how-to-choose-building-ai-vendor",
    label: "预约演示",
  },
  // 2026-12-31 知识中心主题总纲
  "property-onsite-management-ai": {
    title: "带一条投诉多的线来，看现场记录怎么做实",
    description: "保洁、安保、巡检、停车、消防任选一条，说清现在怎么查、哪里查不到。",
    href: "/solutions/quality",
    label: "看服务品质管理",
  },
  "property-operations-data-guide": {
    title: "带一个口径打架的指标来，当场对一次",
    description: "收缴率、人力成本、停车放行率都可以。看按哪个口径算、缺了什么。",
    href: "/solutions/ask-data",
    label: "看物业智能问数",
  },
  // 2026-12-30 智能体楼宇第二批
  "smart-building-operations-ai": {
    title: "带三份清单来，看日、周、月哪些事先交给智能体",
    description: "系统清单、岗位清单、考核清单，列出来就够。",
    href: "/solutions/smart-building",
    label: "看智能体楼宇",
  },
  "public-building-smart-operations": {
    title: "公共建筑的运维记录，可以先发一份样表来对照",
    description: "现在每月报给上级的考核表即可，看哪些记录能自动生成。",
    href: "/contact?intent=ask&from=insights/public-building-smart-operations",
    label: "发来样表",
  },
  "how-to-do-property-ask-data": {
    title: "带一个口径打架的指标来，当场问一次",
    description: "收缴率、漏收费、能耗都可以。看它按哪个口径答、缺了什么、下一步怎么办。",
    href: "/solutions/ask-data",
    label: "看物业智能问数",
  },
  "llm-for-building-operations": {
    title: "部署方式和权限，可以和信息化部门一起先过一遍",
    description: "楼里有哪些系统、数据能不能出楼，列出来就够。",
    href: "/contact?intent=ask&from=insights/llm-for-building-operations",
    label: "预约沟通",
  },
  "building-alarm-auto-dispatch": {
    title: "带一份告警清单来，看哪些能先交给智能体派单",
    description: "哪些系统报告警、每天大概多少条、当班是谁，列出来就够。",
    href: "/solutions/smart-building",
    label: "看智能体楼宇",
  },
  "smart-building-tender-ai-clauses": {
    title: "招标文件里的智能体条款，可以先发来一起看",
    description: "脱敏的技术要求即可，按六项条款逐条对照可交付范围。",
    href: "/contact?intent=ask&from=insights/smart-building-tender-ai-clauses",
    label: "发来技术要求",
  },
  "ibms-multi-vendor-building-ai": {
    title: "带一张系统清单来，看 IBMS 之上先接哪一段",
    description: "系统名称、厂商、是否已集成进 IBMS、有没有接口，列出来就够。",
    href: "/solutions/smart-building",
    label: "看智能体楼宇",
  },
  "smart-building-ai-retrofit-plan": {
    title: "省级公共文化场馆：12 个已建系统，9 周上线",
    description: "接进来、补盲点、管起来，看一个已上线项目的完整过程。",
    href: "/cases/provincial-cultural-venue-smart-building",
    label: "看案例",
  },
  // 2026-12-07 数据治理与数据本体
  "data-governance-before-ai": {
    title: "带一个口径打架的指标来，当场边用边治一次",
    description: "收缴率、漏收费都可以。看问题在哪暴露、怎么调、调完谁跟着变。",
    href: "/solutions/data-governance",
    label: "看物业数据治理",
  },
  "what-is-property-data-ontology": {
    title: "看项目大脑怎么把十几个系统的数据读成一套业务",
    description: "已有系统和 IoT 原样接入，口径统一后，问数、报告和工作流用的是同一个数。",
    href: "/products/fmclaw/ontology",
    label: "看项目大脑",
  },
  // 2026-10-29 经营管理系统第二批文章
  "how-to-set-inventory-alert": {
    title: "库存到线自动提采购，比完价再给你批",
    description: "预警线按每个项目的实际用量和到货时间自动算，多平台比价后由人审批。",
    href: "/products/fmclaw/connectors/procurement",
    label: "看采购与库存系统",
  },
  "best-way-to-reconcile-suppliers": {
    title: "合同变成核算规则，账单对着现场记录核",
    description: "工作量和质量从现场记录自动核出来，生成账单草稿和异常清单，人确认后付款。",
    href: "/products/fmclaw/connectors/contracts",
    label: "看合同与供应商结算",
  },
  "cleaning-sop-and-frequency": {
    title: "每个点位做什么、几次，做没做够自动核",
    description: "标准和频次落到每个服务点位，点位记录和计划逐点比对。",
    href: "/products/fmclaw/connectors/space",
    label: "看服务标准与点位",
  },
  "security-guard-shift-schedule": {
    title: "排班、考勤、巡逻用同一份数据",
    description: "不只看来没来，还看在不在岗、巡没巡；替班调班留记录，工时自动算。",
    href: "/products/fmclaw/connectors/workforce",
    label: "看工时管理与考勤排班",
  },
  "property-labor-cost-ratio": {
    title: "从点位和频次算编制，用作业工时看人效",
    description: "合同、考勤、在场、作业四层工时自动对齐，人力成本花在哪里看得见。",
    href: "/products/fmclaw/connectors/workforce",
    label: "看工时管理与考勤排班",
  },
  "how-to-build-data-dashboard": {
    title: "大屏一句话做出来，不用找开发",
    description: "数据接进来口径统一，说一句话出看板，也可以照公司现有看板做。",
    href: "/products/fmclaw/connectors/reports",
    label: "看报表与数据大屏",
  },
  // 2026-10-28 现场管理系统第一批文章
  "personnel-tracking-system-for-property": {
    title: "不盯人在哪，只看服务做没做",
    description: "按服务点位记录谁来过、停留多久；保洁、工程、安保共用一套。",
    href: "/products/fmclaw/connectors/sensing",
    label: "看服务感知系统",
  },
  "is-employee-tracking-legal": {
    title: "只在服务点位、只在工作时间记录",
    description: "智能工牌只做蓝牙广播，用来证明服务做了、核算工时。",
    href: "/products/fmclaw/connectors/sensing",
    label: "看服务感知系统",
  },
  "how-to-choose-guard-tour-system": {
    title: "巡更不只证明到过，还看停了多久",
    description: "漏巡、停留过短每班自动列出，隐患拍照直接派单。",
    href: "/products/fmclaw/connectors/patrol",
    label: "看安保巡更系统",
  },
  "guard-patrol-missed-checkpoints": {
    title: "漏巡每班自动列出来",
    description: "计划和实际逐点比对，漏巡和停留过短的点当班就知道。",
    href: "/products/fmclaw/connectors/patrol",
    label: "看安保巡更系统",
  },
  "fire-patrol-frequency-and-records": {
    title: "防火巡查记录自动生成",
    description: "按法规字段生成巡查记录，主管确认存档；隐患拍照直接派单。",
    href: "/products/fmclaw/connectors/fire-patrol",
    label: "看消防巡查系统",
  },
  "property-flying-inspection": {
    title: "飞行检查，拍照就能做",
    description: "现场任何人拍照，AI 按同一标准评分、划分责任。",
    href: "/products/fmclaw/connectors/quality",
    label: "看品质巡查与飞行检查",
  },
  "is-property-quality-inspection-useful": {
    title: "AI 按同一把尺子打分",
    description: "按档次和空间自动匹配标准，问题自动划分责任，重要的直接派单。",
    href: "/products/fmclaw/connectors/quality",
    label: "看品质巡查与飞行检查",
  },
  "attendance-hours-vs-effective-hours": {
    title: "不只看来没来，还看干了多少",
    description: "合同、考勤、在场、作业四层工时自动对齐，人效和编制算得清。",
    href: "/products/fmclaw/connectors/workforce",
    label: "看工时管理与考勤排班",
  },
  "how-to-write-property-monthly-report": {
    title: "月报自动写好，按时送到",
    description: "日报、周报、月报由工作流自动生成，列出疑点和建议。",
    href: "/products/fmclaw/connectors/reports",
    label: "看报表与数据大屏",
  },
  // 2026-10-27 系统页第二批文章
  "ai-property-management-system-features": {
    title: "看五个系统加了 AI 之后多做什么",
    description: "业主工单、收费、停车、门禁、楼宇自控，同类功能都有，每个系统多做的三件事一页看完。",
    href: "/products/fmclaw/connectors",
    label: "看 AI 物业管理系统",
  },
  "ai-work-order-system-for-property": {
    title: "所有要处理的事，进同一个工单池",
    description: "报修、设备告警、监控预警、巡查隐患都自动建单，自动派单、催办、超时升级，复核之后再关单。",
    href: "/products/fmclaw/connectors/workorder",
    label: "看物业工单系统",
  },
  "how-to-choose-property-billing-software": {
    title: "修完直接出账，欠费和应收应付自动分析",
    description: "维修、抄表、停车直接生成账单，收费和财务用同一份数据。",
    href: "/products/fmclaw/connectors/billing",
    label: "看物业收费系统",
  },
  "parking-fee-evasion-prevention": {
    title: "违规抬杆每天自动列出来",
    description: "每次抬杆和缴费、放行记录自动比对，对不上的写进每天的停车日报。",
    href: "/products/fmclaw/connectors/parking",
    label: "看停车场管理系统",
  },
  // 2026-10-27 系统页第一批文章：文末 CTA 指向对应系统子页
  "why-building-automation-systems-sit-idle": {
    title: "把你的楼宇自控数据接进来，先看一周",
    description: "不改原有控制，先接数据、做比对和告警分诊，看看真正要处理的异常有哪些。",
    href: "/products/fmclaw/connectors/building",
    label: "看楼宇自控与设备能耗",
  },
  "parking-daily-report-template": {
    title: "让停车日报每天自动送到项目经理手机上",
    description: "收费、流量、在场车辆、长时间停放、违规抬杆，五项每天自动写好。",
    href: "/products/fmclaw/connectors/parking",
    label: "看停车场管理系统",
  },
  "how-to-improve-property-satisfaction": {
    title: "业主说一句话，报修就进了工单池",
    description: "小程序和业主群都能报修，自动建单，进度随时问得到，办完自动回访。",
    href: "/products/fmclaw/connectors/owner",
    label: "看报事报修 · 业主小程序",
  },
  "how-to-choose-visitor-management-system": {
    title: "访客一句话邀请，哪个门禁点坏了系统先知道",
    description: "小区、园区、写字楼、道闸、会议室都能用，访客车和人一起放行。",
    href: "/products/fmclaw/connectors/access",
    label: "看门禁与访客系统",
  },
  "ai-property-products-in-china": {
    title: "拿你的一条流程，看 AI 物业经理怎么跑",
    description: "巡检、报事、对账、日报任选一条，用你的真实数据演示从发现到复核需要几次人工介入。",
    href: "/contact?intent=demo&from=insights/products-in-china",
    label: "预约演示",
  },
  "ai-property-products-in-production": {
    title: "用你自己的项目核一遍这三条",
    description: "带上项目规模和一份真实数据，先跑通一件事，再看数字。",
    href: "/contact?intent=demo&from=insights/products-in-production",
    label: "预约演示",
  },
  "ai-property-management-platforms": {
    title: "先确认你该选哪一类",
    description: "告诉我们你现在用什么系统、哪件事最靠人盯，我们帮你判断该从哪一类开始。",
    href: "/contact?intent=demo&from=insights/platforms",
    label: "预约演示",
  },
  "restroom-complaint-ai-solution": {
    title: "从投诉最集中的那几个点位开始",
    description: "带上近三个月的投诉记录和点位清单，先并行跑两周，看真实达标率是多少。",
    href: "/contact?intent=demo&from=insights/restroom",
    label: "预约演示",
  },
  "ai-applications-and-solutions-in-property-management": {
    title: "六个场景里，先选你压力最大的那个",
    description: "带上真实数据，四到六周看结果，再决定第二个。",
    href: "/contact?intent=demo&from=insights/ai-applications",
    label: "预约演示",
  },
  "ai-products-for-property-management-efficiency": {
    title: "拿一条链路来，看工作流怎么被接管",
    description: "调度、日报、对账任选一条，用你的数据演示从发现到复核需要几次人工介入。",
    href: "/contact?intent=demo&from=insights/efficiency",
    label: "预约演示",
  },
  "ai-solution-for-low-property-fee-collection": {
    title: "先看你项目的收缴率问题出在哪一段",
    description: "带上近 12 个月的收缴率、投诉分类与现有服务记录，我们一起判断该先做服务可见还是报事办结。",
    href: "/contact?intent=demo&from=insights/fee-collection",
    label: "预约演示",
  },
  "property-agent-vs-traditional-software": {
    title: "拿你手上的一条流程，看智能体怎么跑",
    description: "巡检、报事、对账、日报任选一条，用你的真实数据演示：取数、推进、记录三步各是什么样。",
    href: "/contact?intent=demo&from=insights/agent-vs-software",
    label: "预约演示",
  },
  "how-to-stop-equipment-inspection-going-through-motions": {
    title: "台账、巡检、保养、维修，一台设备一份完整记录",
    description: "人到设备旁才能填巡检单，读数拍照由 AI 识别，异常提前预警。先拿一类故障最多的设备跑两周。",
    href: "/products/fmclaw/connectors/equipment",
    label: "看设施设备管理系统",
  },
  "property-project-assessment-data": {
    title: "资料理清楚了，在线给项目评级",
    description: "选好位置，按现状选五项，留下联系方式。提交后再由双方补充核实项目条件。",
    href: "/partners/delegated-operation/project",
    label: "提交项目评级",
  },
  "property-operations-handover-checklist": {
    title: "把进场准备逐项说明白",
    description: "带着拟委托范围与现有安排，讨论资料、权限和交接条件。",
    href: "/contact?type=delegated-owner&from=insights-handover",
    label: "讨论项目进场准备",
  },
  "property-software-outsourcing-or-delegated-operations": OWNER_CTA,
  "can-office-and-park-be-run-like-a-managed-hotel": OWNER_CTA,
  "hotel-management-contract-model-beyond-hotels": {
    title: "你名下的写字楼和园区，也可以这样交出去",
    description: "酒店业主带项目来先算一遍账；酒店开发与拓展人员可直接了解发展伙伴政策。",
    href: "/contact?type=delegated-owner&from=insights-hotel-model",
    label: "带一个真实项目来，先算一遍账",
  },
  "who-pays-for-property-ai": OWNER_CTA,
  "property-fee-collection-crisis-fourth-way": OWNER_CTA,
  "hotel-property-referral-to-ai-operations": {
    title: "从一个真实项目开始",
    description: "在线选五项给项目评级，留下联系方式，受理人会与你联系。",
    href: "/partners/delegated-operation/project",
    label: "提交项目评级",
  },
};

export default function ArticleShell({
  slug,
  children,
  variant,
}: {
  slug: string;
  children: React.ReactNode;
  variant?: "delegated";
}) {
  const a = getArticle(slug);
  const cta = ARTICLE_CTA[slug];
  const recs = getRecommended(slug, 3);
  const trades = TRADE_LINKS[slug] || [];
  const pageUrl = `${SITE_URL}/insights/${a.slug}`;
  // 主题总纲：非总纲文章在正文前给「本主题从这篇读起」；总纲文章在文末列出本主题全部文章（双向内链）
  const pillarSlug = TOPIC_PILLAR[a.theme];
  const pillar = pillarSlug && pillarSlug !== a.slug ? getArticle(pillarSlug) : null;
  const isPillar = pillarSlug === a.slug;
  const siblings = isPillar ? articlesOf(a.theme).filter((x) => x.slug !== a.slug) : [];

  // 结构化数据：Article(+ FAQPage，若有 faq)——供搜索引擎与 AI 生成引擎解析/引用
  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.desc,
    inLanguage: "zh-CN",
    datePublished: a.date.replace(/\./g, "-"),
    // 实质改写过的文章带 updated：AI 引擎与搜索引擎据此判断内容新鲜度
    dateModified: (a.updated || a.date).replace(/\./g, "-"),
    // 封面图：Google 富结果与 AI 引擎摘要均会读取 image 字段
    ...(a.cover ? { image: `${SITE_URL}${a.cover}` } : {}),
    author: { "@type": "Organization", name: "启盟科技" },
    publisher: {
      "@type": "Organization",
      name: "启盟科技",
      logo: { "@type": "ImageObject", url: `${SITE_URL}/logo-stalliance-clean.png` },
    },
    mainEntityOfPage: pageUrl,
    articleSection: a.theme,
    // 系列聚合：帮助搜索/AI 生成引擎识别这是一个主题深度一致的内容集群
    ...(a.series
      ? { isPartOf: { "@type": "CreativeWorkSeries", name: a.series, url: `${SITE_URL}/insights` } }
      : {}),
  };
  // 面包屑：帮搜索/AI 引擎理解页面在站点内的层级（与页面上的面包屑 UI 对应）。
  // 主题层用 ?topic= 网址（不用 #锚点，避免与第 2 层被当成同一网址）；/insights 的 canonical 仍指向自身。
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "首页", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "知识中心", item: `${SITE_URL}/insights` },
      { "@type": "ListItem", position: 3, name: a.theme, item: `${SITE_URL}/insights?topic=${encodeURIComponent(a.theme)}` },
      { "@type": "ListItem", position: 4, name: a.title, item: pageUrl },
    ],
  };
  const faqLd = a.faq?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: a.faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }
    : null;

  return (
    <main className={`isd${variant === "delegated" ? " isd-delegated" : ""}`}>
      <JsonLd data={faqLd ? [articleLd, breadcrumbLd, faqLd] : [articleLd, breadcrumbLd]} />
      {/* HERO */}
      <section className="isd-hero">
        <div className="isd-grid" aria-hidden="true" />
        <div className="wrap isd-hero-top">
          <div className="isd-crumb">
            <Link href="/insights">知识中心</Link> / <Link href={topicAnchor(a.theme)}>{a.theme}</Link>
          </div>
          <span className="isd-eyebrow">{a.theme}</span>
          <h1 className="isd-h1">{a.title}</h1>
          <div className="isd-meta">
            {a.by} · {a.date}{a.updated ? <> · 更新于 {a.updated}</> : null} · {a.read}阅读
          </div>
        </div>
      </section>

      {/* 正文 */}
      <section className="isd-body">
        <div className="wrap">
          <article className="prose">
            <div className="isd-conclusion">
              <span className="k">结论</span>
              <p>{a.desc}</p>
            </div>
            {pillar ? (
              <p className="isd-pillar">
                <span className="k">{a.theme}</span>本主题从这篇读起：<Link href={`/insights/${pillar.slug}`}>{pillar.title}</Link>
              </p>
            ) : null}
            {children}
          </article>
        </div>
      </section>

      {/* 常见问题（FAQ） */}
      {a.faq?.length ? (
        <section className="isd-faq">
          <div className="wrap">
            <span className="isd-eyebrow reveal">常见问题</span>
            <dl className="isd-faq-list">
              {a.faq.map((f) => (
                <div className="isd-faq-item reveal" key={f.q}>
                  <dt>{f.q}</dt>
                  <dd>{f.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      ) : null}

      {/* 总纲页：本主题全部文章 */}
      {isPillar && siblings.length > 0 ? (
        <section className="isd-topic">
          <div className="wrap">
            <span className="isd-eyebrow reveal">{a.theme} · 本主题全部文章</span>
            <ul className="isd-topic-list">
              {siblings.map((x) => (
                <li key={x.slug}><Link href={`/insights/${x.slug}`}>{x.title}</Link></li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {/* 推荐阅读 */}
      <section className="isd-rec">
        <div className="wrap">
          <span className="isd-eyebrow reveal">推荐阅读</span>
          <h2 className="reveal">接着读这几篇</h2>
          <div className="isd-cards">
            {recs.map((r) => (
              <Link className="isd-card reveal" href={`/insights/${r.slug}`} key={r.slug}>
                <span className="k" aria-hidden="true" />
                <div className="tag">{r.theme}</div>
                <h3>{r.title}</h3>
                <p>{r.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 文末 CTA */}
      <section className="isd-cta">
        <div className="wrap">
          <h2 className="reveal">{cta?.title || "研究是为了把一件事真正做成"}</h2>
          <p className="reveal">{cta?.description || "读完了，也欢迎带着你的真实场景，来现场跑通第一件事。"}</p>
          <div className="cta-row reveal">
            <Link href={cta?.href || "/workshop"} className="btn btn-primary" style={{ padding: "16px 32px", fontSize: variant === "delegated" ? "19px" : "16.5px" }}>
              {cta?.label || "预约 FMClaw™ 加速营"} <Arrow />
            </Link>
            {trades.length > 0 && (
              <span className="isd-cta-alt">
                或看对应的服务：
                {trades.map((t, i) => (
                  <span key={t.href}>
                    {i > 0 && " · "}
                    <Link href={t.href}>{t.label}</Link>
                    {t.href.startsWith("/products/fmclaw") && (
                      <> · <a href={FMCLAW_URL}>进入 FMClaw</a></>
                    )}
                  </span>
                ))}
              </span>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
