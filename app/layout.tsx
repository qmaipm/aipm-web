import type { Metadata, Viewport } from "next";
import JsonLd from "@/components/JsonLd";
import BaiduAnalytics from "@/components/BaiduAnalytics";
import { FMCLAW_URL } from "@/lib/nav";

// 运行时渲染：让 metadataBase(OG / canonical 绝对地址)按容器注入的 SITE_URL 取值，
// 测试站显示测试域名、生产站显示生产域名，单镜像适配两套环境。
export const dynamic = "force-dynamic";

// 站点对外地址（用于 OG / canonical 等绝对地址）。由容器环境变量注入，默认生产域名。
const SITE_URL = process.env.SITE_URL || "https://www.aipm.cn";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "启盟科技 FMClaw™｜AI 物业管理系统 · 智能体楼宇",
  description:
    "楼宇与设施管理，正在被 AI 重写。FMClaw™ 把 AI 接入日常运营。带着你的一个真实业务，在 FMClaw™ 加速营里用 1–3 天把它跑通。",
  keywords: [
    "物业 AI",
    "物业管理 AI",
    "AI 物业管理平台",
    "物业智能体",
    "设施管理",
    "FM",
    "物业大模型",
    "物业 AI 智能体",
    "物业降本增效",
    "数字员工",
    "数字劳动力",
    "OBC 成果导向合约",
    "设备智能巡检",
    "FMClaw",
    "启盟科技",
    "爱物管",
  ],
  openGraph: {
    type: "website",
    locale: "zh_CN",
    siteName: "启盟科技 FMClaw™",
    url: SITE_URL,
  },
  // 站长平台所有权验证（百度搜索资源平台 / Bing Webmaster / Google Search Console）
  verification: {
    google: "Ei8C1GcLjRnZsAikJlrct0xmWSg7yo__vkSNAEVqmvw",
    other: {
      "baidu-site-verification": "codeva-GDMLfeGWcL",
      "msvalidate.01": "906A1B0D178FBC7293830791D6B22B6F",
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

// 站点级结构化数据：组织 + 站点（供搜索引擎与 AI 生成引擎识别与引用）
const ORG_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "启盟科技",
  legalName: "广州启盟科技有限公司",
  alternateName: ["爱物管", "Stalliance", "AIPM"],
  url: SITE_URL,
  logo: `${SITE_URL}/logo-stalliance-clean.png`,
  sameAs: [FMCLAW_URL],
  description: "面向楼宇与设施管理（FM）的 AI 公司。从物业管理起步，正在把能力用到整栋楼的运营，也就是智能体楼宇（Agentic Building）。自研 AI 物业管理系统 FMClaw™（产品地址 www.fmclaw.cn），覆盖物业公司运营、业主监督考核与智能体楼宇。",
  address: { "@type": "PostalAddress", addressLocality: "广州", addressRegion: "广东", addressCountry: "CN" },
  contactPoint: { "@type": "ContactPoint", contactType: "sales", telephone: "+86-20-89853580", email: "liuziwen@aipm.cn", areaServed: "CN", availableLanguage: "zh-CN" },
  knowsAbout: ["智能体楼宇（Agentic Building）", "AI 物业管理系统", "物业智能体", "智慧楼宇运营", "物业服务监督与考核", "设施管理"],
  foundingDate: "2017",
  slogan: "让智能走进物理世界",
  award: [
    "广州市人工智能百强企业（广州市工业和信息化局认可）",
    "NVIDIA Inception 全球 AI 加速营成员",
    "国家高新技术企业",
  ],
  subOrganization: {
    "@type": "Organization",
    name: "爱物管",
    description: "启盟科技自营的物业公司，AI 物业服务的履约交付主体。",
  },
};
const SITE_LD = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "启盟科技 FMClaw™",
  url: SITE_URL,
  inLanguage: "zh-CN",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body className="antialiased">
        {/* 无 JS 降级：.reveal 依赖 JS 加 .in 才显形，无 JS 时直接显示全部内容 */}
        <noscript>
          <style>{`.reveal{opacity:1 !important;transform:none !important}`}</style>
        </noscript>
        <JsonLd data={[ORG_LD, SITE_LD]} />
        {process.env.SITE_ENV === "production" && <BaiduAnalytics />}
        {children}
      </body>
    </html>
  );
}
