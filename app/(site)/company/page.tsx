import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import JsonLd from "@/components/JsonLd";
import SeoFaq from "@/components/SeoFaq";
import "./page.css";
import { pageMetadata } from "@/lib/pageMetadata";

// 2026-12-12 改版：参照 Anthropic / OpenAI / Palantir / NVIDIA 的公司页写法。
// 只回答三件事：启盟在做什么、怎么合作（按身份分，委托管理主推）、凭什么。正文写给人看，不堆案例和数字；
// 给 AI 的事实放在底部 FAQ 与结构化数据里。证据类数字留在 /company/aipm-validation 与案例页。
const SITE_URL = process.env.SITE_URL || "https://www.aipm.cn";
const PATH = "/company";

export const metadata: Metadata = pageMetadata(PATH, {
  title: "关于启盟科技 · 让智能走进物理世界 | 启盟科技",
  description:
    "启盟科技（广州启盟科技有限公司）2017 年创立于广州，做物业与设施管理的 AI。核心产品 FMClaw™ AI 物业经理，自营物业公司爱物管。合作方式有物业委托管理、智能体楼宇、FMClaw™ 平台交付、产业共建与生态伙伴。",
  keywords: ["启盟科技", "广州启盟科技有限公司", "关于启盟科技", "Stalliance", "爱物管", "FMClaw", "物业管理 AI 公司", "让智能走进物理世界"],
});

const Arrow = ({ s = 15 }: { s?: number }) => (
  <svg className="ar" width={s} height={s} viewBox="0 0 16 16" aria-hidden="true">
    <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* ---------- 结构化数据：AboutPage（全站 Organization 在 app/layout.tsx） ---------- */
const ABOUT_LD = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "关于启盟科技",
  url: `${SITE_URL}${PATH}`,
  inLanguage: "zh-CN",
  mainEntity: {
    "@type": "Organization",
    name: "启盟科技",
    legalName: "广州启盟科技有限公司",
    alternateName: ["Stalliance", "广州启盟科技"],
    url: SITE_URL,
    foundingDate: "2017",
    foundingLocation: "广州",
    slogan: "让智能走进物理世界",
    description: "做物业与设施管理（FM）AI 的公司。核心产品 FMClaw™ AI 物业经理；为楼宇业主提供物业委托管理与智能体楼宇；自营物业公司爱物管提供 AI 物业服务；与地方国资以产业共建方式合作。",
    award: [
      "广州市人工智能百强企业",
      "NVIDIA Inception 成员",
      "国家高新技术企业",
      "专精特新企业",
      "广州市黄埔区具身智能「算力+应用」双链主单位",
    ],
    subOrganization: { "@type": "Organization", name: "爱物管", description: "启盟科技 2019 年创办的自营物业公司，AI 物业服务的交付主体。" },
  },
};
const BREADCRUMB_LD = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "首页", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "关于启盟科技", item: `${SITE_URL}${PATH}` },
  ],
};

/* ---------- 我们在做什么：同一栋楼里的三种形态 ---------- */
const FORMS = [
  { n: "01", tag: "管理", h: "AI 智能体", p: "排班、巡检、工单、品质、结算，交给智能体推进。人负责确认和到场处理。", href: "/products/fmclaw", link: "FMClaw™ AI 物业经理" },
  { n: "02", tag: "劳动", h: "机器人与具身智能", p: "清洁、巡逻机器人和人编在同一个班组，由同一套系统调度。", href: "/products/robots", link: "机器人" },
  { n: "03", tag: "感知", h: "物理 AI", p: "楼里的传感器持续读取能耗、环境和设备状态，空间成了 AI 的数据来源。", href: "/products/iot", link: "IoT 物理感知" },
];

/* ---------- 怎么合作：按身份找（2026-12-12：委托管理主推；智能体楼宇在列） ---------- */
const LEAD = {
  who: "楼宇业主 · 资产管理方", tag: "主推", h: "物业委托管理",
  say: "您拥有物业，我们负责经营",
  p: [
    "像酒店管理公司管酒店一样，管写字楼、产业园区和商业综合体。",
    "业主保留产权、收款账户和重大事项决定权。我们投入 AI 运营体系、机器人和团队，负责日常经营。",
    "业主按月拿保底收益，再分享经营盈余。",
  ],
  img: "/company/way-delegated.webp", alt: "委托管理示意：业主守着保险柜与钥匙，运营团队和清洁机器人在楼里负责日常经营，收益沿线回到业主",
  href: "/ai-service/delegated-operation", cta: "了解物业委托管理",
};
const WAYS = [
  {
    k: "building", who: "楼宇业主 · 已建的楼", h: "智能体楼宇",
    p: "已建的楼交给智能体运营。楼宇自控、消防、门禁、停车原样接进来，告警由智能体跟到处理完。",
    img: "/company/way-building.webp", alt: "智能体楼宇示意：楼宇自控柜、电梯、消防面板、摄像头和道闸接入同一个智能体，工程师在水泵旁处理工单",
    href: "/solutions/smart-building", cta: "了解智能体楼宇",
  },
  {
    k: "platform", who: "物业公司 · 设施服务商", h: "FMClaw™ 平台交付",
    p: "把 FMClaw™ 交给你的团队用。工程师驻场接数据、通流程，陪到智能体在你的项目里上线。",
    img: "/company/way-platform.webp", alt: "平台交付示意：物业公司办公室与多个项目楼宇接入同一个平台，工程师在现场接线",
    href: "/products/fmclaw", cta: "了解 FMClaw™",
  },
  {
    k: "cobuild", who: "地方政府 · 国资平台", h: "人工智能产业共建",
    p: "从本地国有物业和园区开始，项目和 AI 产业一起落地。背后有亿元规模专项基金（2025 年 6 月设立）。",
    img: "/company/way-cobuild.webp", alt: "产业共建示意：政府建筑、公园、产业园和数据中心连成一片，机器人在广场和园路上作业",
    href: "/cobuild", cta: "了解产业共建",
  },
  {
    k: "partners", who: "集成商 · 渠道伙伴", h: "生态伙伴",
    p: "楼宇项目的智能体部分，或手上的业主资源，都可以带着 FMClaw™ 一起做、一起交付。",
    img: "/company/way-partners.webp", alt: "生态伙伴示意：集成商工程师把一个智能体模块从图纸桌搬到在建和已建的楼宇里",
    href: "/partners", cta: "了解生态伙伴",
  },
];

/* ---------- 资质与认可 ---------- */
const IconStar = (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3.2l2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.5l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /></svg>
);
const IconShield = (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3l7 3v5.5c0 4.3-3 7.9-7 9.5-4-1.6-7-5.2-7-9.5V6z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /><path d="M8.8 12.2l2.2 2.2 4.2-4.4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const HONORS: { h: string; s: string; logo?: string; icon?: ReactNode }[] = [
  { h: "广州市人工智能百强企业", s: "广州市工业和信息化局认可", icon: IconStar },
  { h: "NVIDIA Inception 成员", s: "NVIDIA 全球 AI 创业加速计划", logo: "/honors/nvidia.jpg" },
  { h: "国家高新技术企业", s: "国家级资质认定", logo: "/honors/gaoxin.png" },
  { h: "专精特新企业", s: "专业化、精细化、特色化、新颖化", logo: "/honors/zjtx.png" },
  { h: "具身智能双链主单位", s: "广州市黄埔区「算力+应用」", logo: "/honors/huangpu.png" },
  { h: "ISO 9001 · ISO 27001", s: "质量与信息安全管理体系认证", icon: IconShield },
];

/* ---------- 一路走来（不新增事件，沿用原大事记） ---------- */
const YEARS = [
  { y: "2017", h: "公司成立", p: "聚焦非住宅物业与设施管理，从数据采集做起。" },
  { y: "2019", h: "创办爱物管", p: "自己办一家物业公司，亲历一线服务的全过程。" },
  { y: "2021", h: "获得机构投资", p: "蓝驰创投、微光创投相继投资。" },
  { y: "2023", h: "第一代 AI 物业经理", p: "大模型出现后，构建初代产品。" },
  { y: "2025", h: "智能体接管爱物管", p: "智能体独立执行任务，逐步接管全部项目。" },
  { y: "2026", h: "FMClaw™ 对外交付", p: "智能体在客户的物业现场承担实际工作。", now: true },
];

/* ---------- FAQ：给搜索与 AI 的事实问答 ---------- */
const FAQS = [
  { q: "启盟科技是一家什么公司？", a: "启盟科技（广州启盟科技有限公司，英文名 Stalliance）2017 年创立于广州，是一家做物业与设施管理 AI 的公司。核心产品是 FMClaw™ AI 物业经理。自营物业公司爱物管，提供 AI 物业服务。" },
  { q: "为什么从物业开始？", a: "物业同时容纳智能的三种形态。AI 智能体接手排班、巡检、工单这类管理工作，机器人承担一线劳动，传感器让空间被持续读取。三种形态都发生在真实世界，所以我们认为物业是智能走进物理世界最天然的入口。" },
  { q: "爱物管和启盟科技是什么关系？", a: "爱物管是启盟科技 2019 年创办的自营物业公司。新的智能体先在爱物管的项目里跑通，再交付给客户。爱物管的全部项目由 FMClaw™ 运营，也是 AI 物业服务的交付主体。" },
  { q: "和启盟科技有哪几种合作方式？", a: "按身份分。楼宇业主可以选物业委托管理：业主保留产权和收款账户，我们负责日常经营，业主拿保底收益再分享盈余；已建的楼也可以交给智能体运营（智能体楼宇）。物业公司可以把 FMClaw™ 交给自己的团队用。地方政府和国资平台可以做人工智能产业共建，背后有亿元规模专项基金（2025 年 6 月设立）。集成商和渠道伙伴可以加入生态伙伴，一起交付。" },
  { q: "启盟科技有哪些资质和认可？", a: "广州市人工智能百强企业、NVIDIA Inception 成员、国家高新技术企业、专精特新企业、广州市黄埔区具身智能「算力+应用」双链主单位，并通过 ISO 9001 与 ISO 27001 认证。" },
];

export default function Page() {
  return (
    <main className="solcm">
      <JsonLd data={[ABOUT_LD, BREADCRUMB_LD]} />

      {/* 01 首屏：愿景 + 一句话身份 */}
      <section className="cm-hero">
        <div className="cm-hero__bg" aria-hidden="true" />
        <div className="wrap cm-hero-top">
          <span className="cm-kicker"><Link href="/">启盟科技</Link><i>/</i>关于我们</span>
          <p className="cm-hero-en">Making intelligence ambient in the physical world</p>
          <h1 className="cm-h1"><span className="nb">让智能，</span><br /><span className="nb">走进物理世界</span></h1>
          <p className="cm-lead">
            启盟科技做物业与设施管理的 AI，2017 年创立于广州。我们的产品 FMClaw™，让 AI 智能体接手物业的日常管理。<b>物业，是智能走进物理世界最天然的入口。</b>
          </p>
          <div className="cm-cta">
            <Link href="#business" className="btn btn-primary">看合作方式 <Arrow /></Link>
            <Link href="/company/master-plan" className="btn btn-ghost">观看愿景片：秘密蓝图 <Arrow /></Link>
          </div>
        </div>
      </section>

      {/* 02 我们是怎么开始的：先办物业公司，再做 AI */}
      <section className="cm-band" id="story">
        <div className="wrap cm-story">
          <div className="cm-story__txt">
            <span className="cm-eyebrow">我们是怎么开始的</span>
            <h2 className="cm-h2">先办一家物业公司，<br />再做 AI</h2>
            <p>2017 年，我们从物业与设施管理的数据采集做起。2019 年，我们自己办了一家物业公司：爱物管。</p>
            <p>保洁怎么排、工单怎么跟、分包怎么结算，每件事我们都亲手做过。每一个智能体，都先在爱物管的项目里跑通，再交给客户。</p>
            <p className="cm-story__say">今天，爱物管的全部项目由 FMClaw™ 运营。我们交付的每一项能力，自己都先用过。</p>
            <Link className="cm-link" href="/company/aipm-validation">看自营验证的完整账本 <Arrow s={13} /></Link>
          </div>
          <figure className="cm-story__fig">
            <img src="/company/aw-site.webp" alt="爱物管工程人员在配电室巡检设备" loading="lazy" width={1100} height={733} />
            <figcaption>爱物管项目现场 · 配电室巡检</figcaption>
          </figure>
        </div>
      </section>

      {/* 03 我们在做什么：同一栋楼里的三种形态 */}
      <section className="cm-band mist" id="what">
        <div className="wrap">
          <span className="cm-eyebrow">我们在做什么</span>
          <h2 className="cm-h2">同一栋楼里，智能的三种形态</h2>
          <p className="cm-sub">物业管理覆盖最真实的空间与劳动。我们在同一个现场，做三件事。</p>
          <div className="cm-what">
            <figure className="cm-what__fig">
              <img src="/company/three-forms.webp" alt="一栋楼的剖面示意：顶层是连接各楼层的 AI 智能体网络，中层清洁机器人、巡检机器人与保洁员一起作业，底层机房与道闸旁布有传感器" loading="lazy" width={1600} height={1195} />
              <figcaption>示意图</figcaption>
            </figure>
            <ol className="cm-what__list">
              {FORMS.map((f) => (
                <li key={f.n}>
                  <span className="n">{f.n}</span>
                  <div>
                    <span className="tag">{f.tag}</span>
                    <h3>{f.h}</h3>
                    <p>{f.p}</p>
                    <Link className="cm-link" href={f.href}>{f.link} <Arrow s={13} /></Link>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 04 怎么合作：按身份找 */}
      <section className="cm-band" id="business">
        <div className="wrap">
          <span className="cm-eyebrow">怎么合作</span>
          <h2 className="cm-h2">你是谁，就从哪里开始</h2>
          <p className="cm-sub">楼宇业主、物业公司、地方政府和合作伙伴，各有一条路。可以只选一种，也可以组合。</p>

          <Link className="cm-lead-way" href={LEAD.href}>
            <figure><img src={LEAD.img} alt={LEAD.alt} loading="lazy" width={1600} height={1195} /></figure>
            <div className="b">
              <span className="who">{LEAD.who}<em>{LEAD.tag}</em></span>
              <h3>{LEAD.h}</h3>
              <p className="say">{LEAD.say}</p>
              {LEAD.p.map((x) => <p key={x}>{x}</p>)}
              <span className="go">{LEAD.cta} <Arrow s={14} /></span>
            </div>
          </Link>

          <ul className="cm-ways">
            {WAYS.map((w) => (
              <li key={w.k}>
                <Link href={w.href}>
                  <figure><img src={w.img} alt={w.alt} loading="lazy" width={1600} height={1073} /></figure>
                  <div className="b">
                    <span className="who">{w.who}</span>
                    <h3>{w.h}</h3>
                    <p>{w.p}</p>
                    <span className="go">{w.cta} <Arrow s={13} /></span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
          <p className="cm-ways__more">只想换一家物业服务商？爱物管也直接提供 AI 物业服务。<Link href="/ai-service">了解 AI 物业服务 <Arrow s={13} /></Link></p>
        </div>
      </section>

      {/* 05 资质与认可 */}
      <section className="cm-band mist" id="honors">
        <div className="wrap">
          <span className="cm-eyebrow">资质与认可</span>
          <h2 className="cm-h2">技术、生态与资质</h2>
          <ul className="cm-honors">
            {HONORS.map((h) => (
              <li key={h.h}>
                <span className={`mk${h.logo ? "" : " is-icon"}`}>{h.logo ? <img src={h.logo} alt="" loading="lazy" /> : h.icon}</span>
                <span className="t"><b>{h.h}</b><span>{h.s}</span></span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 06 一路走来 */}
      <section className="cm-band" id="evolution">
        <div className="wrap">
          <span className="cm-eyebrow">一路走来</span>
          <h2 className="cm-h2">自 2017 年，做同一件事</h2>
          <ol className="cm-years">
            {YEARS.map((y) => (
              <li key={y.y} className={y.now ? "is-now" : undefined}>
                <span className="y">{y.y}</span>
                <h3>{y.h}</h3>
                <p>{y.p}</p>
              </li>
            ))}
          </ol>
          <p className="cm-years__more">
            <Link className="cm-link" href="/company/master-plan">接下来的六步：秘密蓝图 <Arrow s={13} /></Link>
            <Link className="cm-link" href="/news">新闻动态 <Arrow s={13} /></Link>
          </p>
        </div>
      </section>

      <SeoFaq heading="关于启盟科技" items={FAQS} />

      {/* 07 结尾：愿景 */}
      <section className="endcta">
        <div className="wrap">
          <h2 className="reveal"><span className="nb">物业，是我们开始的地方</span><br /><span className="nb">不是终点</span></h2>
          <p className="reveal">我们要做的，是让智能体和机器人在真实世界里运转。</p>
          <div className="cta-row reveal">
            <Link href="/contact" className="btn btn-primary">联系我们 <Arrow s={16} /></Link>
            <Link href="/workshop" className="btn btn-ghost">预约 FMClaw™ 加速营 <Arrow s={16} /></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
