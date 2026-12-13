import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Docker 部署:产出自包含的 .next/standalone(含最小 node_modules + server.js)
  output: "standalone",
  // Dynamic private intake paths must never pull local records or credentials into the image.
  outputFileTracingExcludes: {
    "/*": ["./.git/**/*", "./.env*", "./tmp/**/*", "./.project-intake/**/*", "./.data/**/*", "./docs/**/*", "./skills/**/*"],
  },
  // 伙伴板块路由重命名(2026-07):旧路径 308 到新路径,保住已被抓取的收录与外链
  // /partners/channel → /partners/reseller → /partners/program 两代旧路径均直接指向最终 URL
  async redirects() {
    return [
      // 2026-12-13 价格页下线：旧地址统一跳到联系页（预选「获取报价」），保住已收录与外链的访客
      { source: "/pricing", destination: "/contact?intent=quote&from=pricing", permanent: true },
      // 2026-12-07：智能体园区伙伴 → 智慧楼宇 AI 伙伴（主词改为有真实搜索量的「智慧楼宇」），两代旧路径直指最终 URL
      { source: "/partners/building", destination: "/partners/smart-building", permanent: true },
      { source: "/partners/agent-park", destination: "/partners/smart-building", permanent: true },
      // 第三方平台 AI 协同已并入工具箱页（2026-07）：内容整体迁移，保住收录与外链
      { source: "/products/collaboration", destination: "/products/fmclaw/connectors", permanent: true },
      { source: "/partners/channel", destination: "/partners/program", permanent: true },
      { source: "/partners/reseller", destination: "/partners/program", permanent: true },
      // 案例 v2 重写版已合并回正式页（2026-07）：删除重复页，避免同内容双 URL
      { source: "/cases/property-group-chat-ai-service-v2", destination: "/cases/property-group-chat-ai-service", permanent: true },
      // 旗舰样板（爱物管自营验证）迁至公司板块（2026-07）：案例区只保留客户项目
      { source: "/cases/aipm-property-ai-transformation", destination: "/company/aipm-validation", permanent: true },
    ];
  },
};

export default nextConfig;
