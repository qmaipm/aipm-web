"use client";
// 知识中心首页的两个小交互：
// 1) KnowledgeSearch：按标题、摘要、主题在页面内搜索，下拉显示前 8 条，不发请求、不产生新网址。
// 2) TopicJump：兼容 /insights?topic=主题名（含 2026-12-31 前的旧主题名），打开后滚动到对应主题区块并展开「其余文章」。
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";

export type SearchItem = { slug: string; title: string; desc: string; theme: string };

export function KnowledgeSearch({ items }: { items: SearchItem[] }) {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  const hits = useMemo(() => {
    const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) return [];
    return items.filter((a) => {
      const hay = `${a.title} ${a.desc} ${a.theme}`.toLowerCase();
      return words.every((w) => hay.includes(w));
    });
  }, [q, items]);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (box.current && !box.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  return (
    <div className="kc-search" ref={box}>
      <svg className="kc-search-ic" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M20 20l-3.5-3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <input
        type="search"
        value={q}
        placeholder="搜索问题，例如：收缴率、巡更、智能体楼宇"
        aria-label="搜索知识中心文章"
        onChange={(e) => { setQ(e.target.value); setOpen(true); }}
        onFocus={() => setOpen(true)}
        onKeyDown={(e) => { if (e.key === "Escape") setOpen(false); }}
      />
      {open && q.trim() ? (
        <div className="kc-search-pop" role="listbox">
          {hits.length ? (
            <>
              {hits.slice(0, 8).map((a) => (
                <Link key={a.slug} className="kc-search-hit" href={`/insights/${a.slug}`} role="option" aria-selected="false">
                  <span className="t">{a.theme}</span>
                  <span className="h">{a.title}</span>
                </Link>
              ))}
              <div className="kc-search-foot">
                {hits.length > 8 ? `共 ${hits.length} 篇，显示前 8 篇。换个更具体的词试试。` : `共 ${hits.length} 篇`}
              </div>
            </>
          ) : (
            <div className="kc-search-foot">没有找到相关文章。可以换个说法，或直接来问。</div>
          )}
        </div>
      ) : null}
    </div>
  );
}

export function TopicJump({ ids, legacy }: { ids: Record<string, string>; legacy: Record<string, string> }) {
  useEffect(() => {
    const raw = new URLSearchParams(window.location.search).get("topic");
    if (!raw) return;
    const t = legacy[raw] || raw;
    const id = ids[t];
    if (!id) return;
    const sec = document.getElementById(`topic-${id}`);
    if (!sec) return;
    const rest = sec.querySelector("details");
    if (rest) rest.open = true;
    requestAnimationFrame(() => sec.scrollIntoView({ block: "start" }));
  }, [ids, legacy]);
  return null;
}
