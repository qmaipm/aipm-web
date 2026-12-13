// 工具箱 · 楼宇与物业系统（搜索层叫 AI 物业管理系统）：系统清单（总页列表、子页底部导航、导航菜单共用）。
// 2026-10-28 分三组：核心系统 / 现场管理 / 经营管理。docs/MGMT-SYSTEMS-PLAN.md
// 2026-12-12 改为按一栋楼的三件事分组（与 /company「我们做什么」一致），再加经营管理：
//   设施设备运维（资产）/ 物业服务（资产和人之间）/ 用户服务（人）/ 经营管理。验收见 docs/TOOLBOX-1212-ACCEPTANCE.md。
//   网址不变；搜索层仍叫「AI 物业管理系统」。sensing = 共用一套点位传感器和智能工牌（子页显示「一套感知」段）。
// 2026-12-12 二改：设施设备运维加「视频监控 AI 智能预警」（只写 AI 帮人看、看得更准，不写实时、不写技术细节）；
//   物业服务加「工单系统」排第一（枢纽：报修、告警、预警、巡查隐患都进同一个工单池）；owner 回到报事报修。共 16 个。
//   智能水电、智能照明不单列：楼宇自控页已覆盖照明控制与水电表能耗，抄表类搜索的对手是硬件厂（见 docs/SYSTEM-PLUS-AI-PLAN.md）。
// 2026-12-13：物业服务加「保洁管理系统」排第二（工单之后），共 17 个。依据百度联想 2026-12-13（docs/research-data/baidu-suggest-cleaning-2026-12-13.json）：
//   保洁管理系统 → 免费 / 报价 / app / 软件 / 有哪些，物业保洁管理系统、保洁考核系统、保洁巡检系统、保洁工单系统都带「有哪些 / app」，
//   采购意图明显；此前站内没有以「保洁」命名的系统页，相关能力散在服务感知、品质巡查、空间标准三页。保洁是人数最多的工种。
//   导航名同步改为「工具箱 · 楼宇与物业系统」（总页已拆楼宇系统 / 物业系统两类），title、FAQ、LD 仍保留「AI 物业管理系统」。
// 2026-12-13 六改：equipment 文案改为集团多楼宇 + 单一楼宇两层（几家服务商一套标准、到岗执行按月出数、读数全量记录）。
// 2026-12-13 四改（用户批准）：分类彻底梳理，依据百度联想 docs/research-data/baidu-suggest-space-equip-2026-12-13.json。
//   1. 设施设备运维加「设施设备管理系统」（台账、巡检计划、巡检单、保养、维修）。设备巡检系统、维保管理系统、物业设备管理系统
//      联想以「有哪些 / app / 价格」为主，是在找系统；此前只有方案页 /solutions/inspection 接这批词。
//      与楼宇自控的分工：楼宇自控 = 设备自己报上来的数据（楼宇系统）；设施设备管理 = 人对设备做的事（工程部用的物业系统）。
//   2. 「空间与服务标准」改名「服务标准与点位」，留在物业服务组。「空间管理 / 空间资产」搜的是招商租赁（业主侧，我们不做）；
//      「服务标准 / 保洁 SOP / 频次」几乎全是找模板的物业公司。业主定标准、做考核走「物业服务监督与考核」，用的是同一份数据。
//   3. 物业服务组分两层：业务系统（工单、保洁、巡更、品质、工时）+ 共用底座（服务标准与点位、服务感知）。layer: "base" 标记底座。
//   共 18 个。不做：空间资产、招商租赁、工位管理。
export const HUB = "/products/fmclaw/connectors";

export const GROUPS = [
  { id: "asset", tag: "资产", title: "设施设备运维", sub: "楼宇自控、视频监控和消防设施接进同一个平台。设备告警由智能体跟到处理完，监控预警由 AI 先帮人看一遍。",
    img: "/products/fmclaw/toolbox/grp-asset.webp", alt: "两位工程师在写字楼屋顶的空调机组旁，一人看平板，一人指着检修门" },
  { id: "service", tag: "资产和人之间", title: "物业服务", sub: "工单是枢纽，报修、告警、巡查发现的问题都进同一个工单池。保洁、安保、工程共用一套点位传感器和智能工牌。",
    img: "/products/fmclaw/toolbox/grp-service.webp", alt: "写字楼后勤走廊里，保安巡逻经过，保洁员推着工具车，墙上装着小型点位传感器" },
  { id: "people", tag: "人", title: "用户服务", sub: "楼里的企业和住户，一句话报修、邀请访客。停车和通行一起办好。",
    img: "/products/fmclaw/toolbox/grp-people.webp", alt: "写字楼大堂里，租户拿着手机发语音，身后访客正通过闸机，前台在接待" },
  { id: "ops", tag: "经营", title: "经营管理", sub: "收费、报表、采购、合同。数据从上面三组系统里直接来，不用人导数、抄表。",
    img: "/products/fmclaw/toolbox/grp-ops.webp", alt: "物业经理和财务人员在会议室里对着纸质报表和笔记本电脑做月度复盘" },
] as const;

export const SYSTEMS = [
  { group: "asset", slug: "building", ai: ["数据接入不换设备", "同比环比自动分析", "异常直接变工单"], name: "楼宇自控与设备能耗", full: "楼宇自控与设备能耗系统", line: "设备数据接进来，漏水这类异常直接变工单", img: "/scene/iot-plant.webp", alt: "工程人员在水泵房检查设备" },
  { group: "asset", slug: "equipment", sensing: true, ai: ["几家服务商用一套巡检标准", "无感人单合一，到岗执行按月出数", "读数全量记录，AI 盯趋势"], name: "设施设备管理", full: "设施设备管理系统", line: "几家服务商一套巡检标准，数据留在甲方；单栋楼人到才能填单", img: "/products/fmclaw/toolbox/sys-equipment.webp", alt: "工程师佩戴智能工牌走进水泵房，门边墙上装着点位传感器" },
  { group: "asset", slug: "video", ai: ["AI 先看一遍预警", "误报滤掉，看得更准", "确认的直接派单"], name: "视频监控 AI 预警", full: "视频监控 AI 智能预警", line: "以前预警要人一条条看，现在 AI 帮你看，看得更准", img: "/products/fmclaw/toolbox/sys-video.webp", alt: "写字楼大堂天花板上的监控摄像头下，保安看着手机快步赶往现场" },
  { group: "asset", slug: "fire-patrol", sensing: true, ai: ["每次巡查自动生成记录", "停留时长证明真的看过", "隐患拍照直接派单"], name: "消防巡查系统", full: "消防巡查系统", line: "每日、每 2 小时的防火巡查，记录自动生成、拿得出手", img: "/scene/sc-fire.webp", alt: "保安在楼梯间检查消火栓箱" },

  { group: "service", slug: "workorder", ai: ["报修、告警、隐患都进一个工单池", "自动派单、催办、超时升级", "复核之后再关单"], name: "工单系统", full: "物业工单系统", line: "所有要处理的事都进同一个工单池，派到人、跟到底", img: "/products/fmclaw/toolbox/sys-workorder.webp", alt: "工程师背着工具包看着手机接单出发，身后服务中心的主管在电脑前派单" },
  { group: "service", slug: "cleaning", sensing: true, ai: ["点位和频次一次排好", "每次保洁都有记录", "照片 AI 评分，漏做自动派单"], name: "保洁管理系统", full: "物业保洁管理系统", line: "保洁做没做、做得好不好，一套系统看清楚", img: "/scene/cl-office.webp", alt: "保洁员清晨在办公区擦拭玻璃隔断" },
  { group: "service", slug: "patrol", sensing: true, ai: ["每个巡更点停留多久都有数", "漏巡、停留过短自动列出", "发现隐患直接派单"], name: "安保巡更系统", full: "安保巡更系统", line: "不只证明到过，还能看出停了多久、看没看", img: "/scene/pt-garage.webp", alt: "保安夜间在地下车库巡逻并打开消火栓箱检查" },
  { group: "service", slug: "quality", sensing: true, ai: ["按档次和空间自动匹配标准", "问题自动划分责任", "飞行检查拍照就能做"], name: "品质巡查与飞行检查", full: "品质巡查与飞行检查系统", line: "现场谁拍照都行，AI 按同一把尺子打分、分清责任", img: "/scene/qa-photo.webp", alt: "保洁员用手机拍摄刚清洁好的洗手台" },
  { group: "service", slug: "workforce", sensing: true, ai: ["无感考勤，自动算薪和 KPI", "合同、考勤、在场、作业四层工时", "人效和编制算得清"], name: "工时管理与考勤排班", full: "工时管理与考勤排班系统", line: "不只看来没来，还看在不在、干了多少", img: "/scene/wf-shift.webp", alt: "保洁员推着清洁车从后勤通道走向大堂，主管在旁边" },
  { group: "service", slug: "space", layer: "base", ai: ["点位台账一次建好", "按空间类型生成服务点位和频次", "频次做没做够，点位记录直接核"], name: "服务标准与点位", full: "服务标准与点位管理", line: "每个点位做什么、每天几次、做没做够，一张表管住", img: "/scene/sd-walk.webp", alt: "两位物业专业人员拿着平面图在大堂里核对服务点位" },
  { group: "service", slug: "sensing", layer: "base", sensing: true, ai: ["服务做没做、谁做的、做了多久", "保洁、工程、安保共用一套", "按点位还原巡逻和作业路线"], name: "服务感知系统", full: "服务感知系统（人员轨迹管理）", line: "不盯人在哪，只看服务做没做、谁做的、做了多久", img: "/scene/sv-badge.webp", alt: "保洁员佩戴工牌在写字楼卫生间擦洗台面" },

  { group: "people", slug: "owner", ai: ["一句话或语音报修", "自动建单、超时升级", "工单与满意度看板"], name: "报事报修 · 业主小程序", full: "报事报修 · 业主与租户小程序", line: "业主和租户说一句话就能报修，进度随时问得到", img: "/scene/ow-voice.webp", alt: "住户在家中厨房对着手机发语音报修漏水的水管" },
  { group: "people", slug: "access", ai: ["一句话邀请访客", "访客车同步放行", "门禁故障自动派单"], name: "门禁与访客系统", full: "门禁与访客管理系统", line: "访客一句话邀请，哪个门禁点坏了系统先知道", img: "/scene/ac-visitor.webp", alt: "访客在写字楼大堂用手机扫码通过闸机" },
  { group: "people", slug: "parking", ai: ["日报每天主动送达", "违规抬杆自动列出", "长时间停放提醒"], name: "停车场管理系统", full: "停车场管理系统", line: "每天早上，停车日报自动发到项目经理手机上", img: "/scene/park-pm.webp", alt: "项目经理在地下车库道闸旁看手机上的停车日报" },

  { group: "ops", slug: "billing", ai: ["业务发生自动出账", "欠费分层提醒", "应收应付自动核对"], name: "物业收费系统", full: "物业收费系统", line: "修完直接出账，欠费和应收应付自动分析", img: "/scene/vd-invoice.webp", alt: "财务人员在办公桌前核对账单" },
  { group: "ops", slug: "reports", ai: ["日报、周报、月报自动生成", "每月数千万条数据照样分析", "一句话生成数据大屏"], name: "报表与数据大屏", full: "物业报表与数据大屏", line: "月报自动写好，大屏一句话生成，不用找 IT 开发", img: "/scene/opt-review.webp", alt: "管理层在会议室看大屏上的运营数据" },
  { group: "ops", slug: "procurement", ai: ["库存到预警线自动发起采购", "多平台比价，给出建议方案", "物料用量按点位和服务计划核对"], name: "采购与库存", full: "物业采购与库存管理系统", line: "库存到线自动提采购，多平台比完价再给你批", img: "/scene/pro-store.webp", alt: "库管员在物料库房清点保洁耗材" },
  { group: "ops", slug: "contracts", ai: ["合同上传自动识别条款", "按合同自动核量、出账单草稿", "到期和续签提前提醒"], name: "合同与供应商结算", full: "合同管理与供应商结算系统", line: "合同条款变成核算规则，账单对着现场记录核", img: "/scene/ct-review.webp", alt: "物业经理和外包供应商一起看平板上的结算数据" },
] as const;

/** 子页面包屑中段：系统所属的分组（链回总页对应分组锚点）。 */
export const groupOf = (slug: string) => {
  const s = SYSTEMS.find((x) => x.slug === slug)!;
  return GROUPS.find((g) => g.id === s.group)!;
};
export const groupHref = (id: string) => `${HUB}#g-${id}`;
export const usesSensing = (slug: string) => {
  const s = SYSTEMS.find((x) => x.slug === slug) as { sensing?: boolean } | undefined;
  return !!s?.sensing;
};

/** 物业服务组的共用底座（服务标准与点位、服务感知），总页单独成一层展示。 */
export const isBase = (slug: string) => {
  const s = SYSTEMS.find((x) => x.slug === slug) as { layer?: string } | undefined;
  return s?.layer === "base";
};

export type SysSlug = (typeof SYSTEMS)[number]["slug"];
export type GroupId = (typeof GROUPS)[number]["id"];
export const sysHref = (slug: string) => `${HUB}/${slug}`;

// 2026-12-08 工具箱 = 产品层；解决方案 = 这些系统针对某类客户或场景的组合。
// 下面一张表生成系统子页「用在哪些解决方案」。
// 只链已上线的方案页；锚点与 lib/nav.ts 部门锚点一致。
export const SOLS = {
  cust: { href: "/solutions/customer", label: "报事报修与投诉", who: "物业公司" },
  pcEng: { href: "/solutions/property-companies#engineering", label: "工程部怎么用", who: "物业公司" },
  pcEnv: { href: "/solutions/property-companies#environment", label: "环境部怎么用", who: "物业公司" },
  pcSec: { href: "/solutions/property-companies#security", label: "秩序维护部怎么用", who: "物业公司" },
  pcFin: { href: "/solutions/property-companies#finance", label: "财务与经营部怎么用", who: "物业公司" },
  pcIt: { href: "/solutions/property-companies#it", label: "信息化部怎么用", who: "物业公司" },
  inspection: { href: "/solutions/inspection", label: "设备巡检管理", who: "物业公司" },
  assessment: { href: "/solutions/assessment", label: "质量评估智能体群", who: "物业公司" },
  payroll: { href: "/solutions/payroll", label: "人员薪酬管理", who: "物业公司" },
  procurement: { href: "/solutions/procurement", label: "采购管理", who: "物业公司" },
  optimization: { href: "/solutions/optimization", label: "服务优化智能体群", who: "物业公司" },
  serviceDesign: { href: "/solutions/service-design", label: "服务设计智能体群", who: "物业公司" },
  quality: { href: "/solutions/quality", label: "服务品质管理", who: "企业转型" },
  cost: { href: "/solutions/cost", label: "降本增效与人员成本", who: "企业转型" },
  subcontract: { href: "/solutions/subcontract", label: "供应商与分包管理", who: "企业转型" },
  askData: { href: "/solutions/ask-data", label: "物业智能问数", who: "企业转型" },
  dataGov: { href: "/solutions/data-governance", label: "数据治理", who: "企业转型" },
  oversight: { href: "/solutions/property-service-oversight", label: "物业服务监督与考核", who: "楼宇业主" },
  smartBuilding: { href: "/solutions/smart-building", label: "智能体楼宇", who: "楼宇业主" },
  ownAsset: { href: "/solutions/owners#asset", label: "经营与资产管理部怎么用", who: "楼宇业主" },
  vendor: { href: "/solutions/vendor", label: "供应商对账", who: "楼宇业主" },
  ownPurchase: { href: "/solutions/owners#purchase", label: "采购与供应链部怎么用", who: "楼宇业主" },
} as const;
export type SolKey = keyof typeof SOLS;

/** 每个系统用在哪些方案，以及在方案里承担哪一段。 */
export const USED_IN: Record<SysSlug, { sol: SolKey; role: string }[]> = {
  equipment: [
    { sol: "inspection", role: "服务感知做无感人单合一，读数由 AI 识别、全量记录。" },
    { sol: "pcEng", role: "台账、巡检、保养、维修在一张表里，工程部按甲方标准执行。" },
    { sol: "smartBuilding", role: "楼宇自控报上来的数据和人工巡检记录放在一起看。" },
    { sol: "ownAsset", role: "多楼宇、多服务商用一套巡检标准，各楼放在一起比。" },
  ],
  video: [
    { sol: "smartBuilding", role: "监控预警和设备告警进同一个平台，智能体一起跟进。" },
    { sol: "pcSec", role: "预警由 AI 先看一遍，确认的直接派到安保岗位。" },
    { sol: "assessment", role: "消防通道占用这类问题，作为质量评估的依据。" },
  ],
  workorder: [
    { sol: "cust", role: "报修、投诉进同一个工单池，自动派单、跟到办完。" },
    { sol: "smartBuilding", role: "设备告警自动成单，数据恢复才关单。" },
    { sol: "optimization", role: "工单量、时长、超时率写进日报，复盘直接用。" },
    { sol: "askData", role: "哪个项目超时多，管理层一句话就能查。" },
  ],
  cleaning: [
    { sol: "pcEnv", role: "点位、频次、作业记录和质检放在一起，环境部一张表管住。" },
    { sol: "oversight", role: "业主按保洁记录和评分考核外包，不再只靠抽查。" },
    { sol: "subcontract", role: "多家保洁供应商用同一把尺子核量结算。" },
    { sol: "assessment", role: "保洁照片由 AI 按同一标准评分，问题划到责任方。" },
  ],
  owner: [
    { sol: "cust", role: "业主在群里说一句话，报修自动进工单池。" },
    { sol: "optimization", role: "报修满意度写进日报、周报，复盘不用导数。" },
  ],
  billing: [
    { sol: "pcFin", role: "业务发生自动出账，欠费分层提醒。" },
    { sol: "askData", role: "收费和欠费数据，管理层一句话就能查。" },
    { sol: "dataGov", role: "收费口径边用边治，不必先治理完再上线。" },
  ],
  parking: [
    { sol: "smartBuilding", role: "已建停车系统原样接入，异常交给智能体处理。" },
    { sol: "ownAsset", role: "车场收入和流量每天有数，车位用于经营决策。" },
    { sol: "askData", role: "停车收入、车流按项目随口查，口径统一。" },
  ],
  access: [
    { sol: "smartBuilding", role: "门禁一卡通接进来，故障先发现、直接派单。" },
    { sol: "pcSec", role: "访客一句话邀请，门禁点故障自动派单。" },
  ],
  building: [
    { sol: "smartBuilding", role: "楼宇自控数据接入不换设备，异常直接变工单。" },
    { sol: "inspection", role: "设备数据和巡检记录对照，预防性维护有依据。" },
    { sol: "ownAsset", role: "能耗同比环比自动分析，异常单独标出。" },
  ],
  sensing: [
    { sol: "oversight", role: "业主按服务记录考核外包，不再只靠抽查。" },
    { sol: "quality", role: "服务做没做、做了多久，作为品质评分的依据。" },
    { sol: "subcontract", role: "外包人员的在场和作业记录，用来核量结算。" },
    { sol: "cost", role: "真实作业时长，用来测算编制和排班。" },
  ],
  patrol: [
    { sol: "pcSec", role: "漏巡、停留过短自动列出，隐患直接派单。" },
  ],
  "fire-patrol": [
    { sol: "pcSec", role: "每日防火巡查自动成记录，检查时拿得出手。" },
    { sol: "assessment", role: "消防通道占用等隐患拍照识别，直接派单。" },
  ],
  quality: [
    { sol: "quality", role: "按档次和空间匹配标准，问题自动划分责任。" },
    { sol: "assessment", role: "现场照片由 AI 按同一把尺子打分。" },
    { sol: "oversight", role: "飞行检查结果进入考核，业主和物业看同一份。" },
  ],
  workforce: [
    { sol: "cost", role: "合同、考勤、在场、作业四层工时，人效算得清。" },
    { sol: "payroll", role: "无感考勤直接算薪和 KPI，不用人工汇总。" },
    { sol: "subcontract", role: "外包工时按记录核，结算有依据。" },
  ],
  reports: [
    { sol: "askData", role: "报表和问数用同一套口径，大屏一句话生成。" },
    { sol: "optimization", role: "日报、周报、月报自动生成，复盘直接用。" },
    { sol: "pcIt", role: "报表和大屏不用找 IT 开发。" },
  ],
  procurement: [
    { sol: "procurement", role: "库存到线自动提采购，多平台比价后再批。" },
    { sol: "pcFin", role: "物料用量对着服务计划核，采购费用有据可查。" },
  ],
  contracts: [
    { sol: "subcontract", role: "合同条款变成核算规则，按记录核量对账。" },
    { sol: "vendor", role: "供应商账单对着现场记录自动核对。" },
    { sol: "oversight", role: "考核结果直接进结算，扣款有记录可查。" },
    { sol: "ownPurchase", role: "服务合同和结算单放在一起，业主按结果付款。" },
  ],
  space: [
    { sol: "serviceDesign", role: "空间台账生成点位和频次，测算预算和编制。" },
    { sol: "oversight", role: "业主按点位和频次定标准，做没做够直接核。" },
    { sol: "quality", role: "服务标准落到每个点位，品质检查有统一尺子。" },
    { sol: "assessment", role: "点位清单作为 AI 质检的检查范围。" },
  ],
};

