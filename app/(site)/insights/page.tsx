import Link from "next/link";
import "./page.css";
import PostList from "./_PostList";
import { ARTICLES, THEMES, THEME_DESC, TOPIC_PILLAR, TOPIC_ID, articlesOf, topicHref, getArticle } from "./articles";
import { pageMetadata } from "@/lib/pageMetadata";

// 2026-12-31 栏目改名「知识中心」（原「行业研究」），网址 /insights 不变。
// 目录页由「按时间排」改为「按主题排」：每个主题一块，总纲页 + 常读文章 + 查看全部；最新发布缩成一条。
export const metadata = pageMetadata("/insights", {
  title: "知识中心 · 物业与楼宇的 AI 问答和做法 | 启盟科技",
  description:
    "启盟科技知识中心，按六个主题整理物业与楼宇运营的常见问题：智能体楼宇、AI 产品与选型、现场管理（保洁、安保、巡检、停车）、经营与数据（收缴率、人力成本、问数）、委托管理与 OBC、观点与研究。每篇先给结论，再给做法和出处。",
});

const Arrow = ({ s = 15 }: { s?: number }) => (
  <svg className="ar" width={s} height={s} viewBox="0 0 16 16">
    <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function Page() {
  // 最新发布：按发布或实质更新日期取最近 3 篇，只占一条
  const fresh = (a: (typeof ARTICLES)[number]) => a.updated || a.date;
  const latest = [...ARTICLES].sort((a, b) => fresh(b).localeCompare(fresh(a)) || a.date.localeCompare(b.date)).slice(0, 3);

  return (
    <main className="solis">
      {/* HERO */}
      <section className="is-hero">
        <div className="is-grid" aria-hidden="true" />
        <div className="wrap is-hero-top">
          <span className="is-kicker">
            知识中心<i>/</i>{ARTICLES.length} 篇文章
          </span>
          <h1 className="is-h1">
            物业与楼宇的 AI 问题，<span className="grad">按主题找答案</span>
          </h1>
          <p className="is-lead">
            每篇回答一个具体问题：<b>先给结论</b>，再给做法、判断标准和出处。
          </p>
          <div className="is-proof">
            {THEMES.map((t, i) => (
              <span key={t} style={{ display: "contents" }}>
                {i > 0 && <span className="sep" />}
                <a href={`#topic-${TOPIC_ID[t]}`}><b>{t}</b></a>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 最新发布（一条） */}
      <section className="is-latest" aria-label="最新发布">
        <div className="wrap is-latest-row">
          <span className="is-latest-k">最新发布</span>
          {latest.map((a) => (
            <Link key={a.slug} className="is-latest-item" href={`/insights/${a.slug}`}>
              <span className="is-latest-t">{a.theme}</span>
              <span className="is-latest-h">{a.title}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* 按主题 */}
      {THEMES.map((t, ti) => {
        const all = articlesOf(t);
        const pSlug = TOPIC_PILLAR[t];
        const pillar = pSlug ? getArticle(pSlug) : null;
        const picks = all.filter((a) => a.slug !== pSlug).slice(0, pillar ? 5 : 6);
        return (
          <section className={`is-band is-topic${ti % 2 ? " mist" : ""}`} id={`topic-${TOPIC_ID[t]}`} key={t}>
            <div className="wrap">
              <span className="is-eyebrow">{all.length} 篇</span>
              <h2 className="is-h2">{t}</h2>
              <p className="is-sub">{THEME_DESC[t]}</p>
              <div className={`is-topic-grid${pillar ? "" : " no-pillar"}`}>
                {pillar ? (
                  <Link className="is-pillar" href={`/insights/${pillar.slug}`}>
                    {pillar.cover ? (
                      <span className="is-pillar-img" aria-hidden="true"><img src={pillar.cover} alt="" loading="lazy" /></span>
                    ) : null}
                    <span className="is-pillar-body">
                      <span className="is-pillar-k">从这篇读起</span>
                      <span className="is-pillar-h">{pillar.title}</span>
                      <span className="is-pillar-d">{pillar.desc}</span>
                    </span>
                  </Link>
                ) : null}
                <ul className="is-topic-list">
                  {picks.map((a) => (
                    <li key={a.slug}>
                      <Link href={`/insights/${a.slug}`}>{a.title} <Arrow s={13} /></Link>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="is-topic-more"><a href={topicHref(t)}>查看「{t}」全部 {all.length} 篇 <Arrow s={13} /></a></p>
            </div>
          </section>
        );
      })}

      {/* 全部文章（标签可筛选） */}
      <section className="is-band mist" id="all">
        <div className="wrap">
          <span className="is-eyebrow">全部文章</span>
          <PostList />
        </div>
      </section>

      {/* CTA */}
      <section className="endcta">
        <div className="wrap">
          <h2 className="reveal">没找到你的问题，<br />可以直接来问</h2>
          <p className="reveal">带一个正在处理的具体问题来，我们按真实项目的做法回答。</p>
          <div className="cta-row reveal">
            <Link href="/contact?intent=ask&from=insights" className="btn btn-primary">提一个问题 <Arrow s={16} /></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
