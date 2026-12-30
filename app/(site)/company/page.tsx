import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import JsonLd from "@/components/JsonLd";
import SeoFaq from "@/components/SeoFaq";
import "./page.css";
import { pageMetadata } from "@/lib/pageMetadata";

// 2026-12-12 第三版（用户确认方案）：公司页只讲「现在」，未来交给 /company/master-plan，两页不重叠。
// 五段：首屏（过去→现在→叫法，渐进过渡到智能体楼宇）→ 我们做什么（一栋楼的数据用在三件事上）
//      → 怎么合作（给业主和物业公司 3 张 + 给生态伙伴 1 张）→ 为什么选启盟（自己用过 / 自有模型 / 用户认可）→ 启盟一览和联系方式。
// 配图一律照片风格（public/company/*.webp，生成图，标「场景示意」），不用蓝绿等距插画。
// 数字只用白名单：2017 年创立、100+ 企业客户、系统覆盖面积 3000 万㎡、亿元规模专项基金（2025 年 6 月设立）。验收见 docs/COMPANY-PAGE-1212-ACCEPTANCE.md。
const SITE_URL = process.env.SITE_URL || "https://www.aipm.cn";
const PATH = "/company";

export const metadata: Metadata = pageMetadata(PATH, {
  title: "关于启盟科技 · 楼宇与设施管理的 AI | 启盟科技",
  description:
    "启盟科技（广州启盟科技有限公司）2017 年创立于广州，做楼宇与设施管理的 AI。从物业管理起步，正在把能力用到整栋楼的运营，也就是智能体楼宇（Agentic Building）。核心产品 FMClaw™，自营物业公司爱物管，100+ 企业客户，系统覆盖面积 3000 万㎡。",
  keywords: ["启盟科技", "广州启盟科技有限公司", "关于启盟科技", "Stalliance", "智能体楼宇", "Agentic Building", "FMClaw", "爱物管", "楼宇与设施管理 AI"],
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
    telephone: "+86-20-89853580",
    email: "liuziwen@aipm.cn",
    description:
      "做楼宇与设施管理 AI 的公司。从物业管理起步，正在把能力用到整栋楼的运营，也就是智能体楼宇（Agentic Building）。核心产品 FMClaw™；自营物业公司爱物管；100+ 企业客户，系统覆盖面积 3000 万㎡。",
    knowsAbout: ["智能体楼宇", "Agentic Building", "设施设备运维", "物业服务管理", "物业设施管理行业模型"],
    award: [
      "广州市人工智能百强企业",
      "NVIDIA Inception 成员",
      "国家高新技术企业",
      "专精特新企业",
      "广州市黄埔区具身智能「算力+应用」双链主单位",
    ],
    subOrganization: { "@type": "Organization", name: "爱物管", description: "启盟科技自营的物业公司，全部项目由 FMClaw™ 运营。" },
    makesOffer: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "智能体楼宇（Agentic Building）", url: `${SITE_URL}/solutions/smart-building` } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "物业管理平台交付（FMClaw™）", url: `${SITE_URL}/products/fmclaw` } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "物业委托管理", url: `${SITE_URL}/ai-service/delegated-operation` } },
    ],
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

/* ---------- 首屏事实条（白名单） ---------- */
const FACTS = [
  { b: "2017 年", s: "创立" },
  { b: "广州", s: "总部" },
  { b: "100+", s: "企业客户" },
  { b: "3000 万㎡", s: "系统覆盖面积" },
];

/* ---------- 02 我们做什么：一栋楼的数据，用在三件事上（只写已上线能力） ---------- */
const DOS = [
  {
    k: "asset", tag: "资产", h: "设施设备运维",
    p: "楼宇自控、消防、门禁、停车、能耗接进同一个平台。告警由智能体跟到处理完，能耗按楼层和设备看得清。",
    img: "/company/do-asset.webp", alt: "工程师在机房的冷水机组旁，用平板查看设备状态",
    href: "/solutions/smart-building", link: "看智能体楼宇",
  },
  {
    k: "service", tag: "资产和人之间", h: "物业服务",
    p: "保洁、安保、工程、客服用同一套标准派活、复核、考核。谁做了什么、做得怎样，都有记录。",
    img: "/company/do-service.webp", alt: "写字楼大堂里，保洁员推着工具车，保安站在闸机旁，清洁机器人在地面作业",
    href: "/products/fmclaw", link: "看 FMClaw™",
  },
  {
    k: "people", tag: "人", h: "用户服务",
    p: "楼里的企业和住户，一句话就能报修、邀请访客。停车和通行一起办好。",
    img: "/company/do-people.webp", alt: "租户在写字楼大堂的闸机旁迎接来访的客人",
    href: "/solutions/customer", link: "看报事报修与投诉",
  },
];

/* ---------- 03 怎么合作：给业主和物业公司（按交给我们的深度排）+ 给生态伙伴 ---------- */
const WAYS = [
  {
    k: "building", who: "适合楼宇业主", h: "智能体楼宇", en: "Agentic Building",
    give: "交给智能体的：一栋楼的日常运营",
    p: "已建的楼交给智能体运营。已有系统原样接入，不换设备，告警和工单由智能体跟进。",
    img: "/company/way-building.webp", alt: "两位工程师在楼宇运营中心的大屏前讨论",
    href: "/solutions/smart-building", cta: "了解智能体楼宇",
  },
  {
    k: "platform", who: "适合物业公司和业主自管团队", h: "物业管理平台交付", en: "FMClaw™",
    give: "交给你的团队的：一个平台",
    p: "把 FMClaw™ 交给你的团队用。工程师驻场接数据、通流程，陪到智能体在你的项目里上线。",
    img: "/company/way-platform.webp", alt: "驻场工程师和物业经理坐在一起看电脑",
    href: "/products/fmclaw", cta: "了解 FMClaw™",
  },
  {
    k: "delegated", who: "适合想把经营交出去的业主", h: "委托管理", en: "Delegated Operation",
    give: "交给我们的：整栋楼的经营",
    p: "我们负责日常经营，业主保留产权、收款账户和重大事项决定权。业主按月拿保底收益，再分享经营盈余。",
    img: "/company/way-delegated.webp", alt: "业主和运营经理在写字楼中庭边走边谈",
    href: "/ai-service/delegated-operation", cta: "了解委托管理",
    dark: true,
  },
];
const ECO = [
  { h: "智能体楼宇伙伴", p: "集成商和楼宇服务商，带着 FMClaw™ 一起做楼宇项目的智能体部分。", href: "/partners/smart-building" },
  { h: "物业委托管理发展伙伴", p: "手上有业主资源，可以推荐委托管理项目，按实际贡献分润。", href: "/partners/delegated-operation" },
  { h: "人工智能产业共建", p: "地方政府和国资平台，从本地物业和园区开始。背后有亿元规模专项基金（2025 年 6 月设立）。", href: "/cobuild" },
];

/* ---------- 04 为什么选启盟 ---------- */
const CLIENTS = [
  { src: "/ai-service/clients/wework.png", alt: "WeWork" },
  { src: "/ai-service/clients/pci.png", alt: "PCI 佳都科技" },
  { src: "/ai-service/clients/bama.png", alt: "八马茶业 BAMA TEA" },
  { src: "/ai-service/clients/wonderlab.png", alt: "万益蓝 WonderLab", big: true },
];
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

/* ---------- 05 启盟一览 ---------- */
const PROFILE: { k: string; v: ReactNode }[] = [
  { k: "全称", v: "广州启盟科技有限公司" },
  { k: "英文名", v: "Stalliance" },
  { k: "创立", v: "2017 年" },
  { k: "总部", v: "广州" },
  { k: "核心产品", v: <Link href="/products/fmclaw">FMClaw™</Link> },
  { k: "自营物业公司", v: <Link href="/company/aipm-validation">爱物管</Link> },
  { k: "电话", v: <a href="tel:+862089853580">+86-20-89853580</a> },
  { k: "邮箱", v: <a href="mailto:liuziwen@aipm.cn">liuziwen@aipm.cn</a> },
];

/* ---------- FAQ：给搜索与 AI 的事实问答 ---------- */
const FAQS = [
  { q: "启盟科技是一家什么公司？", a: "启盟科技做楼宇与设施管理的 AI，从物业管理起步，正在把能力用到整栋楼的运营，也就是智能体楼宇（Agentic Building）。公司全称广州启盟科技有限公司，英文名 Stalliance，2017 年创立于广州。核心产品是 FMClaw™，有 100+ 企业客户，系统覆盖面积 3000 万㎡。" },
  { q: "什么是智能体楼宇（Agentic Building）？", a: "把一栋已建楼宇的设施设备、物业服务和用户服务接进同一个平台，由智能体跟进日常运营。楼宇自控、消防、门禁、停车等已有系统只读接入，不换设备。告警和工单由智能体派单、复核、关单。" },
  { q: "启盟科技能做哪些事？", a: "一栋楼的数据用在三件事上。设施设备运维：告警跟到处理完，能耗按楼层和设备看得清。物业服务：保洁、安保、工程、客服用同一套标准派活、复核、考核。用户服务：企业和住户一句话报修、邀请访客，停车通行一起办。三件事共用项目大脑，由行业数据本体和行业模型组成。" },
  { q: "和启盟科技有哪几种合作方式？", a: "业主和物业公司按交给我们的深度选：智能体楼宇，把已建的楼交给智能体运营；物业管理平台交付，把 FMClaw™ 交给自己的团队用，工程师驻场；委托管理，业主保留产权和收款账户，按月拿保底收益再分享盈余。合作伙伴可以加入生态共建：智能体楼宇伙伴、物业委托管理发展伙伴、人工智能产业共建（亿元规模专项基金，2025 年 6 月设立）。" },
  { q: "爱物管和启盟科技是什么关系？", a: "爱物管是启盟科技自营的物业公司。爱物管的全部项目由 FMClaw™ 运营，交付给客户的能力，都先在爱物管的项目里用过。" },
  { q: "启盟科技有自己的行业模型吗？", a: "有。启盟研发了国内首个物业设施管理行业模型，拥有自主知识产权。模型研发完成，正在推进国家生成式人工智能服务备案。" },
  { q: "启盟科技有哪些资质和认可？", a: "广州市人工智能百强企业、NVIDIA Inception 成员、国家高新技术企业、专精特新企业、广州市黄埔区具身智能「算力+应用」双链主单位，并通过 ISO 9001 与 ISO 27001 认证。客户包括 WeWork、佳都科技、八马茶业、万益蓝 WonderLab 等。" },
];

export default function Page() {
  return (
    <main className="solcm">
      <JsonLd data={[ABOUT_LD, BREADCRUMB_LD]} />

      {/* 01 首屏：过去 → 现在 → 叫法 */}
      <section className="cm-hero">
        <div className="cm-hero__bg" role="img" aria-label="傍晚的写字楼与入口广场" />
        <div className="wrap cm-hero-top">
          <span className="cm-kicker"><Link href="/">启盟科技</Link><i>/</i>关于我们</span>
          <h1 className="cm-h1"><span className="nb">让 AI 真正在</span><br /><span className="nb">楼宇与设施管理里干活</span></h1>
          <p className="cm-lead">
            启盟科技从物业管理起步，让 AI 在真实项目里接手日常工作。现在，我们把同样的能力用到整栋楼：设施设备、物业服务和楼里的人，接进同一个平台。我们把它叫作<b>智能体楼宇（Agentic Building）</b>。
          </p>
          <div className="cm-cta">
            <Link href="#business" className="btn btn-primary">看合作方式 <Arrow /></Link>
            <Link href="/solutions/smart-building" className="btn btn-ghost">了解智能体楼宇 <Arrow /></Link>
          </div>
          <ul className="cm-facts">
            {FACTS.map((f) => (
              <li key={f.s}><b>{f.b}</b><span>{f.s}</span></li>
            ))}
          </ul>
        </div>
        <span className="cm-ph-note cm-ph-note--hero">场景示意</span>
      </section>

      {/* 02 我们做什么 */}
      <section className="cm-band" id="what">
        <div className="wrap">
          <span className="cm-eyebrow">我们做什么</span>
          <h2 className="cm-h2">一栋楼的数据，用在三件事上</h2>
          <p className="cm-sub">设备、服务和人，是一栋楼每天运转的三部分。我们把它们的数据接进同一个平台，各自交给智能体跟进。</p>
          <ul className="cm-do">
            {DOS.map((d) => (
              <li key={d.k}>
                <figure>
                  <img src={d.img} alt={d.alt} loading="lazy" width={1600} height={1207} />
                  <span className="cm-ph-note">场景示意</span>
                </figure>
                <div className="b">
                  <span className="tag">{d.tag}</span>
                  <h3>{d.h}</h3>
                  <p>{d.p}</p>
                  <Link className="cm-link" href={d.href}>{d.link} <Arrow s={13} /></Link>
                </div>
              </li>
            ))}
          </ul>
          <div className="cm-brain">
            <div className="cm-brain__c">
              <span className="cm-brain__k">FMClaw™ · 项目大脑</span>
              <h3><span className="nb">三件事，</span><span className="nb">共用一个项目大脑</span></h3>
              <ul className="cm-brain__in" aria-label="接入项目大脑的三件事">
                <li>设施设备</li><li>物业服务</li><li>用户服务</li>
              </ul>
              <p className="cm-brain__say">告警派给谁、服务做没做到位、用户的诉求怎么办，由项目大脑来判断。</p>
              <ul className="cm-brain__parts">
                <li><b>行业数据本体</b><span>把设备、空间、人和工单对应起来，让 AI 读懂一个项目。</span></li>
                <li><b>行业模型<em>国内首个</em></b><span>物业设施管理行业模型，启盟自研。研发完成，拥有自主知识产权。</span></li>
              </ul>
              <div className="cm-brain__foot">
                <span className="lab">训练依据</span>
                <span className="val">20 万 GB 已标注行业数据<i>·</i>七年现场积累</span>
              </div>
              <Link className="cm-link" href="/products/fmclaw/ontology">了解项目大脑 <Arrow s={13} /></Link>
            </div>
            <figure className="cm-brain__fig">
              <img src="/company/brain.webp" alt="三位同事在会议室大屏前讨论一张发光的知识网络图" loading="lazy" width={1248} height={832} />
              <span className="cm-ph-note">场景示意</span>
            </figure>
          </div>
        </div>
      </section>

      {/* 03 怎么合作 */}
      <section className="cm-band mist" id="business">
        <div className="wrap">
          <span className="cm-eyebrow">怎么合作</span>
          <h2 className="cm-h2">按你交给我们的深度来选</h2>
          <p className="cm-sub">业主和物业公司，从三种方式里选一种。合作伙伴，从生态共建进来。</p>

          <h3 className="cm-group">给业主和物业公司</h3>
          <ol className="cm-ways">
            {WAYS.map((w, i) => (
              <li key={w.k} className={w.dark ? "is-dark" : undefined}>
                <Link href={w.href}>
                  <figure>
                    <img src={w.img} alt={w.alt} loading="lazy" width={1600} height={1207} />
                    <span className="cm-ph-note">场景示意</span>
                  </figure>
                  <div className="b">
                    <span className="step">0{i + 1}<i>{w.give}</i></span>
                    <h4>{w.h}<em>{w.en}</em></h4>
                    <p>{w.p}</p>
                    <span className="who">{w.who}</span>
                    <span className="go">{w.cta} <Arrow s={13} /></span>
                  </div>
                </Link>
              </li>
            ))}
          </ol>

          <h3 className="cm-group">给生态伙伴</h3>
          <div className="cm-eco">
            <figure>
              <img src="/company/way-eco.webp" alt="合作伙伴围着园区沙盘讨论项目" loading="lazy" width={1600} height={1207} />
              <span className="cm-ph-note">场景示意</span>
            </figure>
            <div className="b">
              <h4>生态共建</h4>
              <p className="lede">手上有楼宇项目、业主资源或产业资源，可以和我们一起做。</p>
              <ul>
                {ECO.map((e) => (
                  <li key={e.href}>
                    <Link href={e.href}>
                      <b>{e.h}</b>
                      <span>{e.p}</span>
                      <Arrow s={14} />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 04 为什么选启盟 */}
      <section className="cm-band" id="why">
        <div className="wrap">
          <span className="cm-eyebrow">为什么选启盟</span>
          <h2 className="cm-h2 cm-h2--wide"><span className="nb">自己先用过，</span><span className="nb">模型自己研发，</span><span className="nb">客户认可</span></h2>
          <ol className="cm-why">
            <li>
              <span className="n">01</span>
              <h3>自己用过</h3>
              <p>我们自营一家物业公司：爱物管。爱物管的全部项目由 FMClaw™ 运营，交给客户的能力，自己都先用过。</p>
              <Link className="cm-link" href="/company/aipm-validation">看自营验证 <Arrow s={13} /></Link>
            </li>
            <li>
              <span className="n">02</span>
              <h3>自有模型</h3>
              <p>国内首个物业设施管理行业模型，启盟自研。研发完成，正在推进国家生成式人工智能服务备案。</p>
              <Link className="cm-link" href="/products/fmclaw">看 FMClaw™ 项目大脑 <Arrow s={13} /></Link>
            </li>
            <li>
              <span className="n">03</span>
              <h3>用户认可</h3>
              <p>启盟服务 100+ 企业客户，系统覆盖面积 3000 万㎡。下面是部分客户，以及我们获得的资质和认可。</p>
              <Link className="cm-link" href="/cases">看客户案例 <Arrow s={13} /></Link>
            </li>
          </ol>

          <div className="cm-clients" aria-label="部分客户">
            <span className="lab">部分客户</span>
            <ul>
              {CLIENTS.map((c) => (
                <li key={c.src}><img src={c.src} alt={c.alt} loading="lazy" className={c.big ? "big" : undefined} /></li>
              ))}
            </ul>
          </div>

          <ul className="cm-honors" aria-label="资质与认可">
            {HONORS.map((h) => (
              <li key={h.h}>
                <span className={`mk${h.logo ? "" : " is-icon"}`}>{h.logo ? <img src={h.logo} alt="" loading="lazy" /> : h.icon}</span>
                <span className="t"><b>{h.h}</b><span>{h.s}</span></span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 05 启盟一览和联系方式 */}
      <section className="cm-band mist" id="profile">
        <div className="wrap cm-profile">
          <div className="cm-profile__head">
            <span className="cm-eyebrow">启盟一览</span>
            <h2 className="cm-h2">公司信息和联系方式</h2>
            <p className="cm-sub">想聊合作、参观爱物管的项目，或者索取资料，直接打电话或发邮件。</p>
            <div className="cm-cta">
              <Link href="/contact" className="btn btn-primary">联系我们 <Arrow /></Link>
            </div>
          </div>
          <dl className="cm-table">
            {PROFILE.map((r) => (
              <div key={r.k}><dt>{r.k}</dt><dd>{r.v}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <SeoFaq heading="关于启盟科技" items={FAQS} />

      {/* 结尾：现在 → 未来（交给秘密蓝图） */}
      <section className="endcta">
        <div className="wrap">
          <h2 className="reveal"><span className="nb">楼是起点，</span><span className="nb">终局是让智能走进物理世界</span></h2>
          <p className="reveal">接下来要走的几步，写在启盟的秘密蓝图里。</p>
          <div className="cta-row reveal">
            <Link href="/company/master-plan" className="btn btn-primary">看秘密蓝图 <Arrow s={16} /></Link>
            <Link href="/contact" className="btn btn-ghost">联系我们 <Arrow s={16} /></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
