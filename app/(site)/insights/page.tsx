import Link from "next/link";
import "./page.css";
import { ARTICLES, THEMES, THEME_DESC, TOPIC_PILLAR, TOPIC_ID, LEGACY_TOPIC, articlesOf, getArticle } from "./articles";
import { KnowledgeSearch, TopicJump } from "./_KnowledgeClient";
import { pageMetadata } from "@/lib/pageMetadata";

// 2026-12-31 知识中心首页视觉升级（docs/INSIGHTS-KNOWLEDGE-CENTER-1231.md §五）。
// 结构：标题 + 搜索 → 6 张主题卡 → 从这几篇读起（5 篇总纲）→ 最新发布 3 篇 → 全部文章（按主题分组的纯标题索引）。
// 网址不变；75 篇链接全部留在页面上（索引区），供搜索引擎抓取。旧的 /insights?topic= 链接由 TopicJump 跳到对应分组。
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

// 主题卡上的代表问题只取问句部分，卡片更整齐
const short = (t: string) => (t.includes("？") ? t.slice(0, t.indexOf("？") + 1) : t);

export default function Page() {
  const fresh = (a: (typeof ARTICLES)[number]) => a.updated || a.date;
  const latest = [...ARTICLES].sort((a, b) => fresh(b).localeCompare(fresh(a)) || a.date.localeCompare(b.date)).slice(0, 3);
  const pillars = THEMES.filter((t) => TOPIC_PILLAR[t]).map((t) => ({ t, a: getArticle(TOPIC_PILLAR[t]!) }));
  const searchItems = ARTICLES.map((a) => ({ slug: a.slug, title: a.title, desc: a.desc, theme: a.theme }));

  return (
    <main className="kc">
      <TopicJump ids={TOPIC_ID} legacy={LEGACY_TOPIC} />

      {/* 标题 + 搜索 */}
      <section className="kc-hero">
        <div className="kc-grid" aria-hidden="true" />
        <div className="wrap kc-hero-in">
          <h1 className="kc-h1">知识中心</h1>
          <p className="kc-lead">物业与楼宇运营里的 AI 问题，每篇先给结论，再给做法和出处。</p>
          <KnowledgeSearch items={searchItems} />
          <p className="kc-meta">{ARTICLES.length} 篇文章 · {THEMES.length} 个主题</p>
        </div>
      </section>

      {/* 主题目录 */}
      <section className="kc-sec" aria-labelledby="kc-topics">
        <div className="wrap">
          <h2 className="kc-h2" id="kc-topics">按主题找</h2>
          <div className="kc-topics">
            {THEMES.map((t) => {
              const all = articlesOf(t);
              const p = TOPIC_PILLAR[t];
              const picks = all.filter((a) => a.slug !== p).slice(0, 3);
              const id = TOPIC_ID[t];
              return (
                <article className="kc-topic" id={`topic-${id}`} key={t}>
                  <div className="kc-topic-head">
                    <h3>{t}</h3>
                    <span className="kc-count">{all.length} 篇</span>
                  </div>
                  <p className="kc-topic-desc">{THEME_DESC[t]}</p>
                  <ul className="kc-topic-qs">
                    {picks.map((a) => (
                      <li key={a.slug}><Link href={`/insights/${a.slug}`}>{short(a.title)}</Link></li>
                    ))}
                  </ul>
                  <a className="kc-more" href={`#all-${id}`}>全部 {all.length} 篇 <Arrow s={13} /></a>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 从这几篇读起 */}
      <section className="kc-sec kc-mist" aria-labelledby="kc-start">
        <div className="wrap">
          <h2 className="kc-h2" id="kc-start">从这几篇读起</h2>
          <p className="kc-sub">每个主题的总纲，读完一篇就能看清这个主题有哪些问题、各自怎么做。</p>
          <div className="kc-pillars">
            {pillars.map(({ t, a }) => (
              <Link className="kc-pillar" href={`/insights/${a.slug}`} key={a.slug}>
                <span className="kc-pillar-img" aria-hidden="true">
                  {a.cover ? <img src={a.cover} alt="" loading="lazy" /> : null}
                </span>
                <span className="kc-pillar-body">
                  <span className="kc-tag">{t}</span>
                  <span className="kc-pillar-h">{a.title}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 最新发布 */}
      <section className="kc-sec kc-sec-tight" aria-labelledby="kc-new">
        <div className="wrap">
          <h2 className="kc-h2" id="kc-new">最新发布</h2>
          <div className="kc-latest">
            {latest.map((a) => (
              <Link className="kc-new" href={`/insights/${a.slug}`} key={a.slug}>
                <span className="kc-tag">{a.theme}</span>
                <span className="kc-new-h">{a.title}</span>
                <span className="kc-new-m">{fresh(a)} · {a.read}阅读</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 全部文章：按主题分组的纯标题索引 */}
      <section className="kc-sec kc-mist" id="all" aria-labelledby="kc-all">
        <div className="wrap">
          <h2 className="kc-h2" id="kc-all">全部文章</h2>
          <div className="kc-index">
            {THEMES.map((t) => {
              const p = TOPIC_PILLAR[t];
              const all = articlesOf(t).sort((x, y) => (x.slug === p ? -1 : y.slug === p ? 1 : 0));
              return (
                <div className="kc-group" id={`all-${TOPIC_ID[t]}`} key={t}>
                  <h3>{t}<span className="kc-count">{all.length} 篇</span></h3>
                  <ul>
                    {all.map((a) => (
                      <li key={a.slug} className={a.slug === p ? "is-pillar" : undefined}>
                        <Link href={`/insights/${a.slug}`}>{a.title}</Link>
                        {a.slug === p ? <span className="kc-badge">总纲</span> : null}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="kc-cta">
        <div className="wrap kc-cta-in">
          <div>
            <h2>没找到你的问题，可以直接来问</h2>
            <p>带一个正在处理的具体问题来，我们按真实项目的做法回答。</p>
          </div>
          <Link href="/contact?intent=ask&from=insights" className="btn btn-primary">提一个问题 <Arrow s={15} /></Link>
        </div>
      </section>
    </main>
  );
}
