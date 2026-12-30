import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import JsonLd from "@/components/JsonLd";
import SeoFaq from "@/components/SeoFaq";
import "./page.css";
import BuildingForm from "./BuildingForm";

import Scene from "@/components/Scene";
const SITE_URL = process.env.SITE_URL || "https://www.aipm.cn";

// 智能体楼宇伙伴 · Agentic Building Partner（2026-12-07 上线，原 /partners/agent-park，301 已配置；2026-12-08 由「智慧楼宇 AI 伙伴」改名，全站统一「智能体楼宇」）。
// 读者：建筑智能化 / 弱电集成商、机电总包、设计院。他来找的是「智慧楼宇项目里的 AI 部分谁来做、怎么应标、能不能按期交付」。
// 业主 / 甲方请走 /solutions/smart-building。内容依据《Building AI 智能体楼宇伙伴彩页》。
// 渠道口径：不写价格对比（报价权在伙伴）；「马上可交付」配可核验事实；不写「唯一」。
export const metadata: Metadata = {
  title: "智能体楼宇伙伴 · 智慧楼宇项目的 AI 部分，现在就能交付 | 启盟科技",
  description:
    "面向建筑智能化与弱电集成商、机电总包、设计院的智能体楼宇（Agentic Building）合作：不换系统、不动设备，把已建的楼交给智能体运营。启盟提供 FMClaw™ 平台、AI 技术条款应答与联合交付，已在省级公共文化场馆上线：12 个已建系统接入一个平台，9 周完成上线。报备商机后 3 个工作日内给出方案框架。",
  alternates: { canonical: "/partners/smart-building" },
};

const Arrow = ({ s = 15 }: { s?: number }) => (
  <svg className="ar" width={s} height={s} viewBox="0 0 16 16">
    <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const heroChips = [
  "已在客户项目运行，马上可交付",
  "不换系统、不动设备",
  "报备商机，3 个工作日给方案框架",
  "首个项目联合交付",
];

/* ---------- 01 现状：两类楼，一个共同的缺口 ---------- */
const now = [
  { title: "新建楼宇", body: "需求和预算转向 AI，招标文件已写明智能体、大模型要求。" },
  { title: "存量楼宇", body: "已建系统需要 AI 整合：打通已建系统，把沉淀的数据用起来。" },
  { title: "共同的缺口", body: "缺少可交付的原生方案。有已运行案例、能按期交付的，很少。" },
];

/* ---------- 02 四层结构（自上而下）---------- */
const stack = [
  { tier: "应用层", name: "楼里每天用的", note: "全楼设备监控 · 报警处置 · 巡检与工单 · 智能问数 · 数据报表 · 远程控制", hot: true },
  { tier: "平台层", name: "FMClaw™", note: "自研行业模型 · 数据本体 · 项目大脑 · 工作流引擎 · 智能体集群 · 控制台", hot: true, badge: "启盟提供" },
  { tier: "接入层", name: "边缘服务器", note: "连接器只读接入各子系统，没有数据的部位加装 4G 传感器", hot: true },
  { tier: "现场层", name: "已建子系统", note: "视频监控 · 门禁一卡通 · 停车场 · 访客 · 电梯 · 火灾报警 · 楼宇自控 · 给排水 · 变配电 · 机房动环", keep: true, badge: "伙伴已有能力" },
];

/* ---------- 03 场景：AI 带来的变化 ---------- */
const scenes = [
  { title: "设备运维", from: "坏了再修", to: "坏之前处理" },
  { title: "物业管理", from: "巡检 · 报修 · 访客", to: "AI 跟到结果" },
  { title: "产业运营", from: "运营数据", to: "招商与考核依据" },
];

/* ---------- 项目分工 ---------- */
const split = {
  partner: { title: "伙伴负责", items: ["客户关系与项目统筹", "弱电工程与设备接入", "已建系统协调", "本地实施与现场服务"] },
  qimeng: { title: "启盟负责", items: ["AI 部分方案与技术选型", "智能体、大模型条款应答", "FMClaw™ 部署与调试", "场景与工作流配置", "首个项目售前与交付支持"] },
};

/* ---------- 合作支持 ---------- */
const supports = [
  { title: "方案框架", body: "报备商机后，3 个工作日内给出方案框架。" },
  { title: "技术应答", body: "智能体、大模型和 AI 感知条款逐项回应，可直接用于标书整理。" },
  { title: "售前支持", body: "关键技术交流和述标环节，由售前工程师共同参与。" },
  { title: "演示环境", body: "可运行的演示环境，用于客户沟通与场景验证。" },
  { title: "联合交付", body: "首个项目共同完成接入、部署、调试和场景配置。" },
  { title: "商机保护", body: "报备的商机进入保护机制，未经伙伴同意，启盟不绕过伙伴单独推进。" },
];

/* ---------- 合作流程 ---------- */
const steps = [
  { no: "1", title: "报备商机", body: "一段脱敏招标要求，或正在跟进的楼宇项目。" },
  { no: "2", title: "方案框架", body: "3 个工作日内给出方案框架，确认分工。" },
  { no: "3", title: "联合应标", body: "共同完成方案、技术交流、应标和演示。" },
  { no: "4", title: "联合交付", body: "中标后按交付清单实施，首单后沉淀标准方案。" },
];

const FAQ = [
  { q: "智慧楼宇项目招标要求智能体、大模型，集成商没有这部分能力怎么应标？", a: "把 FMClaw™ 作为项目的 AI 部分。启盟提供四层参考架构、智能体与大模型条款逐项应答、可运行的演示环境和已上线案例，伙伴负责客户关系、弱电工程和本地实施。报备商机后 3 个工作日内给出方案框架。" },
  { q: "存量智慧楼宇的老客户，还能做什么新项目？", a: "把已建的楼交给智能体运营。不换系统、不动设备，只读接入已建子系统，在原来靠人工巡检的部位加装传感器，告警由智能体自动派单、复核、关单。对老客户是一个运营期的新项目，对伙伴是接入、补点和运维的新工程量。" },
  { q: "智能体楼宇多久能交付？", a: "已在客户项目运行，马上可交付。数据授权、接口与安全条件具备后，原则上 72 小时内完成必要数据接入与可用性验证；省级公共文化场馆接入 12 个已建系统并加装传感器补盲，9 周完成上线。" },
  { q: "会不会替换我们做的原系统？", a: "不会。原系统保持运行，接入是只读的，不改原系统配置。合作发生在新增的 AI 层，伙伴已有的弱电与集成工程照常承接。" },
  { q: "商务上怎么合作？", a: "按伙伴类型和项目情况确定，在签约前确认。报备的商机进入保护机制，未经伙伴同意，启盟不绕过伙伴单独推进。" },
];

/* ---------- 结构化数据（SEO / GEO）---------- */
const SERVICE_LD = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "智能体楼宇伙伴合作计划（Agentic Building Partner）",
  serviceType: "智能体楼宇 · 投标与联合交付支持",
  description:
    "面向建筑智能化与弱电集成商、机电总包、设计院的合作计划：不换系统、不动设备，把已建的楼交给智能体运营。伙伴负责客户关系、弱电工程与本地实施，启盟提供 FMClaw™ 平台、AI 技术条款应答、售前支持、演示环境与首个项目联合交付。",
  areaServed: "CN",
  url: `${SITE_URL}/partners/smart-building`,
  provider: { "@type": "Organization", name: "启盟科技", url: SITE_URL },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "智能体楼宇伙伴合作支持",
    itemListElement: supports.map((r) => ({ "@type": "Offer", name: r.title, description: r.body })),
  },
};
const BREADCRUMB_LD = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "启盟科技", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "生态伙伴", item: `${SITE_URL}/partners` },
    { "@type": "ListItem", position: 3, name: "智能体楼宇伙伴", item: `${SITE_URL}/partners/smart-building` },
  ],
};

export default function Page() {
  return (
    <main className="solbd">
      <JsonLd data={[SERVICE_LD, BREADCRUMB_LD]} />

      {/* 1 · HERO */}
      <section className="bd-hero">
        <div className="bd-grid" aria-hidden="true" />
        <div className="wrap bd-hero-cols">
          <div className="bd-hero-txt">
            <span className="bd-kicker">
              <Link href="/">启盟科技</Link><i>/</i><Link href="/partners">生态伙伴</Link><i>/</i>智能体楼宇伙伴
            </span>
            <h1 className="bd-h1">智能体楼宇，<br /><span className="grad">现在就能交付</span></h1>
            <p className="bd-lead">
              不换系统、不动设备，把已建的楼交给智能体运营。<br />
              你熟悉客户、现场和已建系统，启盟负责 AI 部分的<b>方案、应标与联合交付</b>。
            </p>
            <div className="bd-cta">
              <a href="#contact" className="btn btn-primary">报备一个商机 <Arrow /></a>
              <a href="#case" className="btn btn-ghost">看已上线案例 <Arrow /></a>
            </div>
            <ul className="bd-chips">{heroChips.map((c) => <li key={c}>{c}</li>)}</ul>
          </div>
          <div className="bd-hero-art">
            <Image
              src="/images/partners/smart-building-hero.jpg"
              alt="黄昏时的公共文化场馆中庭，玻璃穹顶下是多层书架，一位运维人员拿着平板走过，右侧设备间的门开着（场景示意）"
              width={1200}
              height={900}
              priority
              sizes="(max-width: 960px) 92vw, 520px"
            />
          </div>
        </div>
      </section>

      {/* 2 · 现状 */}
      <section className="bd-band" id="now">
        <div className="wrap">
          <span className="bd-eyebrow">01 · 现状</span>
          <h2 className="bd-h2">新楼要 AI，老楼要把系统用起来</h2>
          <div className="bd-techs">
            {now.map((o) => (
              <div className="bd-ocard" key={o.title}>
                <span className="bd-gk" aria-hidden="true" />
                <h3>{o.title}</h3>
                <p>{o.body}</p>
              </div>
            ))}
          </div>
          <p className="bd-policy">对伙伴来说：老客户多一个运营期的新项目，新项目投标多一项竞争力。</p>
        </div>
      </section>

      {/* 3 · 四层结构（暗场） */}
      <section className="bd-core" id="arch">
        <div className="bd-grid dark" aria-hidden="true" />
        <div className="wrap">
          <span className="bd-eyebrow on-dark">02 · 四层结构</span>
          <h2 className="bd-h2 on-dark">已建系统不动，<br />上方加一层智能体</h2>
          <p className="bd-sub on-dark">
            现场层是伙伴已经做好的工程。接入层只读，不改原系统配置。<br />
            <b>FMClaw™ 读懂楼里的人、空间、设备和规则，再由智能体把业务跑完。</b>
          </p>
          <div className="bd-stack" role="img" aria-label="智能体楼宇四层结构：自上而下为应用层、FMClaw 平台层、接入层、已建子系统">
            {stack.map((l) => (
              <div className={`bd-layer${l.hot ? " hot" : ""}${l.keep ? " keep" : ""}`} key={l.tier}>
                {l.badge && <span className="bd-layer-badge">{l.badge}</span>}
                <span className="bd-tier">{l.tier}</span>
                <div className="bd-layer-body">
                  <h3>{l.name}</h3>
                  <p>{l.note}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="bd-verdict">
            原生 AI，不是旧平台加一个聊天框。<span className="grad">已在客户项目运行，马上可交付。</span>
          </p>
        </div>
      </section>

      {/* 4 · 场景 */}
      <section className="bd-band mist" id="scenes">
        <div className="wrap">
          <span className="bd-eyebrow">03 · 场景</span>
          <h2 className="bd-h2">楼里三件事，AI 接手之后的变化</h2>
          <div className="bd-techs">
            {scenes.map((s) => (
              <div className="bd-ocard" key={s.title}>
                <span className="bd-gk" aria-hidden="true" />
                <h3>{s.title}</h3>
                <p>{s.from} → <b>{s.to}</b></p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5 · 案例 */}
      <section className="bd-band" id="case">
        <div className="wrap">
          <span className="bd-eyebrow">已上线案例</span>
          <h2 className="bd-h2">省级公共文化场馆：12 个已建系统，9 周上线</h2>
          <Scene src="/cases/cultural-venue-sensor.jpg" alt="设备机房里，工程师在消防水压表旁的管道上安装一个小型无线传感器（场景还原）" />
          <div className="bd-cases">
            <div className="bd-case">
              <div className="bd-case-head"><span className="bd-case-tag">01 · 接进来</span></div>
              <p className="bd-case-problem">供配电、给排水、空调、恒温恒湿、网络机房、消防、电梯、门禁、电子围栏、清洁机器人、视频监控、人流分析，只读接入。</p>
              <div className="bd-case-metrics">
                <div className="bd-case-metric"><b className="grad">12 个</b><span>已建系统，来自 9 家以上厂商</span></div>
              </div>
            </div>
            <div className="bd-case">
              <div className="bd-case-head"><span className="bd-case-tag">02 · 补盲点</span></div>
              <p className="bd-case-problem">原来靠人工巡检的部位：消防水压、配电电气火灾、机房温湿度、水浸，加装传感器直接上报。</p>
              <div className="bd-case-metrics">
                <div className="bd-case-metric"><b className="grad">4G 直连</b><span>不走楼内网络，原有弱电线路不动</span></div>
              </div>
            </div>
            <div className="bd-case">
              <div className="bd-case-head"><span className="bd-case-tag">03 · 管起来</span></div>
              <p className="bd-case-problem">一屏看全馆；超标自动派单到人，数据恢复才关单；视频告警先由 AI 复核再派人；过程可追溯、可考核。</p>
              <div className="bd-case-metrics">
                <div className="bd-case-metric"><b className="grad">9 周</b><span>完成上线，已签约运行</span></div>
              </div>
            </div>
          </div>
          <div className="bd-flow-foot">
            <p>完整过程见 <Link href="/cases/provincial-cultural-venue-smart-building">省级公共文化场馆案例</Link>；给业主看的方案页见 <Link href="/solutions/smart-building">智能体楼宇</Link> 与 <Link href="/solutions/owners">楼宇业主 · 园区运营方</Link>；系统能力见 <Link href="/products/fmclaw/connectors/building">楼宇自控与能耗</Link>；写方案时可参考 <Link href="/insights/smart-building-ai-retrofit-plan">方案的五个步骤</Link>。</p>
          </div>
        </div>
      </section>

      {/* 6 · 项目分工 */}
      <section className="bd-band mist" id="split">
        <div className="wrap">
          <span className="bd-eyebrow">项目分工</span>
          <h2 className="bd-h2">各自做擅长的部分</h2>
          <Scene src="/scene/park-lowvolt.webp" alt="两位工程师在弱电机房对照系统图纸" />
          <div className="bd-split">
            <div className="bd-split-col">
              <h3>{split.partner.title}</h3>
              <ul>{split.partner.items.map((it) => <li key={it}>{it}</li>)}</ul>
            </div>
            <div className="bd-split-col qm">
              <h3>{split.qimeng.title}</h3>
              <ul>{split.qimeng.items.map((it) => <li key={it}>{it}</li>)}</ul>
            </div>
          </div>
          <p className="bd-policy">具体边界在项目启动前确认，并形成双方认可的交付清单。商务模式按伙伴类型和项目情况，在签约前确认。</p>
        </div>
      </section>

      {/* 7 · 合作支持 */}
      <section className="bd-band" id="supports">
        <div className="wrap">
          <span className="bd-eyebrow">合作支持</span>
          <h2 className="bd-h2">从报备到交付，我们提供这些支持</h2>
          <div className="bd-rights">
            {supports.map((r, i) => (
              <div className="bd-right" key={r.title}>
                <span className="bd-rno grad">{String(i + 1).padStart(2, "0")}</span>
                <h3>{r.title}</h3>
                <p>{r.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8 · 合作流程 */}
      <section className="bd-band mist" id="flow">
        <div className="wrap">
          <span className="bd-eyebrow">合作流程</span>
          <h2 className="bd-h2">先把一个项目做成</h2>
          <div className="bd-steps">
            {steps.map((s) => (
              <div className="bd-step" key={s.no}>
                <span className="bd-step-no">{s.no}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            ))}
          </div>
          <div className="bd-flow-foot">
            <p>不要求先做大范围承诺。可以从一栋楼、一个明确场景开始。</p>
            <a href="#contact" className="btn btn-primary">报备一个商机 <Arrow /></a>
          </div>
        </div>
      </section>

      <SeoFaq heading="关于智能体楼宇合作，伙伴常问" items={FAQ} />

      {/* 9 · 表单 */}
      <section className="bd-band" id="contact">
        <div className="wrap">
          <span className="bd-eyebrow">下一步</span>
          <h2 className="bd-h2">报备商机，3 个工作日内给出方案框架</h2>
          <p className="bd-sub">提供一段脱敏技术要求或楼里的系统清单，我们会先判断：</p>
          <div className="bd-wp">
            <div className="bd-wp-card">
              <span className="bd-wp-tag">先判断，再合作</span>
              <h3>四个问题，先说清楚</h3>
              <ul className="bd-wp-list">
                <li>这栋楼适不适合交给智能体运营</li>
                <li>已建系统怎么接、哪些部位要补点</li>
                <li>双方怎么分工</li>
                <li>下一步需要准备什么</li>
              </ul>
              <p>需要参考架构，请在留言中注明「索取参考架构」。</p>
              <p className="bd-wp-faint">也可以直接致电 020-8985 3580。</p>
            </div>
            <BuildingForm />
          </div>
        </div>
      </section>

      <section className="endcta">
        <div className="wrap">
          <h2 className="reveal">下一个楼宇项目，<br />智能体部分一起做</h2>
          <p className="reveal">老客户多一个新项目，新项目投标多一项竞争力。</p>
          <div className="cta-row reveal">
            <a href="#contact" className="btn btn-primary">报备一个商机 <Arrow s={16} /></a>
            <Link href="/cases/provincial-cultural-venue-smart-building" className="btn btn-light">看已上线案例 <Arrow s={16} /></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
