import type { MetadataRoute } from "next";
import { NEWS } from "./(site)/news/articles";
import { ARTICLES } from "./(site)/insights/articles";
import { ALL_CASES } from "./(site)/cases/cases";

// 运行时渲染：URL 用容器注入的 SITE_URL，按当前环境输出测试/生产域名。
export const dynamic = "force-dynamic";

const SITE_URL = process.env.SITE_URL || "https://www.aipm.cn";

// 站点主要可索引路由（与 lib/nav.ts 的页面保持一致）。新增页面时同步补充。
// 主要可索引路由（与 lib/nav.ts 保持一致）。新增页面时同步补充。
const ROUTES = [
  "/",
  "/ai-service",
  "/ai-service/delegated-operation",
  "/ai-service/cleaning",
  "/ai-service/facility",
  "/ai-service/security",
  "/ai-service/customer-service",
  "/agents",
  "/workshop",
  "/workshop/demo-day",
  "/workshop/bootcamp",
  "/workshop/competition",
  "/workshop/fde",
  "/cases",
  "/pricing",
  "/cobuild",
  "/partners",
  "/partners/delegated-operation",
  "/partners/delegated-operation/project",
  "/partners/smart-building",
  "/partners/program",
  "/partners/embodied-ai-data",
  "/contact",
  "/company",
  "/company/aipm-validation",
  "/company/master-plan",
  "/team",
  "/news",
  "/products/fmclaw",
  "/products/fmclaw/ontology",
  "/products/fmclaw/workflow-engine",
  "/products/fmclaw/connectors",
  "/products/fmclaw/connectors/owner",
  "/products/fmclaw/connectors/workorder",
  "/products/fmclaw/connectors/video",
  "/products/fmclaw/connectors/equipment",
  "/products/fmclaw/connectors/cleaning",
  "/products/fmclaw/connectors/billing",
  "/products/fmclaw/connectors/parking",
  "/products/fmclaw/connectors/access",
  "/products/fmclaw/connectors/building",
  "/products/fmclaw/connectors/sensing",
  "/products/fmclaw/connectors/patrol",
  "/products/fmclaw/connectors/fire-patrol",
  "/products/fmclaw/connectors/quality",
  "/products/fmclaw/connectors/workforce",
  "/products/fmclaw/connectors/reports",
  "/products/fmclaw/connectors/procurement",
  "/products/fmclaw/connectors/contracts",
  "/products/fmclaw/connectors/space",
  "/products/fmclaw/agent-runtime",
  "/products/fmclaw/compare",
  "/products/iot",
  "/products/robots",
  "/solutions",
  "/solutions/property-companies",
  "/solutions/owners",
  "/solutions/property-service-oversight",
  "/solutions/cost",
  "/solutions/quality",
  "/solutions/customer",
  "/solutions/subcontract",
  "/solutions/inspection",
  "/solutions/payroll",
  "/solutions/procurement",
  "/solutions/assessment",
  "/solutions/operations",
  "/solutions/optimization",
  "/solutions/service-design",
  "/solutions/vendor",
  "/solutions/ask-data",
  "/solutions/data-governance",
  "/solutions/smart-building",
  "/scenarios/utility-bill",
  "/scenarios/repair-bot",
  "/scenarios/exec-query",
  "/scenarios/reconciliation",
  "/scenarios/inspection",
  "/scenarios/dispatch",
  "/legal/privacy",
  "/legal/terms",
  "/legal/cookies",
];

// 主路由的最近实质更新日期（2026-12-08 补：原先主路由没有 lastmod）。改了页面正文就同步改这里。
const UPDATED: Record<string, string> = {
  "/": "2026-12-12",
  "/solutions": "2026-12-08",
  "/solutions/property-companies": "2026-12-13",
  "/solutions/owners": "2026-12-08",
  "/solutions/property-service-oversight": "2026-12-13",
  "/solutions/cost": "2026-12-13",
  "/solutions/quality": "2026-12-13",
  "/solutions/subcontract": "2026-12-08",
  "/solutions/ask-data": "2026-12-12",
  "/solutions/smart-building": "2026-12-08",
  "/products/fmclaw/connectors": "2026-12-13",
  "/products/fmclaw/connectors/owner": "2026-12-12",
  "/products/fmclaw/connectors/workorder": "2026-12-12",
  "/products/fmclaw/connectors/video": "2026-12-12",
  "/products/fmclaw/connectors/equipment": "2026-12-13",
  "/products/fmclaw/connectors/cleaning": "2026-12-13",
  "/products/fmclaw/connectors/billing": "2026-12-12",
  "/products/fmclaw/connectors/sensing": "2026-12-12",
  "/products/fmclaw/connectors/patrol": "2026-12-12",
  "/products/fmclaw/connectors/fire-patrol": "2026-12-12",
  "/products/fmclaw/connectors/quality": "2026-12-12",
  "/products/fmclaw/connectors/workforce": "2026-12-12",
  "/products/fmclaw/connectors/reports": "2026-12-12",
  "/products/fmclaw/connectors/procurement": "2026-12-12",
  "/products/fmclaw/connectors/contracts": "2026-12-12",
  "/products/fmclaw/connectors/space": "2026-12-13",
  "/solutions/inspection": "2026-12-13",
  "/products/fmclaw/connectors/access": "2026-12-12",
  "/products/fmclaw/connectors/parking": "2026-12-12",
  "/products/fmclaw/connectors/building": "2026-12-13",
  "/partners/smart-building": "2026-12-08",
  "/company": "2026-12-12",
  "/scenarios/reconciliation": "2026-12-08",
  "/scenarios/dispatch": "2026-12-08",
};

// 行业研究文章（GEO 重点内容，优先级更高）:直接读登记表，新增文章自动进 sitemap。
// (2026-08-07 改：手写数组导致新内容漏登记——新增视觉案例就漏了，改为从 cases.ts / articles.ts 自动生成)
// lastModified 取 updated || date（2026-10-12 补：原先文章没有 lastmod，新文章被爬虫当旧页，见 1012 诊断）。
const iso = (d: string) => d.replace(/\./g, "-");
const LATEST_INSIGHT = ARTICLES.map((a) => iso(a.updated || a.date)).sort().pop();
const INSIGHTS = [
  { path: "/insights", lastModified: LATEST_INSIGHT },
  ...ARTICLES.map((a) => ({ path: `/insights/${a.slug}`, lastModified: iso(a.updated || a.date) })),
];

// 客户案例（真实项目，GEO 重点）:直接读登记表，新增案例自动进 sitemap。
const CASES = ALL_CASES.map((c) => ({ path: `/cases/${c.slug}`, lastModified: c.dateModified }));

export default function sitemap(): MetadataRoute.Sitemap {
  const main = ROUTES.map((path) => ({
    url: `${SITE_URL}${path === "/" ? "" : path}`,
    ...(UPDATED[path] ? { lastModified: UPDATED[path] } : {}),
    changeFrequency: "monthly" as const,
    // 身份页与 SEO 主攻页优先级高于普通栏目页
    priority: path === "/" ? 1 : ["/solutions", "/solutions/property-companies", "/solutions/owners", "/solutions/property-service-oversight", "/products/fmclaw", "/products/fmclaw/connectors"].includes(path) ? 0.9 : 0.7,
  }));
  const insights = INSIGHTS.map(({ path, lastModified }) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));
  const cases = CASES.map(({ path, lastModified }) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));
  // 新闻正文页：直接读登记表，新增新闻自动进 sitemap
  const news = NEWS.map((n) => ({
    url: `${SITE_URL}/news/${n.slug}`,
    lastModified: n.date,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));
  return [...main, ...insights, ...cases, ...news];
}
