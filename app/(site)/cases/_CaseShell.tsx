// app/(site)/cases/_CaseShell.tsx
import Link from "next/link";
import "./article.css";
import JsonLd from "@/components/JsonLd";
import TrackedLink from "@/components/TrackedLink";
import { FMCLAW_URL } from "@/lib/nav";
import { getCase, getRelated, groupOfCase } from "./cases";
import { SYSTEMS, sysHref } from "../products/fmclaw/connectors/_systems";

const SITE_URL = process.env.SITE_URL || "https://www.aipm.cn";

const Arrow = ({ s = 14 }: { s?: number }) => (
  <svg className="ar" width={s} height={s} viewBox="0 0 16 16" aria-hidden="true">
    <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export function CaseWins({ items }: { items: string[] }) {
  return (
    <div className="cf-wins">
      {items.map((t) => <div className="cf-win" key={t}>{t}</div>)}
    </div>
  );
}

/* 可扫读要点：每条一句话，首段加粗为「要点」，其后为一句补充说明（可选） */
export function CasePoints({ items }: { items: { k: string; d?: string }[] }) {
  return (
    <ul className="cf-points">
      {items.map((it) => (
        <li className="cf-point" key={it.k}>
          <span className="cf-point-k">{it.k}</span>
          {it.d ? <span className="cf-point-d">{it.d}</span> : null}
        </li>
      ))}
    </ul>
  );
}

/* 实现流程：真实有序的管道，用编号站点表达"一条报事走完的每一步" */
export function CaseFlow({ steps }: { steps: { k: string; d: string }[] }) {
  return (
    <ol className="cf-flow">
      {steps.map((s, i) => (
        <li className="cf-step" key={s.k}>
          <div className="cf-step-n" aria-hidden="true"><span>{String(i + 1).padStart(2, "0")}</span></div>
          <div className="cf-step-k">{s.k}</div>
          <p className="cf-step-d">{s.d}</p>
        </li>
      ))}
    </ol>
  );
}

/* 适用性判断 —— 每篇案例的最后一节，必须有（cases-lint 强制）。
   读者读完「结果」的下一秒，想的是「这个在我这儿成立吗」。这个疑问必须在
   案例页当场被回答，不能只放在列表页 FAQ 里。

   三条硬规矩：
   1. unfit 不可为空。敢写「什么情况下这条路径不成立」，可信度才高于一份战报；
      11 篇全胜、零摩擦的案例集，读者默认折价一半来读。
   2. unfit 写的必须是真实前置条件(口径没统一、外包合同没约定数据交付、
      团队不接受核验……)，不是「规模太小不适合」这种敷衍。
   3. cost 是**投入侧的事实**,只写案例里确有其事的部分：不换平台、沿用团队、
      在原预算内启动、无需二次开发。降低读者的成本比抬高我们的成绩更能促成联系。
      没有事实就不写，绝不为了版式凑第三条。 */
export function CaseFit({
  fit,
  unfit,
  cost,
  slug,
}: {
  fit: string[];
  unfit: string[];
  cost?: { k: string; d: string }[];
  /** 传入后在本节末尾显示「预约一对一演示」轻门，埋点 label = cases/<slug>-fit */
  slug?: string;
}) {
  // 固定 mist：它位于「结果」与「相关案例」之间，是斑马条纹的一环。
  // 因此 11 篇的「结果」一节必须走白底，不要再加 mist（否则两段 mist 相连）。
  return (
    <section className="cf-band mist">
      <div className="wrap cf-sec">
        <div className="cf-sec-head">
          {/* 标题控制在 12 字内：.cf-h2 是 24ch 限宽，再长会把末尾两字甩到第二行成孤字。 */}
          <h2 className="cf-h2">适合谁，什么情况下不适合</h2>
        </div>
        <div className="cf-sec-body">
          <div className="cf-fit">
            <div className="cf-fit-col yes">
              <div className="cf-fit-h"><i aria-hidden="true" />可以照这条路径走</div>
              <ul>{fit.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
            <div className="cf-fit-col no">
              <div className="cf-fit-h"><i aria-hidden="true" />这些情况先别急着上</div>
              <ul>{unfit.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
          </div>
          {cost?.length ? (
            <div className="cf-cost-wrap">
              <div className="cf-cost-h">接入方式</div>
              <dl className="cf-cost">
                {cost.map((c) => (
                  <div className="cf-cost-item" key={c.k}>
                    <dt>{c.k}</dt>
                    <dd>{c.d}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ) : null}
          {slug ? (
            <p className="cf-fit-go">
              <TrackedLink
                href={`/contact?intent=demo&from=cases/${slug}`}
                action="book-demo"
                label={`cases/${slug}-fit`}
              >
                预约一对一演示 <Arrow s={13} />
              </TrackedLink>
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}

/* 过程中的摩擦 —— 放在「AI 做了什么」与「结果」之间。
   位置是刻意的：读者看到成绩之前，先知道代价。放在结果之后会读成事后找补。

   为什么必须有：11 篇全胜、零摩擦的案例集，读者本能地折价一半来读。一句
   「一开始 X 不接受，理由是 Y，后来靠 Z 过的」，反而让后面所有数字都可信：
   因为讲的人显然没在挑好听的说。

   四条硬规矩：
   1. 只写客户口述里确有其事的摩擦。编造摩擦等于伪造证据，比不写更坏。
      没有素材的案例（如西门子）就不放这一节，组件是可选的，lint 不强制。
   2. 三段式，不解释不辩护：起初以为 → 实际发生 → 后来怎么过的。
      摩擦一旦写长就变成公关稿，写短才像人话。总字数控制在 200 字内。
   3. 不写可被追责的具体人和事（代工、裁员、某供应商不配合）。
      案例页是公开官网，客户圈内会对号入座。降敏成「岗位层面」「其中一方」。
   4. resolution 不许写成圆满。留一句「至今仍靠人补」比十句成功更可信。 */
export function CaseFriction({
  title,
  expected,
  actual,
  resolution,
}: {
  title: string;
  expected: string;
  actual: string;
  resolution: string;
}) {
  // 固定 mist：它夹在「AI 做了什么」（白）与 CaseQuote（深色）之间。
  // 最初想走白底靠左侧竖线自行区分，视觉门当场判定与上一节同色、斑马断了——
  // 「自己看着有区别」不等于版面有节奏，底色交替才是。
  return (
    <section className="cf-band mist">
      <div className="wrap cf-sec">
        <div className="cf-sec-head">
          <span className="cf-eyebrow">过程中的摩擦</span>
          {/* 标题 ≤12 字：.cf-h2 是 24ch 限宽，再长末尾会甩成孤字。 */}
          <h2 className="cf-h2">{title}</h2>
        </div>
        <div className="cf-sec-body">
          <dl className="cf-fr">
            <div className="cf-fr-row">
              <dt>起初以为</dt>
              <dd>{expected}</dd>
            </div>
            <div className="cf-fr-row">
              <dt>实际发生</dt>
              <dd>{actual}</dd>
            </div>
            <div className="cf-fr-row is-out">
              <dt>后来怎么过的</dt>
              <dd>{resolution}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}

/* 章节配图。案例页要配图：案例讲的是现场发生的事，纯文字读者只能听我们说。
   图分两类，规则不同（SKILL.md §3f,2026-08-07 重写）:

   一、证据图（产品界面截图、现场识别结果原图）：像素一个都不能改。
     绝不用 AI 放大/重绘：实测 clarity-upscale 把界面汉字重绘了，
     日期从 2026-06-01 变成 2020-00-01。改字等于伪造证据。
     分辨率是硬门槛：界面小字在 Retina 下需要 2 倍原生像素才不糊，
     所以显示宽度必须 ≤ 原图宽度的一半（默认按原图 1024px 锁 512px）。
     宁可小而清楚，也不要放大到糊。降敏只能打码/裁切，不能让模型重画干净版。

   二、场景图（生成的现场还原），允许，但图注必须写明是还原，
     画面里不许出现可读的界面文字、数字、品牌标识、人脸、车牌，
     且只能还原正文确实写了的事。它还原物理现场，不还原「我们的系统」。

   ratio：图的原始宽高比，决定 <img> 的 width/height 属性（防 CLS）。
   证据图多为 16:9 左右的截图，场景照片常是 3:2，不写死。 */
export function CaseFig({
  src,
  alt,
  caption,
  maxWidth = 512,
  w = 1024,
  h = 557,
}: {
  src: string;
  alt: string;
  caption: string;
  maxWidth?: number;
  w?: number;
  h?: number;
}) {
  return (
    <figure className="cf-fig" style={{ maxWidth }}>
      {/* 原生 img：这是静态资源且尺寸已知，不需要 next/image 的运行时开销。
          w/h 给的是原图真实像素，浏览器据此预留位置，避免图加载完成时正文跳动。
          loading=lazy：图在页面中段，首屏用不上。 */}
      <img src={src} alt={alt} width={w} height={h} loading="lazy" decoding="async" />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

/* 痛点 → 做法的两条泳道（2026-12-13）。用 CSS 画，不用图片：
   上面一条是「原来」，灰色虚线，最后一站是断点（事情在这里停住）；
   下面一条是「现在」，实线，一个光点沿线走到最后一站。point 一句话说这个案例在说明什么。
   每条 3–4 站，每站 ≤10 字；窄屏改竖排。prefers-reduced-motion 下光点静止。 */
export function CaseShift({
  before,
  after,
  point,
  label = "这个案例改了什么",
}: {
  before: { k?: string; steps: string[] };
  after: { k?: string; steps: string[] };
  point: string;
  label?: string;
}) {
  const lane = (cls: string, k: string, steps: string[]) => (
    <div className={`cs-lane ${cls}`}>
      <div className="cs-k">{k}</div>
      <ol className="cs-track" style={{ ["--n" as string]: steps.length }}>
        {steps.map((t, i) => (
          <li className="cs-stop" key={t + i}>
            <i aria-hidden="true" />
            <span>{t}</span>
          </li>
        ))}
        {cls === "now" ? <b className="cs-dot" aria-hidden="true" /> : null}
      </ol>
    </div>
  );
  return (
    <figure className="cs-fig" aria-label={label}>
      {lane("was", before.k ?? "原来", before.steps)}
      {lane("now", after.k ?? "现在", after.steps)}
      <figcaption className="cs-point"><em>这个案例说明</em>{point}</figcaption>
    </figure>
  );
}

/* 侧注：政策依据、合规声明、口径说明——从叙事里拿出来单独放，不再当插入语 */
export function CaseNote({ children }: { children: React.ReactNode }) {
  return <div className="cf-note">{children}</div>;
}

export function CaseSection({ eyebrow, title, mist, children }: { eyebrow?: string; title: string; mist?: boolean; children: React.ReactNode }) {
  return (
    <section className={`cf-band${mist ? " mist" : ""}`}>
      <div className="wrap cf-sec">
        <div className="cf-sec-head">
          {eyebrow ? <span className="cf-eyebrow">{eyebrow}</span> : null}
          <h2 className="cf-h2">{title}</h2>
        </div>
        <div className="cf-sec-body">{children}</div>
      </div>
    </section>
  );
}

/* 结果一览：接入前 / 接入后 两列。
   只在**两侧都有真实数字或真实事实**时使用；凑不出对照就不要为了版式造表。

   两种行会自动区分排版（2026-07-25 视觉复验发现的问题）:
   - 数字行（如「24%」→「95%」）：大号数字右对齐，一眼可比。
   - 文字行（如「写在文件里」→「系统里可核对的计划与次数」）：正文号左对齐。
     短句用数字号右对齐时，窄屏会被挤成一字一行，完全读不了。 */
const isMetric = (s: string) => s.length <= 12 && /\d/.test(s);

export function CaseCompare({
  label = "关键指标",
  head = ["接入前", "接入后"],
  rows,
}: {
  label?: string;
  head?: [string, string];
  rows: { k: string; before: string; after: string }[];
}) {
  // 列宽必须整张表统一（含表头），否则数字行与文字行混排时列对不齐。
  // 只要有一行是文字，整张表就走文字列宽。
  const hasProse = rows.some((r) => !isMetric(r.before) || !isMetric(r.after));
  return (
    <div className={`cf-cmp${hasProse ? " has-prose" : ""}`} role="table"
         aria-label={`${head[0]}与${head[1]}对比`}>
      <div className="cf-cmp-row cf-cmp-head" role="row">
        <div className="cf-cmp-lab" role="columnheader">{label}</div>
        <div className="cf-cmp-trad" role="columnheader">{head[0]}</div>
        <div className="cf-cmp-aipm" role="columnheader">{head[1]}</div>
      </div>
      {rows.map((r) => {
        // 一行里只要有一侧是文字，整行就走文字排版，否则两列对不齐。
        const prose = !isMetric(r.before) || !isMetric(r.after);
        return (
          <div className={`cf-cmp-row${prose ? " cf-cmp-txt" : ""}`} role="row" key={r.k}>
            <div className="cf-cmp-lab" role="rowheader">{r.k}</div>
            {/* data-h：文字行在窄屏会竖排、列头被隐藏，靠它把「接入前 / 接入后」补回每一格 */}
            <div className="cf-cmp-trad" role="cell" data-h={head[0]}><b>{r.before}</b></div>
            <div className="cf-cmp-aipm" role="cell" data-h={head[1]}><b>{r.after}</b></div>
          </div>
        );
      })}
    </div>
  );
}

/* 客户原声。scope = 说话人的**可核验职责范围**（团队规模/覆盖范围/服务期）,
   用来回答读者的「这个人和我处境一样吗」。不编造年限职级，没有事实就不写。 */
export function CaseQuote({ children, by, scope }: { children: React.ReactNode; by: string; scope?: string }) {
  return (
    <section className="cf-core">
      <div className="wrap">
        <span className="cf-eyebrow on-dark">客户原声</span>
        <p className="cf-voice">{children}</p>
        <div className="cf-voice-by">— {by}</div>
        {scope ? <div className="cf-voice-scope">{scope}</div> : null}
      </div>
    </section>
  );
}

// 案例 → AI 物业服务工种页回链（内链导流：案例页把读者引向对应服务页）
const TRADE_LINKS: Record<string, { href: string; label: string }[]> = {
  "south-china-mixed-use-6-to-1": [
    { href: "/ai-service/facility", label: "AI 设施设备服务" },
    { href: "/cobuild", label: "政企共建人工智能产业" },
  ],
  "30w-park-ai-property-manager-robot": [
    { href: "/ai-service/cleaning", label: "AI 清洁服务" },
    { href: "/cobuild", label: "政企共建人工智能产业" },
  ],
  // 2026-12-07 GEO：补回工单页（原来只有工单页 → 本案例单向），名称对齐工具箱现行命名
  "property-group-chat-ai-service": [
    { href: "/ai-service/customer-service", label: "AI 客服管家" },
    { href: "/products/fmclaw/connectors/workorder", label: "物业工单系统" },
    { href: "/products/fmclaw/connectors/owner", label: "报事报修 · 业主小程序" },
  ],
  "property-group-auto-operation-report": [
    { href: "/products/fmclaw/ontology", label: "FM 数据本体" },
    { href: "/products/fmclaw/connectors", label: "第三方平台连接器" },
  ],
  "coworking-supplier-reconciliation": [{ href: "/ai-service/cleaning", label: "AI 清洁服务" }],
  "restroom-quality": [{ href: "/ai-service/cleaning", label: "AI 清洁服务" }],
  "fmclaw-equipment-inspection": [
    { href: "/ai-service/facility", label: "AI 设施设备服务" },
    { href: "/products/fmclaw/connectors/equipment", label: "设施设备管理系统" },
  ],
  "hq-campus-multi-vendor-inspection": [
    { href: "/products/fmclaw/connectors/equipment", label: "设施设备管理系统" },
    { href: "/solutions/owners", label: "楼宇业主与园区方案" },
  ],
  "intl-hospital-medical-grade-fm": [
    { href: "/ai-service/facility", label: "AI 设施设备服务" },
    { href: "/ai-service/cleaning", label: "AI 清洁服务" },
  ],
  "metro-3400-rooms-daily-inspection": [{ href: "/ai-service/facility", label: "AI 设施设备服务" }],
  "hazardous-area-dual-person-patrol": [{ href: "/ai-service/security", label: "AI 安保服务" }],
  "gigafactory-4-vendor-cleaning": [{ href: "/ai-service/cleaning", label: "AI 清洁服务" }],
  "campus-cctv-photo-ai-review": [
    { href: "/ai-service/security", label: "AI 安保服务" },
    { href: "/ai-service/facility", label: "AI 设施设备服务" },
  ],  "provincial-cultural-venue-smart-building": [
    { href: "/solutions/smart-building", label: "智能体楼宇" },
    { href: "/products/fmclaw/connectors/building", label: "楼宇自控连接器" },
  ],
};

// 案例 → 四个智能体群回链（2026-10-14）：每个案例指向它主要用到的智能体群，承接「怎么做到的」。
const SD = { href: "/solutions/service-design", label: "服务设计智能体群" };
const OP = { href: "/solutions/operations", label: "运营管理智能体群" };
const QA = { href: "/solutions/assessment", label: "质量评估智能体群" };
const RV = { href: "/solutions/optimization", label: "服务优化智能体群" };
const AGENT_LINKS: Record<string, { href: string; label: string }[]> = {
  "intl-hospital-medical-grade-fm": [SD, OP],
  "metro-3400-rooms-daily-inspection": [OP, QA],
  "hazardous-area-dual-person-patrol": [OP],
  "gigafactory-4-vendor-cleaning": [OP, RV],
  "south-china-mixed-use-6-to-1": [OP, QA],
  "30w-park-ai-property-manager-robot": [SD, OP],
  "property-group-chat-ai-service": [OP],
  "property-group-auto-operation-report": [RV],
  "coworking-supplier-reconciliation": [SD, RV],
  "restroom-quality": [OP, QA],
  "fmclaw-equipment-inspection": [QA, OP],
  "hq-campus-multi-vendor-inspection": [SD, QA],
  "campus-cctv-photo-ai-review": [QA],
  "provincial-cultural-venue-smart-building": [OP],
};

export default function CaseShell({ slug, children }: { slug: string; children: React.ReactNode }) {
  const c = getCase(slug);
  const g = groupOfCase(c);
  const related = getRelated(slug, 3);
  const trades = TRADE_LINKS[slug] || [];
  const agents = AGENT_LINKS[slug] || [];
  const pageUrl = `${SITE_URL}/cases/${c.slug}`;
  // 这个项目用到的系统：名称取自工具箱登记表，逐个链到系统页（系统页反向自动列出本案例）。
  const systems = c.systems
    .map((id) => SYSTEMS.find((x) => x.slug === id))
    .filter((x): x is (typeof SYSTEMS)[number] => Boolean(x));

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: c.seoTitle,
    description: c.metaDescription,
    image: `${SITE_URL}${c.cover}`,
    inLanguage: "zh-CN",
    author: { "@type": "Organization", name: "启盟科技" },
    publisher: {
      "@type": "Organization",
      name: "广州启盟信息科技有限公司",
      logo: { "@type": "ImageObject", url: `${SITE_URL}/logo-stalliance-clean.png` },
    },
    mainEntityOfPage: pageUrl,
    articleSection: g.crumb,
    about: [c.industry, ...c.lines, ...systems.map((x) => x.full)],
    mentions: systems.map((x) => ({ "@type": "SoftwareApplication", name: x.full, url: `${SITE_URL}${sysHref(x.slug)}` })),
    datePublished: c.datePublished,
    dateModified: c.dateModified,
  };
  const crumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "启盟科技", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "客户案例", item: `${SITE_URL}/cases` },
      { "@type": "ListItem", position: 3, name: g.crumb, item: `${SITE_URL}/cases#${g.anchor}` },
      { "@type": "ListItem", position: 4, name: c.title, item: pageUrl },
    ],
  };
  const faqLd = c.faq?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: c.faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }
    : null;

  return (
    <main className="casefx">
      <JsonLd data={faqLd ? [articleLd, crumbLd, faqLd] : [articleLd, crumbLd]} />

      {/* HERO：左文右图。封面是场景示意，不是证据，所以图注写明。 */}
      <section className="cf-hero">
        <div className="wrap cf-hero-top">
          <div className="cf-hero-grid">
            <div className="cf-hero-text">
              <span className="cf-crumb">
                <Link href="/cases">客户案例</Link><i>/</i><Link href={`/cases#${g.anchor}`}>{g.crumb}</Link>
              </span>
              <dl className="cf-facts">
                {[
                  { k: "业态", v: c.industry },
                  { k: "规模", v: c.scale },
                  { k: "地区", v: c.location },
                ].map((f) => (
                  <div className="cf-fact" key={f.k}>
                    <dt>{f.k}</dt>
                    <dd>{f.v}</dd>
                  </div>
                ))}
              </dl>
              <h1 className="cf-h1">{c.title}</h1>
              <p className="cf-lead">{c.summary}</p>
            </div>
            <figure className="cf-hero-media">
              <img src={c.cover} alt="" width={1120} height={630} fetchPriority="high" decoding="async" />
              <figcaption>场景示意</figcaption>
            </figure>
          </div>
          <div className="cf-metrics">
            {c.metrics.map((m) => (
              <div className="cf-metric" key={m.label}>
                <b>{m.value}</b><span>{m.label}</span>
              </div>
            ))}
          </div>
          {/* 页面上不放发布/更新日期（2026-08-07 用户裁定），日期只留在 JSON-LD。
              「采用产品」改为「用到的系统」（2026-12-13）：系统名称链到工具箱，读者能直接看这个系统做什么。 */}
          <div className="cf-sys">
            <span className="cf-sys-k">这个项目用到的系统</span>
            <ul>
              {systems.map((x) => (
                <li key={x.slug}><Link href={sysHref(x.slug)}>{x.name}</Link></li>
              ))}
            </ul>
            <span className="cf-sys-line">
              {c.lines.join(" · ")}
            </span>
          </div>
        </div>
      </section>

      {children}

      {/* 相关案例 — 排在 FAQ 之前：读完结果的人下一步想看的是「还有谁这么干」,
          而不是补充问答。FAQPage schema 不受渲染顺序影响。
          底色接在「结果」(mist)之后，所以这里走白底，保持斑马条纹不断。 */}
      <section className="cf-band">
        <div className="wrap">
          <h2 className="cf-h2">再看几个在运行的项目</h2>
          <div className="cf-related">
            {related.map((r) => (
              <Link className="cf-rcard" href={`/cases/${r.slug}`} key={r.slug}>
                <img className="cf-rimg" src={r.cover} alt="" width={1120} height={630} loading="lazy" decoding="async" />
                <div className="rmeta">{r.industry} · {r.location}</div>
                <h3>{r.title}</h3>
                <p>{r.lead}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA — 两扇门，轻重分明。
          2026-10：CTA 提到 FAQ 之前，转化路径为「结果 → 适用性 → 相关案例 → 预约」，
          FAQ 退到页尾作为参考资料（docs/CASES-AUDIT-2026-07-25 §2.4 建议）；FAQPage schema 不受渲染顺序影响。
          2026-08-16 GEO 周报复盘：案例页访问 +126.7% 但线索回落，看完落地证据的高意向
          读者，原来只有「加速营」这一扇活动导向的重门，意图不对位。现在重门换成
          「预约一对一演示」（直达联系表单并预填需求类型与来源案例），加速营降为轻门；
          两扇门都走 TrackedLink 埋点，百度统计事件里能回答「哪篇案例带来了咨询」。
          未到预约阶段的人仍有轻落点（留问题 / 电话）。 */}
      <section className="endcta">
        <div className="wrap">
          <h2 className="reveal">带你的难题来，<br />带一个 Agent 走</h2>
          <p className="reveal">从你的一个真实业务开始。</p>
          <div className="cta-row reveal">
            <div className="cta-btns">
              <TrackedLink
                href={`/contact?intent=demo&from=cases/${c.slug}`}
                action="book-demo"
                label={`cases/${c.slug}`}
                className="btn btn-primary"
              >
                预约一对一演示 <Arrow s={16} />
              </TrackedLink>
              <TrackedLink
                href="/workshop"
                action="book-workshop"
                label={`cases/${c.slug}`}
                className="btn btn-ghost"
              >
                预约 FMClaw™ 加速营
              </TrackedLink>
            </div>
            <span className="alt">
              还没到预约那一步？
              <TrackedLink
                href={`/contact?intent=ask&from=cases/${c.slug}`}
                action="contact-ask"
                label={`cases/${c.slug}`}
              >
                把你的场景写下来
              </TrackedLink>
              ，我们会认真读、尽快回，也可以直接打{" "}
              <a href="tel:02089853580">020-89853580</a>。
            </span>
            {trades.length > 0 && (
              <span className="alt">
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
            {agents.length > 0 && (
              <span className="alt">
                这个项目用到的智能体群：
                {agents.map((t, i) => (
                  <span key={t.href}>
                    {i > 0 && " · "}
                    <Link href={t.href}>{t.label}</Link>
                  </span>
                ))}
              </span>
            )}
          </div>
        </div>
      </section>
      {/* FAQ */}
      {c.faq?.length ? (
        <section className="cf-band mist cf-faqband">
          <div className="wrap cf-sec">
            <div className="cf-sec-head">
              <h2 className="cf-h2">关于这个案例，常被问到的</h2>
            </div>
            <div className="cf-faq-list cf-sec-body">
              {c.faq.map((f) => (
                <details className="cf-faq-item" key={f.q}>
                  <summary>{f.q}</summary>
                  <p className="cf-faq-a">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      ) : null}

    </main>
  );
}
