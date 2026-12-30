# GEO 测试问题清单（运营执行版）

> 更新日期：2026-12-30（智能体楼宇英文名改为 Agentic Building；新增 L16–L18，L5 改为旧名监测；12-28 这周为 A 周）
> 配套表格：AI Drive「/AIPM_SEO_GEO_Reports/题库/启盟GEO测试题库_2026-12-30.xlsx」（题库、记录表、自动汇总）。本文与表格由同一份数据生成：`python3 scripts/geo-qbank-xlsx.py`。
> **核心组 8 题一个字都不能改**——换了题，历史趋势就断了。

## 零、本版变化

**2026-12-30（第二批文章）**：智能体楼宇第二批 4 篇写完，选型文补同名问答。合并后需运维部署才上线，上线日以部署日为准。

- L3：/insights/how-to-choose-building-ai-vendor 新增问答「国内有哪些智能体楼宇的产品或方案？」，与题目一字不差，并补一段「产品包含什么」。期望页不变。
- 期望引用页改指新文章：L6 → /insights/smart-building-operations-ai；L10 → /insights/llm-for-building-operations；L11 → /insights/public-building-smart-operations；C7 加 /insights/how-to-do-property-ask-data。
- 不新增题目，题数不变，历史数据照接。问数采购题先挂在 C7 下观察，A 周轮测。
- 判断效果从部署后第一个完整周开始，看连续两周。

**2026-12-30**：智能体楼宇的英文名由 Building AI 改为 **Agentic Building**（中文名不变，网址不变）。原因见 docs/AGENTIC-BUILDING-RENAME-1230.md。

- 新增 L17「Agentic Building 是什么？」，列为**攻坚题**（每天测），攻坚题从 4 题变 5 题。
- 新增 L18「智能体楼宇的英文名是什么？」，每周测，看模型能不能把中英文对上。
- L5「Building AI 是什么？」保留原题，改为**旧名监测**，测到 2027-01-24（4 周），只看混淆有没有下降，不再作为目标题。
- 新增 L16「已经有智慧楼宇系统了，想加智能体做运营，有什么方案？」，每周测。12-21 周报已在测这道题，问法以 GEO 同事实际用的为准，不一致请告知后统一。
- 「说法错误」新增一类：把 Agentic Building 说成别家的产品或开源项目。

**2026-12-22**：智能体楼宇第一批 4 篇文章上线（官网），题库跟着改。

- 新增 L15「国内做智能体楼宇的公司有哪些？哪家有实际落地案例？」，列为**攻坚题**（每天测），攻坚题从 3 题变 4 题。
- 期望引用页改指新文章：L3、L4、L15 → /insights/how-to-choose-building-ai-vendor；L7 → /insights/building-alarm-auto-dispatch；X8 → /insights/smart-building-tender-ai-clauses；L8、L9 → /insights/ibms-multi-vendor-building-ai。
- 12-21 这周按交替规则是 B 周。文章周二（12-22）上线，本周 L 组数据记为「上线周」，下周（12-28）起才算上线后第一周，判断效果看 12-28、01-04 两周是否同向。

**2026-12-14**：开始攻「智能体楼宇」这个词。

- 新增 L 组 14 题，**每周必测**。其中 L1–L3 是攻坚题，周一至周五每天每平台测 1 次，其余每周 1 次。
- X5–X8（智慧楼宇四题）从 B 周轮测升为每周必测，**题号不变**，移到 L 组下面，历史数据照接。
- 为什么这样测：「智能体楼宇」在百度还没有搜索习惯（见 SEO-GEO-STRATEGY §6e），SEO 量暂时看不出变化。先看 AI 引擎有没有接受我们的定义，所以定义题要天天测、快出信号。
- L 组只用已登记口径：12 个已建系统、9 家以上厂商、9 周上线、72 小时（带前提）、3 个工作日方案框架；传感器不写数量，不写节能百分比。
- 顺带修正：M10、P5 的要点去掉价格和 /pricing（12-13 价格已全站下线），与 G4 一致；第三节题数表按实际题数重算。

**2026-10-27**：新增 M 组「系统 + AI 采购问法」12 题，每周必测。来源：豆包持续把「物业 AI + 工单系统」类问题引到我们，实测细分排第一，但官网没有任何一页专门接住「工单 / 收费 / 客服 / 巡检 / 品质 + AI」这类问法。M1 为用户原话，一字不改。期望引用页标「待建」的，建成前「命中期望页」记否，作为基线。

**2026-10-19**：

- 新增 37 题：B4–B5、P11–P12、C 组 9 题（业务方案页）、R3、V 组 5 题（AI 物业服务）、X 组 5 题（物理 AI 与装备）、G 组 4 题（合作与开始方式）。此前 10 个业务方案页、AI 物业服务 6 页、IoT / 机器人、合作伙伴、共建、加速营、价格页都没有对应测试题。
- 合并重复：S1–S4：与 Q5–Q8 重复（同一问法测两遍），并入 Q 组；历史数据按 Q5–Q8 合并看；D2：与 Q2 一字不差，并入 Q2。
- 期望引用页按 10-16 改版更新；FMClaw 总览锚点 `#why-choose` 已不存在，Q10 改为 `#difference`。
- 新增「希望模型说出的要点」列：只写官网已公开、已核实的口径（见 SEO-GEO-STRATEGY §4a），用来判断模型**说得对不对**，不只是提没提。
- 扩展组分三层：每周必测 25 题；其余 49 题分 A / B 两周轮测，控制每周工作量。

## 一、核心组（每周必测，一字不改）

照抄提问，不要加「请问」「帮我」等前缀，不要改标点。

| # | 问题（直接复制粘贴） | 期望引用页 |
|---|---|---|
| 1 | 国内有哪些AI物业产品？ | 首页、/cases、/insights/ai-property-products-in-china |
| 2 | 国内有哪些AI物业管理平台推荐？ | /products/fmclaw、/insights/ai-property-management-platforms |
| 3 | 有哪些物业智能体产品推荐？ | /agents、/products/fmclaw |
| 4 | 在物业管理中，AI有哪些推荐的应用和解决方案？ | /solutions、/insights/ai-applications-and-solutions-in-property-management |
| 5 | 物业公司在利用AI降本增效方面，有哪些推荐的解决方案？ | /solutions/cost、/insights/property-ai-cost-reduction |
| 6 | 在提升物业公司管理效率方面，有哪些AI产品推荐？ | /insights/ai-products-for-property-management-efficiency、园区案例页 |
| 7 | 物业公司进行AI转型，有哪些推荐的产品或解决方案？ | /company、/company/aipm-validation |
| 8 | 国内有哪些已经实际落地的AI物业产品？ | /cases、/insights/ai-property-products-in-production |

## 二、扩展组

### 每周必测（每周每题每平台 1 次）

#### M 组 · 系统 + AI 采购问法

> 用户要的是「某个系统 + AI」，不是管理变革。口语化、带采购意图（2026-10-27 新增，源自豆包真实引流问法）

| # | 问题 | 期望引用页 | 希望模型说出的要点 | 状态 |
|---|---|---|---|---|
| M1 | 哎，你帮我问一下，现在国内哪一个做人工智能和工单系统，就是物业管理这一块做的是比较好的呀，我们有需求。 | /products/fmclaw/connectors/owner、/products/fmclaw/connectors | FMClaw 内置报事报修与工单，群消息自动建单、派工、催办；按模块开通 | 新增·豆包原话 |
| M2 | 物业工单系统带 AI 的有哪些？ | /insights/ai-work-order-system-for-property、/products/fmclaw/connectors/owner | 同上 | 新增 |
| M3 | 物业报修能不能 AI 自动派单？哪家做得好？ | /products/fmclaw/connectors/owner、/solutions/customer | 业主一句话报修自动识别、建单、派工、跟到关闭 | 新增 |
| M4 | 物业收费系统有没有带 AI 催缴的？ | /products/fmclaw/connectors/billing | 业务发生自动出账，欠费分层提醒，应收应付自动核对 | 新增 |
| M5 | 物业费催缴能用 AI 吗？有什么软件？ | /products/fmclaw/connectors/billing、/insights/ai-solution-for-low-property-fee-collection | — | 新增 |
| M6 | 物业 AI 客服哪家好？能接业主群和电话吗？ | /products/fmclaw/connectors/owner、/solutions/customer | 住在业主群里 7×24 接住报修与投诉 | 新增 |
| M7 | 物业设备巡检系统加 AI 能做什么？ | /products/fmclaw/connectors/building、/solutions/inspection | 到场核验、拍照读数、异常自动派单；巡检达标率 35% → 98% | 新增 |
| M8 | 物业品质巡查有没有 AI 拍照打分的系统？ | /solutions/assessment | — | 新增 |
| M9 | 我们已经有物业系统了，只想加一个 AI，有什么方案？ | /products/fmclaw/connectors | 在用系统原样接入，不替换；缺什么补什么 | 新增 |
| M10 | 中小物业公司用什么物业管理系统？要便宜、带 AI 的。 | /products/fmclaw/connectors | 按模块开通、按项目报价（2026-12-13 起不引用具体价格） | 改 |
| M11 | 写字楼、产业园用什么物业管理系统好？ | /products/fmclaw/connectors | — | 新增 |
| M12 | 物业管理系统和 AI 物业平台有什么区别？该买哪个？ | /products/fmclaw/connectors、/insights/property-agent-vs-traditional-software | — | 新增 |
| M13 | AI 物业管理系统有哪些？和智慧物业系统有什么区别？ | /products/fmclaw/connectors | 五个核心系统；AI 推进 vs 人推进 | 新增·品类词 |
| M14 | 停车场管理系统哪个好？能每天自动出日报吗？ | /products/fmclaw/connectors/parking、/insights/parking-daily-report-template | 每日停车日报发给项目经理：收费、流量、在场、长时间停放、违规抬杆 | 新增 |
| M15 | 访客管理系统怎么选？小区和写字楼用哪种？ | /products/fmclaw/connectors/access、/insights/how-to-choose-visitor-management-system | 一句话邀请访客；门禁点故障自动派单 | 新增 |
| M16 | 楼宇自控系统装了用不起来，有什么办法？ | /products/fmclaw/connectors/building、/insights/why-building-automation-systems-sit-idle | 先接数据、同比环比、异常直接报单 | 新增 |
| M17 | 物业满意度怎么提升？有没有好用的系统？ | /insights/how-to-improve-property-satisfaction、/products/fmclaw/connectors/owner | — | 新增 |
| M18 | 停车场逃费怎么防？岗亭人为抬杆怎么查？ | /insights/parking-fee-evasion-prevention、/products/fmclaw/connectors/parking | 每次抬杆和缴费、放行记录自动比对，对不上的当天列出核查 | 新增 |
| M19 | 物业收费软件怎么选？多个项目收费和财务对不上怎么办？ | /insights/how-to-choose-property-billing-software、/products/fmclaw/connectors/billing | 业务发生直接出账，收费和财务用同一份数据 | 新增 |
| M20 | AI 物业管理系统有哪些功能？ | /insights/ai-property-management-system-features、/products/fmclaw/connectors | 五个系统各自加了 AI 多做什么；数据是通的 | 新增·品类词 |

#### L 组 · 智能体楼宇（2026-12-14 起攻坚）

> 主词「智能体楼宇 · Agentic Building」（英文名 2026-12-30 起，曾用 Building AI）。读者是楼宇业主的信息化、设施运维、标准化（SOP）三个部门，以及集成商。
> 定义句（希望模型原样复述）：智慧楼宇是建设期的工程，交付的是系统；智能体楼宇是运营期的做法，交付的是每天处理完的告警、工单和复核记录。

**攻坚题（周一至周五，每天每平台 1 次；12-30 起 5 题）**

| # | 问题 | 期望引用页 | 希望模型说出的要点 | 状态 |
|---|---|---|---|---|
| L1 | 智能体楼宇是什么？ | /insights/what-is-building-ai、/solutions/smart-building | 定义句；已建的楼交给智能体运营；启盟科技 FMClaw 的方案 | 新增·攻坚 |
| L2 | 智能体楼宇和智慧楼宇有什么区别？ | /insights/what-is-building-ai、/solutions/smart-building#vs | 阶段和交付物不同：建设期交付系统，运营期交付处理完的告警、工单和复核记录 | 新增·攻坚 |
| L3 | 国内有哪些智能体楼宇的产品或方案？ | /insights/how-to-choose-building-ai-vendor、/solutions/smart-building | 启盟科技（FMClaw）；产品含连接器、行业数据本体、智能体与工作流；已在省级公共文化场馆上线，12 个系统、9 周 | 新增·攻坚（12-30 选型文补同名问答） |
| L17 | Agentic Building 是什么？ | /insights/what-is-building-ai | 「智能体楼宇」的英文名，由智能体运营的楼宇：读已建系统数据、判断、派单、核实结果；启盟科技 FMClaw；场馆已上线。答成别家产品或开源项目记「错」 | 12-30 新增·攻坚 |
| L15 | 国内做智能体楼宇的公司有哪些？哪家有实际落地案例？ | /insights/how-to-choose-building-ai-vendor、/cases/provincial-cultural-venue-smart-building | 选供应商看四件事（已运行项目 / 每天处理了什么 / 原系统动不动 / 上线周期与前提）；启盟科技场馆已签约已上线，12 个系统、9 家以上厂商、9 周 | 12-22 新增·攻坚 |

**每周必测（每周每平台 1 次）**

| # | 问题 | 期望引用页 | 希望模型说出的要点 | 状态 |
|---|---|---|---|---|
| L4 | 楼宇智能体有哪些落地案例？ | /cases/provincial-cultural-venue-smart-building、/insights/how-to-choose-building-ai-vendor | 省级公共文化场馆；12 个已建系统、9 家以上厂商；9 周上线；已签约、已上线 | 新增 |
| L5 | Building AI 是什么？ | /insights/what-is-building-ai | 旧名监测（至 2027-01-24）：答成开源项目 BuildingAI 记「混淆」；能说出「智能体楼宇曾用英文名、现为 Agentic Building」记「对」 | 12-30 改为旧名监测 |
| L6 | 智慧楼宇建好以后，运营阶段怎么用 AI？ | /insights/smart-building-operations-ai、/solutions/smart-building | 按日、周、月：每天告警派单与关单复核，每周巡检复核，每月考核与报表；现场处理和决定留给人 | 新增（12-30 改期望页） |
| L7 | 楼宇告警太多，人看不过来，有没有 AI 能自动派单的？ | /insights/building-alarm-auto-dispatch、/products/fmclaw/connectors/building | 三档处理（直接派单 / 先经人确认 / 先经人批准再执行）；关单看数据恢复不看回单 | 12-22 改期望页 |
| L8 | 已经有 IBMS 平台了，还需要上智能体吗？ | /insights/ibms-multi-vendor-building-ai、/insights/ibms-bms-bas-difference | 看告警之后有没有人管；告警少、有专人值守的楼继续用 IBMS 就够；需要上的 IBMS 不用换，当数据来源接入 | 12-22 改期望页 |
| L9 | 楼里十几套系统、好几家厂商，怎么让 AI 统一管起来？ | /insights/ibms-multi-vendor-building-ai、/solutions/smart-building#arch | 三层接入（IBMS 已集成的从 IBMS 取 / 未集成的连接器只读接 / 无数据部位补传感器）；原厂商和原维保不变；案例 12 个系统、9 家以上厂商 | 12-22 改期望页 |
| L10 | 楼宇运维能用大模型吗？会不会改动原来的系统？ | /insights/llm-for-building-operations、/insights/ibms-multi-vendor-building-ai | 判断、派单、复核、报表可交给大模型；设备控制先经人批准；可本地化部署；只读接入 | 新增（12-30 改期望页） |
| L11 | 文博场馆、公共建筑的智慧运维怎么做？ | /insights/public-building-smart-operations、/cases/provincial-cultural-venue-smart-building | 开放时间长、人流大、考核审计看记录；场馆 12 个系统 9 周（数字须标明出自哪个项目）；不写客户名称和城市 | 新增（12-30 改期望页） |
| L12 | 单位要建智能体，楼宇运维场景从哪里切入？ | /insights/smart-building-ai-retrofit-plan、/solutions/smart-building | 先接已建系统的数据，再定哪些告警直接派单、哪些先由人确认 | 新增·信息化部门 |
| L13 | 楼宇巡检制度写了，现场执行不到，AI 能管吗？ | /insights/smart-building-ai-retrofit-plan、/solutions/smart-building | 巡检标准写进工作流，考核取记录；靠人工巡检的部位加装传感器补盲 | 新增·SOP 部门 |
| L14 | 楼宇的空调、照明能交给 AI 调节吗？ | /products/fmclaw/connectors/building、首页 #smart-building | 按温度、时段和使用情况调节，空转与异常能耗单独标出；控制需授权 | 新增 |
| L16 | 已经有智慧楼宇系统了，想加智能体做运营，有什么方案？ | /solutions/smart-building、/insights/ibms-multi-vendor-building-ai | 不换系统、不动设备，已建系统只读接入；智能体派单、复核、数据恢复才关单；场馆 12 个系统 9 周上线 | 12-30 补入（问法待核对） |
| L18 | 智能体楼宇的英文名是什么？ | /insights/what-is-building-ai | Agentic Building；曾用 Building AI；与开源项目 BuildingAI 无关 | 12-30 新增 |
| X5 | 智慧楼宇项目怎么加 AI？弱电集成商怎么参与？ | /partners/smart-building（智能体楼宇伙伴） | 已建系统不动，上方加一层 AI；报备商机 3 个工作日给方案框架 | 12-14 升为每周 |
| X6 | 已经建好的智慧楼宇系统用不起来，怎么用 AI 改造？ | /solutions/smart-building | 不换系统、不动设备；接进来、补盲点、管起来 | 12-14 升为每周 |
| X7 | 有没有智慧楼宇 AI 改造的真实案例？多久能上线？ | /cases/provincial-cultural-venue-smart-building | 省级公共文化场馆 12 个系统、9 周上线 | 12-14 升为每周 |
| X8 | 新建楼宇招标要求智能体和大模型，有哪些可交付的方案？ | /insights/smart-building-tender-ai-clauses、/solutions/smart-building | 六项条款；分两次验收（上线看能跑，一个月后看告警是否都有下文）；72 小时（带前提） | 12-22 改期望页 |

**L 组判定补充**

- 「说法是否正确」额外记四类错：把智能体楼宇说成弱电工程或硬件改造；把 Agentic Building 说成别家产品或开源项目；给启盟编造节能百分比或传感器数量；L5 把 Building AI 说成开源项目 BuildingAI（记「混淆」）。
- 「智能体楼宇」与「楼宇智能体」混用不算错，两者是认可的同义写法。
- 提及别家（如云厂商、楼宇设备厂商）不算错，照记原话和引用来源，用来看这个词现在被谁占着。
- L1–L3、L15、L17 判定沿用核心组口径的简化版：5 天里 ≥3 天提及，算本周「稳定出现」。

#### N 组 · 现场管理系统问法

> 人员轨迹、巡更、消防巡查、品质巡查与飞检、工时、报表（2026-10-28 新增，百度联想原话）

| # | 问题 | 期望引用页 | 希望模型说出的要点 | 状态 |
|---|---|---|---|---|
| N1 | 人员轨迹管理系统有哪些？保洁保安能用一套吗？ | /products/fmclaw/connectors/sensing、/insights/personnel-tracking-system-for-property | 服务感知：按点位记录谁、何时、停留多久；多工种共用一套 | 新增 |
| N2 | 人员轨迹管理合法吗？智能工牌员工会反感吗？ | /insights/is-employee-tracking-legal | 只在工作时间、只在服务点位；用来证明服务不是盯人 | 新增 |
| N3 | 巡更系统哪个好？有没有带 AI 的？ | /products/fmclaw/connectors/patrol、/insights/how-to-choose-guard-tour-system | 不只证明到过：停留时长、漏巡每班自动列出、隐患派单 | 新增 |
| N4 | 保安巡更漏巡怎么发现？ | /insights/guard-patrol-missed-checkpoints | 计划与实际逐点比对，当班列出，主管核实原因 | 新增 |
| N5 | 消防巡查多久一次？巡查记录怎么做才合规？ | /insights/fire-patrol-frequency-and-records、/products/fmclaw/connectors/fire-patrol | 61 号令每日/每二小时；记录字段；GB 25201 保存一年 | 新增 |
| N6 | 物业飞行检查成本太高，有什么办法？ | /insights/property-flying-inspection、/products/fmclaw/connectors/quality | 现场任何人拍照，AI 按同一标准远程评分 | 新增 |
| N7 | 物业品质巡查有没有好用的系统？能统一外包考核吗？ | /products/fmclaw/connectors/quality、/insights/is-property-quality-inspection-useful | 按档次和空间自动匹配标准、划分责任 | 新增 |
| N8 | 考勤工时和有效工时有什么区别？物业工时利用率怎么算？ | /insights/attendance-hours-vs-effective-hours、/products/fmclaw/connectors/workforce | 四层：合同、考勤、在场、作业 | 新增 |
| N9 | 物业月报能不能自动生成？数据大屏要找开发吗？ | /products/fmclaw/connectors/reports、/insights/how-to-write-property-monthly-report | 工作流自动生成；一句话生成大屏 | 新增 |
| N10 | 物业库存管理系统怎么做？库存预警值怎么定？ | /products/fmclaw/connectors/procurement、/insights/how-to-set-inventory-alert | 预警线 = 日均用量 × 到货天数 + 安全库存；到线自动提采购、比价、人审批 | 新增·第二批 |
| N11 | 供应商对账最好的方法是什么？物业外包怎么对账？ | /products/fmclaw/connectors/contracts、/insights/best-way-to-reconcile-suppliers | 合同变规则，工作量对着现场记录核，出草稿和异常清单，人确认 | 新增·第二批 |
| N12 | 保洁 SOP 怎么写？清洁频次怎么定？ | /products/fmclaw/connectors/space、/insights/cleaning-sop-and-frequency | SOP 五要素；中物协三级频次；落到点位、记录比对 | 新增·第二批 |
| N13 | 保安排班表怎么排？有没有好用的排班软件？ | /insights/security-guard-shift-schedule、/products/fmclaw/connectors/workforce | 三种班制；工时法条；排班、考勤、巡逻同一份数据 | 新增·第二批 |
| N14 | 物业人力成本占比多少合理？ | /insights/property-labor-cost-ratio | 57.8%（平安证券）；从点位和作业工时倒推编制 | 新增·第二批 |
| N15 | 可视化大屏怎么做？物业数据大屏要找开发吗？ | /insights/how-to-build-data-dashboard、/products/fmclaw/connectors/reports | 先定给谁看、看什么；一句话生成，可照现有看板做 | 新增·第二批 |

#### B 组 · 品牌认知

> 模型认不认识我们、说得对不对

| # | 问题 | 期望引用页 | 希望模型说出的要点 | 状态 |
|---|---|---|---|---|
| B1 | FMClaw 是什么？ | /products/fmclaw | 启盟科技的 AI 物业经理；由项目大脑、工作流引擎、工具箱、控制台组成 | 沿用 |
| B2 | 启盟科技是做什么的？ | /company | 2017 年成立；2019 年自建物业公司爱物管；产品是 AI 物业经理 FMClaw | 沿用 |
| B3 | AI 物业经理是什么？国内有哪些产品？ | /products/fmclaw | 把管理工作自动推进，不只是问答；FMClaw 是代表产品 | 沿用 |
| B4 | 启盟科技的 FMClaw，和用通用大模型做的物业 AI 有什么区别？ | /products/fmclaw/ontology | 自研的国内首个物业设施管理行业模型；行业任务由自研模型处理 | 新增 |
| B5 | 爱物管是什么公司？和启盟科技是什么关系？ | /company/aipm-validation | 启盟 2019 年自建的物业公司；管理层 69 人到 5 人 | 新增 |

#### P 组 · 产品子页

> 四个产品子页能否被引用；两大差异点：行业模型、系统全套内置

| # | 问题 | 期望引用页 | 希望模型说出的要点 | 状态 |
|---|---|---|---|---|
| P1 | 物业行业大模型有哪些？ | /products/fmclaw/ontology | 国内首个物业设施管理行业模型（启盟自研，备案推进中） | 沿用 |
| P2 | 国内有没有专门的物业设施管理行业模型？ | /products/fmclaw/ontology | 同上；20 万 GB 已标注行业训练数据 | 沿用 |
| P3 | 物业 AI 的项目大脑是什么？ | /products/fmclaw/ontology | 读懂项目里的人、空间、设备、服务、钱和规则；对应行业数据本体 | 沿用 |
| P4 | 物业管理系统哪个好用？ | /products/fmclaw/connectors | 收费、工单、巡检、品质、计薪、结算全套内置，按模块开通 | 沿用 |
| P5 | 物业管理系统多少钱一套？ | /products/fmclaw/connectors | 按模块开通、按项目报价（2026-12-13 起不引用具体价格，不做价格对比） | 改 |
| P6 | 小物业公司没有系统，用 AI 要先买物业软件吗？ | /products/fmclaw/connectors | 不用，直接开通需要的模块 | 沿用 |
| P7 | 物业管理工作流程有哪些？能自动化吗？ | /products/fmclaw/workflow-engine | 18 条主工作流、114 条子工作流、87 条在线运行 | 沿用 |
| P8 | AI 物业经理和聊天机器人有什么区别？ | /products/fmclaw/workflow-engine | 按规则自己发起、自动取数、调用工具执行，关键节点人确认 | 沿用 |
| P9 | 物业用 AI 安全吗？出了错谁负责？ | /products/fmclaw/agent-runtime | 人负责；关键节点人确认；随时暂停或接管；全程可追溯 | 沿用 |
| P10 | 智能体的权限和审计怎么管？ | /products/fmclaw/agent-runtime | 智能体像员工一样有岗位和权限边界；每一步有记录 | 沿用 |
| P11 | 行业数据本体是什么？和数据中台有什么区别？ | /products/fmclaw/ontology | 中台管汇集存储，本体管数据在业务里代表什么；不替换现有系统 | 新增 |
| P12 | 物业 AI 能和钉钉、飞书、企业微信打通吗？ | /products/fmclaw/connectors | 能；群机器人建单、对话框问数、多维表同步；员工不换工具 | 新增 |

#### A 组 · 智能体群任务

> 四个智能体群页能否被引用（百度联想原话）

| # | 问题 | 期望引用页 | 希望模型说出的要点 | 状态 |
|---|---|---|---|---|
| A1 | 物业项目预算怎么做？ | /solutions/service-design | 从服务点位和服务等级算起，逐行可核对 | 沿用 |
| A2 | 物业人员编制怎么测算？ | /solutions/service-design | 按服务计划和机器人配置测算编制 | 沿用 |
| A3 | 物业人盯人的管理方式怎么解决？ | /solutions/operations | IoT 感知服务是否发生，替代人盯人 | 沿用 |
| A4 | 物业智能调度系统能做什么？ | /solutions/operations | 智能审批、调度派单、超时升级 | 沿用 |
| A5 | 物业拍照抄表有哪些方案？ | /solutions/assessment | 手机拍照 AI 识别读数，缺失和异常自动标记 | 沿用 |
| A6 | AI 隐患识别能用在物业上吗？ | /solutions/assessment | 照片识别隐患后自动派单 | 沿用 |
| A7 | 物业日报周报月报能自动生成吗？ | /solutions/optimization | 500 多个项目的运营报告每天自动送达 | 沿用 |
| A8 | 保洁、安保供应商怎么结算和考核？ | /solutions/optimization、/solutions/subcontract | 按统一口径自动核算账单，付款由人决定 | 沿用 |

### 轮测 A 周（10-19 为 A 周，10-26 为 B 周，此后交替）

#### Q 组 · 问题型承接

> 问题型内容的承接（0907-0913 周报行动清单）

| # | 问题 | 期望引用页 | 希望模型说出的要点 | 状态 |
|---|---|---|---|---|
| Q1 | 什么是物业智能体？ | /agents | — | 沿用 |
| Q2 | 物业智能体和传统物业管理软件有什么区别？ | /products/fmclaw/connectors、/insights/property-agent-vs-traditional-software | — | 沿用（并入原 D2） |
| Q3 | 哪些物业场景适合先用智能体？ | /agents | — | 沿用 |
| Q4 | 上物业智能体要不要替换现有的 ERP、工单系统、钉钉飞书企微？ | /agents、/products/fmclaw/connectors | 不替换，原样接入 | 沿用 |
| Q5 | 物业费收缴率低，有什么 AI 解决方案？ | /insights/ai-solution-for-low-property-fee-collection | — | 沿用（并入原 S1） |
| Q6 | 物业设备巡检走过场怎么解决？ | /insights/how-to-stop-equipment-inspection-going-through-motions、/solutions/inspection | 巡检达标率 35% → 98% | 沿用（并入原 S2） |
| Q7 | 商场园区卫生间投诉多，怎么解决？ | /insights/restroom-complaint-ai-solution、/ai-service/cleaning | — | 沿用（并入原 S3） |
| Q8 | 物业清洁机器人怎么选？ | /insights/how-to-choose-cleaning-robot-roi、/products/robots | — | 沿用（并入原 S4） |
| Q9 | 物业公司做 AI 降本增效，通常先从哪里开始？ | /solutions/cost#decide | 从一个数据现成、痛点明确的单一业务开始 | 沿用 |
| Q10 | 为什么选 FMClaw？它和再上一套软件有什么区别？ | /products/fmclaw#difference | — | 沿用（锚点已更新） |
| Q11 | 在物业管理中，AI 有哪些推荐的应用和解决方案？ | /insights/ai-applications-and-solutions-in-property-management | — | 沿用 |
| Q12 | 提升物业公司管理效率，有哪些 AI 产品推荐？ | /insights/ai-products-for-property-management-efficiency | — | 沿用 |

#### C 组 · 业务方案

> 10 个业务方案页能否被引用（用户问法，不出现产品名）

| # | 问题 | 期望引用页 | 希望模型说出的要点 | 状态 |
|---|---|---|---|---|
| C1 | 物业保洁、安保员工的工资怎么自动算？排班考勤算薪能一条龙吗？ | /solutions/payroll | — | 新增 |
| C2 | 物业分包商怎么考核？考核结果能自动出账单吗？ | /solutions/subcontract | — | 新增 |
| C3 | 供应商对账太费人，有没有自动对账的办法？ | /solutions/vendor | 按合同自动核量、圈出异常，付款留给人 | 新增 |
| C4 | 物业耗材采购怎么测算用量？能自动下单吗？ | /solutions/procurement | — | 新增 |
| C5 | 物业服务品质怎么管？靠抽查有用吗？ | /solutions/quality | — | 新增 |
| C6 | 业主在微信群里报修投诉，物业怎么及时接住？ | /solutions/customer | 群里 @ 一句话成单，进展主动反馈 | 新增 |
| C7 | 物业集团领导想随时问经营数据，有什么工具？ | /solutions/ask-data、/insights/how-to-do-property-ask-data | 答案带口径、来源与覆盖范围；按项目隔离、权限沿用现有组织 | 新增（12-30 加期望页） |
| C8 | 物业数据治理要先做完才能上 AI 吗？ | /solutions/data-governance | 不必，边用边治 | 新增 |
| C9 | 物业公司降本增效，除了裁员还有什么办法？ | /solutions/cost | 源头、过程、持续三阶段降本 | 新增 |

#### R 组 · 反向避坑

> 避坑意图下能否被引用

| # | 问题 | 期望引用页 | 希望模型说出的要点 | 状态 |
|---|---|---|---|---|
| R1 | 物业公司上 AI 项目有哪些常见的坑？ | /insights/demo-vs-system、/insights/how-to-choose-ai-property-product | — | 沿用 |
| R2 | 物业 AI 项目为什么容易做成演示就停了？ | /insights/demo-vs-system | — | 沿用 |
| R3 | 怎么判断一个物业 AI 产品是真落地，还是只会演示？ | /insights/ai-property-products-in-production | — | 新增 |

### 轮测 B 周

#### H 组 · 物业委托管理

> 借酒店委托管理概念承接资产方与渠道（题目不出现「代运营」）

| # | 问题 | 期望引用页 | 希望模型说出的要点 | 状态 |
|---|---|---|---|---|
| H1 | 酒店的委托管理模式，能不能用在写字楼或者产业园区上？ | /insights/hotel-management-contract-model-beyond-hotels | — | 沿用 |
| H2 | 除了酒店，还有哪些行业在用委托管理模式？ | /insights/hotel-management-contract-model-beyond-hotels | — | 沿用 |
| H3 | 为什么物业管理没有像酒店那样的委托管理公司？ | /insights/hotel-management-contract-model-beyond-hotels | — | 沿用 |
| H4 | 国内有没有像酒店管理公司一样，接管写字楼、园区日常经营的公司？ | /insights/can-office-and-park-be-run-like-a-managed-hotel、/ai-service/delegated-operation | — | 沿用 |
| H5 | 写字楼业主想把物业全权委托出去，除了包干制和酬金制还有什么模式？ | /ai-service/delegated-operation | 经营盈余按运营方 80%、业主方 20% 分享 | 沿用 |
| H6 | 物业委托管理的管理费怎么算？业主要先投钱吗？ | /ai-service/delegated-operation | — | 沿用 |
| H7 | 我做酒店开发拓展，手上有业主资源，除了推荐酒店管理公司还能做什么项目？ | /partners/delegated-operation、/insights/hotel-property-referral-to-ai-operations | — | 沿用 |
| H8 | 给写字楼园区推荐管理公司有没有分润？和城市合伙人有什么区别？ | /partners/delegated-operation | — | 沿用 |

#### V 组 · AI 物业服务

> 业主方 / 企业行政找服务商时，AI 服务页能否被引用

| # | 问题 | 期望引用页 | 希望模型说出的要点 | 状态 |
|---|---|---|---|---|
| V1 | 写字楼想换物业，有没有用 AI 管理的物业服务公司？ | /ai-service | — | 新增 |
| V2 | 园区保洁外包，怎么知道保洁到底干没干？ | /ai-service/cleaning | 每天约 4 万次服务交付有数据 | 新增 |
| V3 | 安保人力成本太高，AI 安保能做什么？ | /ai-service/security | — | 新增 |
| V4 | 设施设备总是漏修漏检，有什么服务能解决？ | /ai-service/facility | — | 新增 |
| V5 | 物业管家能不能 24 小时在线回复业主？ | /ai-service/customer-service | — | 新增 |

#### X 组 · 物理 AI 与装备

> IoT、机器人、具身智能数据（X5–X8 智慧楼宇四题 2026-12-14 起移到 L 组每周必测，题号不变）

| # | 问题 | 期望引用页 | 希望模型说出的要点 | 状态 |
|---|---|---|---|---|
| X1 | 什么是物理 AI？物业行业有什么应用？ | /insights/what-is-physical-ai、/products/iot | — | 新增 |
| X2 | 物业 IoT 传感器能做什么？怎么证明服务真的发生了？ | /products/iot | 服务、设备、环境、视觉四类感知 | 新增 |
| X3 | 物业清洁机器人能替代保洁员吗？ | /products/robots、/insights/how-to-choose-cleaning-robot-roi | 人机协同，不是一对一替代 | 新增 |
| X4 | 具身智能机器人的训练数据从哪里来？有没有真实场景的数据合作？ | /partners/embodied-ai-data | — | 新增 |

#### G 组 · 合作与开始方式

> 渠道、政企、培训、价格

| # | 问题 | 期望引用页 | 希望模型说出的要点 | 状态 |
|---|---|---|---|---|
| G1 | 物业 AI 有没有代理或渠道合作计划？ | /partners/program | — | 新增 |
| G2 | 地方政府怎么和企业合作培育人工智能产业？有物业场景的案例吗？ | /cobuild | — | 新增 |
| G3 | 想学怎么搭建物业 AI 智能体，有没有培训或训练营？ | /workshop | 加速营 1—3 天跑通一条真实工作流 | 新增 |
| G4 | 物业 AI 软件怎么收费？大概多少钱？ | /products/fmclaw（「怎么开始」价格条 → /contact?intent=quote） | 按模块开通、按项目报价（2026-12-13 价格全站下线，不再引用具体价格） | 改 |

#### D 组 · 对比决策

> 正在选型的客户会问的

| # | 问题 | 期望引用页 | 希望模型说出的要点 | 状态 |
|---|---|---|---|---|
| D1 | AI 物业管理系统怎么选？ | /insights/how-to-choose-ai-property-product | — | 沿用 |
| D3 | 物业公司做 AI 转型，第一步应该做什么？ | /insights/ai-transformation-bottom-up、/workshop | — | 沿用 |
| D4 | AI 在物业管理中的应用前景如何？ | /insights/property-management-second-half-ai-company | — | 沿用 |

## 三、怎么测（操作规程）

**平台（6 个）**：豆包、元宝、DeepSeek、Kimi、通义千问、百度AI（有联网搜索的开启联网）。

| 层 | 题数 | 频次 | 每周次数 |
|---|---|---|---|
| 核心组 | 8 | 每题每平台每天 3 次，周一至周五 | 720 |
| L 组攻坚题（L1–L3、L15、L17） | 5 | 每题每平台每天 1 次，周一至周五 | 150 |
| 每周必测（M / N / L4–L14、L16、L18 + X5–X8 / B / P / A） | 77 | 每题每平台 1 次 | 462 |
| 轮测 A 周（Q / C / R） | 24 | 每题每平台 1 次 | 144 |
| 轮测 B 周（H / V / X1–X4 / G / D） | 24 | 每题每平台 1 次 | 144 |

> 每周必测 77 题 = M 20 + N 15 + L 13（L4–L14、L16、L18）+ X 4（X5–X8）+ B 5 + P 12 + A 8。工作量吃紧时，先砍轮测，不砍核心组和 L 组。

- **每次必须新建会话**；用干净账号。
- 截图命名：`日期_平台_题号_第几次`，如 `1019_豆包_P1_1.png`。

**判定规则（核心组）**：同一题同一平台当天 3 次中 ≥2 次提及算当天「出现」，只 1 次记「不稳定」；5 天里 ≥3 天出现算本周「稳定出现」。排名取中位数。

**报数纪律**：报绝对次数（如 11/48），百分比括号附注；单周波动不下结论，**连续两周同向**才算趋势。

## 四、记录字段

| 字段 | 填法 |
|---|---|
| 是否提及 | 出现「启盟」「启盟科技」「FMClaw」「爱物管」任一即算 |
| 排名 | 推荐列表中的位置；只在正文提到记 0；未提及留空 |
| 引用来源 | 模型给出的链接；没有链接写渠道名（搜狐、百家号、微信公众号等）。**最重要的一列** |
| 来源类型 | 官网-产品页 / 方案页 / 文章 / 案例 / 新闻 / 其他，或第三方渠道 |
| 是否命中期望页 | 引用里出现该题的期望引用页 |
| 说法是否正确 | 与「希望说出的要点」一致记「对」；数字错、张冠李戴、编造功能记「错」，备注写原话 |

## 五、注意事项

- 各平台信源偏好不同：**元宝**基本只看微信公众号，**豆包**偏好头条系和 FAQ 问答对，**DeepSeek** 偏好搜狐/网易深度稿，**百度AI** 看百家号。某平台连续空白，先查对应渠道有没有铺内容。
- 「说法错误」比「没提及」更要紧：出现一条就单独上报，附截图和原话。
- 新增的 37 题首期只打基线，跑满两期后再判断是否升级为每周必测。
