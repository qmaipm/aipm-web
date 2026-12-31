// 全站导航与路由配置（锁定结构 A9）。第二期未建页面暂指向最近的核心页。

// 核心产品 FMClaw 的独立产品域名（登录/进入产品）。域名切换时只改这一处。
export const FMCLAW_URL = "https://www.fmclaw.cn";

export type DropItem = { label: string; href: string; small?: string; links?: { label: string; href: string }[] };
export type DropGroup = { heading?: string; items: DropItem[] };
export type MenuItem = {
  label: string;
  href?: string;
  groups?: DropGroup[];
  minWidth?: number;
  // 多列下拉：首个无标题分组（总览）与末尾分组（查看全部）横跨整行，中间 cols 个分组并排
  cols?: number;
};

export const MENU: MenuItem[] = [
  {
    label: "产品",
    minWidth: 360,
    groups: [
      {
        heading: "FMClaw™ 智能体平台",
        items: [
          { label: "AI 物业经理 · FMClaw™", href: "/products/fmclaw", small: "让项目的管理工作自己运转" },
          { label: "项目大脑", href: "/products/fmclaw/ontology", small: "行业数据本体 · 国内首个物业行业模型" },
          { label: "工作流引擎", href: "/products/fmclaw/workflow-engine", small: "让项目管理工作自动跑完" },
          {
            label: "工具箱 · 楼宇与物业系统", href: "/products/fmclaw/connectors",
            links: [
              // 2026-12-12 二改（用户批准）：下拉太长，只放搜索量最高的 7 个系统，其余进「更多」（工具箱总览，按四组列全）。
              // 排序依据搜索意图：工单 > 楼宇自控 > 设备管理 > 视频监控 > 保洁管理 > 收费 > 停车 > 门禁访客。
              // 2026-12-13 四改：加「设备管理」（设备巡检系统、维保管理系统联想以找软件为主），下拉 8 项 +「更多」。
              // 2026-12-13：名称改「楼宇与物业系统」（总页已拆两类）；保洁管理进下拉（百度联想采购意图明显），消防巡查联想以记录表模板为主，移入「更多」。
              { label: "工单系统", href: "/products/fmclaw/connectors/workorder" },
              { label: "楼宇自控", href: "/products/fmclaw/connectors/building" },
              { label: "设备管理", href: "/products/fmclaw/connectors/equipment" },
              { label: "视频监控", href: "/products/fmclaw/connectors/video" },
              { label: "保洁管理", href: "/products/fmclaw/connectors/cleaning" },
              { label: "收费", href: "/products/fmclaw/connectors/billing" },
              { label: "停车", href: "/products/fmclaw/connectors/parking" },
              { label: "门禁访客", href: "/products/fmclaw/connectors/access" },
              { label: "更多 18 个系统 →", href: "/products/fmclaw/connectors" },
            ],
          },
          { label: "控制台", href: "/products/fmclaw/agent-runtime", small: "权限、运行、审计与人工接管" },
        ],
      },
      {
        heading: "IoT 与机器人",
        items: [
          { label: "IoT 物理世界感知", href: "/products/iot", small: "让现场状态成为 AI 可用的数据" },
          { label: "机器人与智能装备", href: "/products/robots", small: "把管理指令转化为现场执行" },
        ],
      },
    ],
  },
  {
    label: "智能体解决方案",
    href: "/agents",
    minWidth: 900,
    cols: 3,
    // 2026-12-07：按身份重排（docs/SOLUTIONS-ARCHITECTURE-PLAN.md §四，管理者已确认）。
    // 顶部名称与链接不变；中间三列：企业转型（给一把手）/ 物业公司 · 设施服务商 / 楼宇业主 · 园区运营方。
    // 部门用 DropItem.links 下挂系统与方案；四个智能体群挪进物业公司身份页。
    groups: [
      {
        items: [
          { label: "智能体解决方案（总览）", href: "/solutions", small: "按企业转型、物业公司、楼宇业主三种入口找" },
        ],
      },
      {
        heading: "企业转型",
        items: [
          { label: "降本增效与人员成本", href: "/solutions/cost", small: "编制、排班、考勤、算薪一条线" },
          { label: "服务品质管理", href: "/solutions/quality", small: "定标准、管执行、评质量、做优化" },
          { label: "管理流程自动化", href: "/products/fmclaw/workflow-engine", small: "跨部门流程交给工作流引擎" },
          { label: "供应商与分包管理", href: "/solutions/subcontract", small: "按合同核量、对账、结算" },
          { label: "先用一场 Demo Day 验证 →", href: "/workshop/demo-day" },
        ],
      },
      {
        heading: "物业公司 · 设施服务商",
        items: [
          { label: "物业公司怎么用（总览）", href: "/solutions/property-companies" },
          { label: "客服部", href: "/solutions/property-companies#customer", links: [
            { label: "报事报修与投诉", href: "/solutions/customer" },
            { label: "工单系统", href: "/products/fmclaw/connectors/workorder" },
            { label: "业主小程序", href: "/products/fmclaw/connectors/owner" },
          ] },
          { label: "工程部", href: "/solutions/property-companies#engineering", links: [
            { label: "设施设备管理", href: "/products/fmclaw/connectors/equipment" },
            { label: "楼宇自控", href: "/products/fmclaw/connectors/building" },
            { label: "设备巡检", href: "/solutions/inspection" },
          ] },
          { label: "秩序维护部", href: "/solutions/property-companies#security", links: [
            { label: "视频监控", href: "/products/fmclaw/connectors/video" },
            { label: "巡更", href: "/products/fmclaw/connectors/patrol" },
            { label: "消防巡查", href: "/products/fmclaw/connectors/fire-patrol" },
            { label: "门禁", href: "/products/fmclaw/connectors/access" },
            { label: "停车", href: "/products/fmclaw/connectors/parking" },
          ] },
          { label: "环境部", href: "/solutions/property-companies#environment", links: [
            { label: "保洁管理", href: "/products/fmclaw/connectors/cleaning" },
            { label: "服务感知", href: "/products/fmclaw/connectors/sensing" },
            { label: "质量评估智能体群", href: "/solutions/assessment" },
          ] },
          { label: "品质部", href: "/solutions/property-companies#quality", links: [
            { label: "品质巡查与飞行检查", href: "/products/fmclaw/connectors/quality" },
          ] },
          { label: "财务与经营部", href: "/solutions/property-companies#finance", links: [
            { label: "收费", href: "/products/fmclaw/connectors/billing" },
            { label: "合同结算", href: "/products/fmclaw/connectors/contracts" },
            { label: "采购", href: "/solutions/procurement" },
          ] },
          { label: "人力行政", href: "/solutions/property-companies#hr", links: [
            { label: "考勤排班", href: "/products/fmclaw/connectors/workforce" },
            { label: "人员薪酬", href: "/solutions/payroll" },
          ] },
          { label: "信息化部", href: "/solutions/property-companies#it", links: [
            { label: "数据治理", href: "/solutions/data-governance" },
            { label: "智能问数", href: "/solutions/ask-data" },
            { label: "报表大屏", href: "/products/fmclaw/connectors/reports" },
          ] },
        ],
      },
      {
        heading: "楼宇业主 · 园区运营方",
        items: [
          { label: "楼宇业主怎么用（总览）", href: "/solutions/owners" },
          { label: "物业 / 设施管理部（行政后勤）", href: "/solutions/owners#fm", links: [
            { label: "监督与考核", href: "/solutions/property-service-oversight" },
            { label: "服务感知", href: "/products/fmclaw/connectors/sensing" },
            { label: "设备巡检", href: "/solutions/inspection" },
          ] },
          { label: "信息化部", href: "/solutions/owners#it", links: [
            { label: "智能体楼宇", href: "/solutions/smart-building" },
            { label: "楼宇自控与能耗", href: "/products/fmclaw/connectors/building" },
            { label: "数据治理", href: "/solutions/data-governance" },
          ] },
          { label: "经营与资产管理部", href: "/solutions/owners#asset", links: [
            { label: "停车", href: "/products/fmclaw/connectors/parking" },
            { label: "能耗", href: "/products/fmclaw/connectors/building" },
            { label: "智能问数", href: "/solutions/ask-data" },
          ] },
          { label: "采购与供应链部", href: "/solutions/owners#purchase", links: [
            { label: "合同与供应商结算", href: "/products/fmclaw/connectors/contracts" },
            { label: "供应商对账", href: "/solutions/vendor" },
          ] },
          { label: "只想把物业服务交出去？看 AI 物业服务 →", href: "/ai-service" },
        ],
      },
      {
        items: [
          { label: "全部方案 →", href: "/solutions" },
          { label: "全部系统（工具箱）→", href: "/products/fmclaw/connectors" },
          { label: "物业管理智能体矩阵 →", href: "/agents" },
        ],
      },
    ],
  },
  {
    label: "AI 物业服务",
    href: "/ai-service",
    minWidth: 300,
    groups: [
      {
        items: [
          { label: "AI 物业服务（总览）", href: "/ai-service", small: "换物业，先换一种方式" },
        ],
      },
      {
        heading: "合作模式",
        items: [
          { label: "物业委托管理", href: "/ai-service/delegated-operation", small: "像酒管公司管酒店一样 · 您拥有，我们经营" },
        ],
      },
      {
        heading: "四大工种",
        items: [
          { label: "AI 清洁服务", href: "/ai-service/cleaning", small: "干没干，数据会说话" },
          { label: "AI 设施设备服务", href: "/ai-service/facility", small: "每一次巡检，都真实发生" },
          { label: "AI 安保服务", href: "/ai-service/security", small: "人看不过来的，交给 AI 看" },
          { label: "AI 客服管家", href: "/ai-service/customer-service", small: "站在你这边的物业管家" },
        ],
      },
    ],
  },
  // 2026-12-31「客户案例」单项改为「案例与知识」下拉：客户案例 + 知识中心（原「行业研究」，原在「公司」下）。
  // 新闻动态按国内习惯留在「公司」。网址均不变。
  {
    label: "案例与知识",
    href: "/cases",
    minWidth: 300,
    groups: [
      {
        items: [
          { label: "客户案例", href: "/cases", small: "已上线项目的过程与数据" },
          { label: "知识中心", href: "/insights", small: "物业与楼宇的 AI 问答和做法" },
        ],
      },
    ],
  },
  {
    label: "FMClaw™ 加速营",
    href: "/workshop",
    minWidth: 300,
    groups: [
      {
        items: [
          { label: "FMClaw™ 加速营（总览）", href: "/workshop", small: "把你自己的 AI，亲手搭出来" },
        ],
      },
      {
        heading: "四种服务形式",
        items: [
          { label: "Demo Day", href: "/workshop/demo-day", small: "半天–1 天 · 眼见为实" },
          { label: "加速营 · Bootcamp", href: "/workshop/bootcamp", small: "2–3 天 · 亲手搭出来" },
          { label: "AI 应用创新大赛", href: "/workshop/competition", small: "2–4 周 · 以赛促用" },
          { label: "FDE 服务", href: "/workshop/fde", small: "按阶段交付 · 落地到系统" },
        ],
      },
    ],
  },
  { label: "人工智能产业共建", href: "/cobuild" },
  {
    label: "生态伙伴",
    href: "/partners",
    minWidth: 320,
    groups: [
      {
        items: [
          { label: "生态伙伴（总览）", href: "/partners", small: "技术、项目开发与真实场景合作" },
        ],
      },
      {
        heading: "合作方向",
        items: [
          { label: "物业委托管理发展伙伴", href: "/partners/delegated-operation", small: "酒店开发 / 选址 / 经纪 · 报备保护 · 持续分润" },
          { label: "智能体楼宇伙伴", href: "/partners/smart-building", small: "楼宇项目的智能体部分，带着 FMClaw 去应标与交付" },
          { label: "行业智能体伙伴计划", href: "/partners/program", small: "Refer · Sell · Deliver · Build 四种路径" },
          { label: "具身智能与物理 AI 数据合作", href: "/partners/embodied-ai-data", small: "第一视角数据 · 环境语义 · 实训场" },
        ],
      },
    ],
  },
  {
    label: "公司",
    groups: [
      {
        items: [
          { label: "关于启盟科技", href: "/company" },
          { label: "启盟的秘密蓝图", href: "/company/master-plan" },
          { label: "团队", href: "/team" },
          { label: "新闻动态", href: "/news" },
          { label: "联系我们", href: "/contact" },
        ],
      },
    ],
  },
];

// 2026-12-08 页脚重排：由 6 列 70 多个链接收为 5 列、每列 ≤8 个。
// 系统清单与四个智能体群已在顶部菜单与 /products/fmclaw/connectors、/solutions 承接，页脚只放入口。
export const FOOTER_COLS: { title: string; links: DropItem[] }[] = [
  {
    title: "产品",
    links: [
      { label: "FMClaw™ 产品", href: "/products/fmclaw" },
      { label: "项目大脑", href: "/products/fmclaw/ontology" },
      { label: "工作流引擎", href: "/products/fmclaw/workflow-engine" },
      { label: "楼宇与物业系统", href: "/products/fmclaw/connectors" },
      { label: "IoT 与机器人", href: "/products/iot" },
      { label: "产品对比", href: "/products/fmclaw/compare" },
      { label: "登录 FMClaw →", href: FMCLAW_URL },
    ],
  },
  {
    title: "解决方案",
    links: [
      { label: "全部方案", href: "/solutions" },
      { label: "物业公司", href: "/solutions/property-companies" },
      { label: "楼宇业主", href: "/solutions/owners" },
      { label: "降本增效", href: "/solutions/cost" },
      { label: "物业服务监督与考核", href: "/solutions/property-service-oversight" },
      { label: "智能体楼宇", href: "/solutions/smart-building" },
      { label: "智能体矩阵", href: "/agents" },
    ],
  },
  {
    title: "AI 物业服务",
    links: [
      { label: "服务总览", href: "/ai-service" },
      { label: "物业委托管理", href: "/ai-service/delegated-operation" },
      { label: "四大工种", href: "/ai-service#trades" },
    ],
  },
  {
    title: "案例与知识",
    links: [
      { label: "客户案例", href: "/cases" },
      { label: "知识中心", href: "/insights" },
      { label: "FMClaw™ 加速营", href: "/workshop" },
      { label: "产业共建", href: "/cobuild" },
      { label: "生态伙伴", href: "/partners" },
    ],
  },
  {
    title: "公司",
    links: [
      { label: "关于启盟", href: "/company" },
      { label: "团队", href: "/team" },
      { label: "新闻动态", href: "/news" },
      { label: "联系我们", href: "/contact" },
    ],
  },
];
