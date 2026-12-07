import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import JsonLd from "@/components/JsonLd";
import "./page.css";
import { pageMetadata } from "@/lib/pageMetadata";

import Scene from "@/components/Scene";
const SITE_URL = process.env.SITE_URL || "https://www.aipm.cn";

// 用 pageMetadata 保证 canonical 与 og:url 指向页面自身（main 的 SEO 修复机制）；
// 文案沿用两板块口径（智慧楼宇 AI 伙伴，原智能体园区伙伴 / 行业智能体伙伴计划）
export const metadata: Metadata = pageMetadata("/partners", {
  title: "生态伙伴 · 物业委托管理发展伙伴与行业智能体合作 | 启盟科技",
  description:
    "启盟科技生态伙伴合作：物业委托管理发展伙伴（酒店开发、选址顾问、商业地产经纪）、智慧楼宇 AI 伙伴（建筑智能化与弱电集成商）、行业智能体伙伴和具身智能数据合作。按客户关系、技术能力与场景资源选择路径，分别确认分工、项目保护与合作政策。",
});

const Arrow = ({ s = 15 }: { s?: number }) => (
  <svg className="ar" width={s} height={s} viewBox="0 0 16 16">
    <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Check = () => (
  <svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true">
    <path d="M3 8.6 6.4 12 13 4.6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* ---------- 三类伙伴：每类 = 画像 + 权益清单 + 入口 ---------- */
const partnerTypes = [
  {
    no: "01", tag: "Managed Operations Partner", title: "物业委托管理发展伙伴",
    img: "/ai-service/skyline.jpg", alt: "面向写字楼、园区及商业物业的项目开发合作场景",
    who: "熟悉业主、园区与物业决策人的企业和专业人士，包括酒店物业推荐人、商业地产顾问及楼宇服务商。你带来项目，启盟负责评估、方案与运营。",
    gets: [
      "项目预评级 — 按 V2.1 的五项标准，判断手中项目的经营基础",
      "三类项目角色 — 推荐、商务协助或全程开发，按实际贡献书面确认",
      "持续合作收益 — 项目开业奖励，以及最长三年的管理酬金分润",
      "有效报备保护 — 归属确认后享 180 天初始保护，实质性推进可续期",
    ],
    href: "/partners/delegated-operation", cta: "查看政策并评估项目", live: true,
  },
  {
    no: "01",
    tag: "Smart Building AI Partner",
    title: "智慧楼宇 AI 伙伴",
    img: "/images/partners/agent-park-photo.webp",
    alt: "智慧楼宇 AI 伙伴：机电工程师在楼宇智能化机房检查线槽与楼控柜",
    who: "从事建筑智能化、弱电集成、机电总包、设计咨询的企业。不换系统、不动设备，给已建的智能楼宇加一层 AI；新楼招标要智能体、大模型，带着 FMClaw™ 去应。",
    gets: [
      "方案框架 — 报备商机后，3 个工作日内给出方案框架",
      "标书技术应答 — 智能体、大模型与 AI 感知条款，由我们的工程师逐项应答",
      "已上线案例 — 省级公共文化场馆 12 个已建系统接入，9 周上线",
      "演示环境 — 面向客户的可运行演示环境，随时可开",
      "联合交付 — 接入、部署与智能体调试，首个项目一起做",
    ],
    href: "/partners/smart-building",
    cta: "看完整合作方式",
    live: true,
  },
  {
    no: "02",
    tag: "Industry Agent Partner",
    title: "行业智能体伙伴计划",
    img: "/images/partners/program-photo.webp",
    alt: "行业智能体伙伴计划：集成商与软件工程师围坐讨论工作流方案",
    who: "系统集成商、建筑智能化企业、物业科技公司和行业软件企业。免费申请，按自身能力选择参与方式。",
    gets: [
      "四种合作路径 — Refer 推荐 · Sell 销售 · Deliver 交付 · Build 构建，可多选",
      "公开的伙伴等级 — 依据认证人员、生产项目和公开案例评定，不只看销售额",
      "FMClaw™ FDE能力认证 — 面向个人的交付能力认证；企业独立交付资格单独评审",
      "商机报备保护 — 经确认的商机获得 90 日初始保护期，可续期一次",
    ],
    href: "/partners/program",
    cta: "了解完整伙伴计划",
    live: true,
  },
  {
    no: "03",
    tag: "Embodied AI Data Partner",
    title: "具身智能与物理 AI 数据合作",
    img: "/images/partners/embodied-ai-data.jpg",
    alt: "具身智能与物理 AI 数据合作：佩戴第一视角相机的物业服务人员在写字楼内作业，身后是巡逻机器人",
    who: "具身智能与机器人公司、世界模型与多模态团队、具身数据平台。你的模型缺真实物理世界的数据，而我们有 3,000 万㎡真实在管场景和数以万计的一线服务人员，第一视角作业数据在真实工作中自然产生。",
    gets: [
      "第一视角作业数据 — 一线人员在日常清洁、巡检、维修中自然采集，不布景不摆拍",
      "三重对齐的环境语义 — 同一时空的作业视频 × IoT 传感器状态 × 工单任务语义",
      "真实场景实训场 — 你的机器人进真实运营中的楼宇与园区测试、实训、上岗",
      "成本结构不同 — 采集是日常作业的副产品，不为数据单独付场地与专职人工",
    ],
    href: "/partners/embodied-ai-data",
    cta: "看完整数据合作方式",
    live: true,
  },
];

/* ---------- 合作流程 ---------- */
const steps = [
  { no: "1", title: "提交申请", body: "通过合作入口或联系我们，说明你的业务与资源" },
  { no: "2", title: "沟通评估", body: "我们在 3 个工作日内响应，对齐合作方向" },
  { no: "3", title: "签署协议", body: "确定合作类型，同步合作等级与对应政策" },
  { no: "4", title: "培训支持", body: "产品、方案与售前培训，Demo 环境开通" },
  { no: "5", title: "首单联合作战", body: "第一个项目我们全程随队，打法带出来" },
];

/* ---------- 为什么是现在（压缩版） ---------- */
const nowItems = [
  {
    title: "智能体进入政府采购",
    body: "2026 年 4 月，国务院明确将大模型、智能体服务纳入政府采购范围，智能体从概念变成了预算科目。",
  },
  {
    title: "「智能体园区」写进地方规划",
    body: "多地「十五五」规划提出打造智能工厂和智能体园区，园区与楼宇项目正把智能体平台写进技术要求。",
  },
  {
    title: "招标的技术口径变了",
    body: "新一代园区项目的招标文件里，出现了智能体平台、大模型网关、AI 物理感知这样的模块要求。",
  },
];

/* ---------- 结构化数据（SEO / GEO）---------- */
const PAGE_LD = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "启盟科技生态伙伴计划",
  description:
    "面向物业委托管理项目推荐人（酒店开发、选址顾问、商业地产经纪）、智慧楼宇集成与工程企业、系统集成商及数据合作机构的生态合作计划。",
  url: `${SITE_URL}/partners`,
  hasPart: [
    { "@type": "WebPage", name: "物业委托管理发展伙伴", url: `${SITE_URL}/partners/delegated-operation`, description: "V2.1 项目评级、报备保护、开业奖励与持续分润。" },
    {
      "@type": "WebPage",
      name: "智慧楼宇 AI 伙伴",
      url: `${SITE_URL}/partners/smart-building`,
      description: "面向建筑智能化与弱电集成商、机电总包与设计院：楼宇 AI 化改造的方案、应标与联合交付支持。",
    },
    {
      "@type": "WebPage",
      name: "行业智能体伙伴计划",
      url: `${SITE_URL}/partners/program`,
      description: "Refer、Sell、Deliver、Build四种合作路径；公开伙伴等级、生产项目和FMClaw™ FDE基础标准；免费申请，提供商机报备保护和首单联合交付。",
    },
    {
      "@type": "WebPage",
      name: "具身智能与物理 AI 数据合作",
      url: `${SITE_URL}/partners/embodied-ai-data`,
      description: "面向具身智能与机器人公司、世界模型与多模态团队、具身数据平台：真实在管场景的第一视角作业数据、IoT 传感器环境语义与工单任务语义三重对齐，真实场景实训场与机器人上岗联合运营。",
    },
  ],
};
const BREADCRUMB_LD = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "启盟科技", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "生态伙伴", item: `${SITE_URL}/partners` },
  ],
};

export default function Page() {
  return (
    <main className="solpt">
      <JsonLd data={[PAGE_LD, BREADCRUMB_LD]} />
      {/* HERO：文字 + 插画 */}
      <section className="pt-hero">
        <div className="pt-grid" aria-hidden="true" />
        <div className="wrap pt-hero-cols">
          <div className="pt-hero-txt">
            <span className="pt-kicker">
              <Link href="/">启盟科技</Link>
              <i>/</i>生态伙伴
            </span>
            <h1 className="pt-h1">
              你有客户与场景，<br /><span className="grad">我们共同推进项目</span>
            </h1>
            <p className="pt-lead">
              围绕楼宇、园区与物业场景，启盟提供 AI 产品、技术支持与运营能力。<b>按你的客户关系、技术能力和场景资源，选择适合的合作方式。</b>
            </p>
            <div className="pt-hero-cta">
              <Link href="/partners/smart-building" className="btn btn-primary">智慧楼宇 AI 伙伴 <Arrow s={16} /></Link>
              <Link href="/contact" className="btn btn-ghost">申请成为伙伴 <Arrow s={16} /></Link>
            </div>
            <div className="pt-proof">
              <span>方案与技术应答<b>一起做</b></span>
              <span className="sep" />
              <span>交付<b>一起扛</b></span>
              <span className="sep" />
              <span><b className="grad">分工与权益先确认</b></span>
            </div>
          </div>
          <div className="pt-hero-art">
            <Image
              src="/images/partners/hero-photo.webp"
              alt="清晨的商务园区，工程师在设备柜旁核对图纸"
              width={1400}
              height={1045}
              priority
              sizes="(max-width: 960px) 92vw, 560px"
            />
          </div>
        </div>
      </section>

      {/* 三类伙伴：每类一屏，画像 + 权益清单 + 配图 */}
      <section className="pt-band mist">
        <div className="wrap">
          <span className="pt-eyebrow">合作方向</span>
          <h2 className="pt-h2">不同合作方向，各自拿到什么</h2>
          <p className="pt-sub">找到说的是你的那一类。权益写清楚，什么时候给、给到什么程度，签约前都可以当面对。</p>
        </div>
        <div className="wrap pt-types">
          {partnerTypes.map((p, i) => (
            <article className={`pt-type${i % 2 === 1 ? " flip" : ""}`} key={p.title}>
              <div className="pt-type-art">
                <Image src={p.img} alt={p.alt} width={600} height={448} sizes="(max-width: 960px) 92vw, 470px" />
              </div>
              <div className="pt-type-txt">
                <div className="pt-type-head">
                  <span className="pt-type-no grad">{String(i + 1).padStart(2, "0")}</span>
                  <span className="pt-card-tag">{p.tag}</span>
                </div>
                <h3>{p.title}</h3>
                <p className="who">{p.who}</p>
                <ul className="pt-gets">
                  {p.gets.map((g) => {
                    const [head, rest] = g.split(" — ");
                    return (
                      <li key={head}>
                        <span className="tick"><Check /></span>
                        <span><b>{head}</b>{rest ? ` — ${rest}` : ""}</span>
                      </li>
                    );
                  })}
                </ul>
                <Link className={`pt-card-cta${p.live ? "" : " soon"}`} href={p.href}>
                  {p.cta} <Arrow />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 合作流程 */}
      <section className="pt-band">
        <div className="wrap">
          <span className="pt-eyebrow">合作流程</span>
          <h2 className="pt-h2">从申请到首单，五步走完</h2>
          <Scene src="/scene/pg-launch.webp" alt="项目负责人在现场向合作工程师讲解运行看板" />
          <div className="pt-steps">
            {steps.map((s) => (
              <div className="pt-step" key={s.no}>
                <span className="pt-step-no">{s.no}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            ))}
          </div>
          <p className="pt-policy">
            各合作方向分别适用对应政策，商务条款及责任边界在签署协议前书面确认。<Link href="/contact">先聊一次 <Arrow s={13} /></Link>
          </p>
        </div>
      </section>

      {/* 为什么是现在（压缩） */}
      <section className="pt-band mist">
        <div className="wrap">
          <span className="pt-eyebrow">为什么是现在</span>
          <h2 className="pt-h2">市场的口径，已经先变了</h2>
          <div className="pt-now">
            {nowItems.map((n, i) => (
              <div className="pt-nowi" key={n.title}>
                <span className="pt-nowno grad">{String(i + 1).padStart(2, "0")}</span>
                <div className="pt-nowbody">
                  <h3>{n.title}</h3>
                  <p>{n.body}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="pt-quote">下一个项目来的时候，<span className="grad">你手里要有答案</span>。</p>
        </div>
      </section>

      {/* CTA */}
      <section className="endcta">
        <div className="wrap">
          <h2 className="reveal">一起把下一个项目拿下来</h2>
          <p className="reveal">从一次沟通开始。说清楚你的资源与场景，我们把合作方式对到实处。</p>
          <div className="cta-row reveal">
            <Link href="/partners/smart-building" className="btn btn-primary">智慧楼宇 AI 伙伴 <Arrow s={16} /></Link>
            <Link href="/contact" className="btn btn-light">申请成为伙伴 <Arrow s={16} /></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
