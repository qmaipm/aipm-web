import Link from "next/link";
import Image from "next/image";
import "./page.css";
import { ARTICLES, THEMES, THEME_DESC, TOPIC_PILLAR, TOPIC_ID, LEGACY_TOPIC, articlesOf, type Article } from "./articles";
import { KnowledgeSearch, TopicJump } from "./_KnowledgeClient";
import { pageMetadata } from "@/lib/pageMetadata";

// 2026-12-31 知识中心首页第三版（管理者否掉了第二版的纯标题索引）。版式向 /cases 看齐：
// 照片暗场 hero（标题 + 搜索 + 主题入口）→ 6 个主题区块（总纲大卡 + 3 张封面卡 + 「展开其余 N 篇」缩略图列表）→ CTA。
// 全页只有 hero 一处暗场；主题区块白 / 雾灰交替。77 篇链接全部在 DOM 里（其余文章收在 <details> 中，供搜索引擎抓取）。
// 旧的 /insights?topic= 链接由 TopicJump 跳到对应主题区块并展开其余文章。
export const metadata = pageMetadata("/insights", {
  title: "知识中心 · 物业与楼宇的 AI 问答和做法 | 启盟科技",
  description:
    "启盟科技知识中心，按六个主题整理物业与楼宇运营的常见问题：智能体楼宇、AI 产品与选型、现场管理（保洁、安保、巡检、停车）、经营与数据（收缴率、人力成本、问数）、委托管理与 OBC、观点与研究。每篇先给结论，再给做法和出处。",
});

const Arrow = ({ s = 14 }: { s?: number }) => (
  <svg className="ar" width={s} height={s} viewBox="0 0 16 16" aria-hidden="true">
    <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const fresh = (a: Article) => a.updated || a.date;
const toTime = (d: string) => new Date(d.replace(/\./g, "-")).getTime();
const LATEST = Math.max(...ARTICLES.map((a) => toTime(fresh(a))));
// 最近 10 天内发布或实质更新的文章标「新」
const isNew = (a: Article) => LATEST - toTime(fresh(a)) <= 10 * 86400000;

function Meta({ a }: { a: Article }) {
  return (
    <>
      {isNew(a) ? <b className="kc-new">新</b> : null}
      {fresh(a)} · {a.read}
    </>
  );
}

function Card({ a }: { a: Article }) {
  return (
    <Link className="kc-card" href={`/insights/${a.slug}`}>
      <span className="kc-card-img" aria-hidden="true">
        {a.cover ? <Image src={a.cover} alt="" fill sizes="(max-width: 760px) 100vw, 360px" /> : null}
      </span>
      <span className="kc-card-body">
        <span className="kc-card-meta"><Meta a={a} /></span>
        <span className="kc-card-h">{a.title}</span>
        <span className="kc-card-d">{a.desc}</span>
      </span>
    </Link>
  );
}

export default function Page() {
  const searchItems = ARTICLES.map((a) => ({ slug: a.slug, title: a.title, desc: a.desc, theme: a.theme }));

  return (
    <main className="kc">
      <TopicJump ids={TOPIC_ID} legacy={LEGACY_TOPIC} />

      {/* 照片暗场 hero */}
      <section className="kc-hero">
        <div className="kc-hero-bg" aria-hidden="true" />
        <div className="wrap kc-hero-in">
          <span className="kc-kicker"><Link href="/">启盟科技</Link><i>/</i>知识中心</span>
          <h1 className="kc-h1">每篇回答一个问题，<br /><span className="grad">先给结论，再给做法</span></h1>
          <p className="kc-hero-lead">{ARTICLES.length} 篇文章，按 {THEMES.length} 个主题整理，讲物业与楼宇运营里的 AI 怎么用。</p>
          <KnowledgeSearch items={searchItems} />
          <nav className="kc-entry" aria-label="按主题找">
            <span className="kc-entry-q">按主题找</span>
            <ul>
              {THEMES.map((t) => (
                <li key={t}>
                  <a href={`#topic-${TOPIC_ID[t]}`}>{t}<span>{articlesOf(t).length}</span></a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      {/* 主题区块 */}
      {THEMES.map((t, i) => {
        const pSlug = TOPIC_PILLAR[t];
        const sorted = articlesOf(t).sort((x, y) => toTime(fresh(y)) - toTime(fresh(x)));
        const lead = (pSlug && sorted.find((a) => a.slug === pSlug)) || sorted[0];
        const others = sorted.filter((a) => a.slug !== lead.slug);
        const top = others.slice(0, 3);
        const rest = others.slice(3);
        return (
          <section className={`kc-sec${i % 2 ? " kc-mist" : ""}`} id={`topic-${TOPIC_ID[t]}`} key={t} aria-labelledby={`h-${TOPIC_ID[t]}`}>
            <div className="wrap">
              <div className="kc-head">
                <span className="kc-eyebrow">{String(i + 1).padStart(2, "0")}<i />{sorted.length} 篇</span>
                <h2 className="kc-h2" id={`h-${TOPIC_ID[t]}`}>{t}</h2>
                <p className="kc-desc">{THEME_DESC[t]}</p>
              </div>

              <div className="kc-feat">
                <Link className="kc-lead" href={`/insights/${lead.slug}`}>
                  <span className="kc-lead-img" aria-hidden="true">
                    {lead.cover ? <Image src={lead.cover} alt="" fill sizes="(max-width: 860px) 100vw, 620px" priority={i === 0} /> : null}
                  </span>
                  <span className="kc-lead-body">
                    <span className="kc-lead-k">{pSlug ? "从这篇读起" : "新近发布"}</span>
                    <span className="kc-lead-h">{lead.title}</span>
                    <span className="kc-lead-d">{lead.desc}</span>
                    <span className="kc-lead-m"><Meta a={lead} /> 阅读 <Arrow s={13} /></span>
                  </span>
                </Link>
                {top.map((a) => <Card a={a} key={a.slug} />)}
              </div>

              {rest.length > 0 ? (
                <details className="kc-rest">
                  <summary>展开其余 {rest.length} 篇</summary>
                  <ul className="kc-rest-grid">
                    {rest.map((a) => (
                      <li key={a.slug}>
                        <Link className="kc-row" href={`/insights/${a.slug}`}>
                          <span className="kc-row-img" aria-hidden="true">
                            {a.cover ? <Image src={a.cover} alt="" fill sizes="120px" /> : null}
                          </span>
                          <span className="kc-row-body">
                            <span className="kc-row-h">{a.title}</span>
                            <span className="kc-row-m"><Meta a={a} /></span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </details>
              ) : null}
            </div>
          </section>
        );
      })}

      {/* CTA */}
      <section className={`endcta kc-end${THEMES.length % 2 ? " kc-mist" : ""}`}>
        <div className="wrap">
          <p className="kc-end-k">没找到答案</p>
          <h2>带一个具体问题来，<br />我们按真实项目回答</h2>
          <p>正在处理的事，写清场景和卡在哪一步就行。</p>
          <div className="cta-row">
            <div className="cta-btns">
              <Link href="/contact?intent=ask&from=insights" className="btn btn-primary">提一个问题 <Arrow s={16} /></Link>
              <Link href="/cases" className="btn btn-ghost">先看客户案例</Link>
            </div>
            <span className="alt">
              也可以直接打 <a href="tel:02089853580">020-89853580</a>，我们会认真读、尽快回。
            </span>
          </div>
        </div>
      </section>
    </main>
  );
}
