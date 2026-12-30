# 智能体楼宇第二批文章 · 计划与验收（2026-12-30）

> 分支 `geo-1207-smart-building`。合并到 main 不等于上线，需运维按 DEPLOY.md 手动部署（Docker）。部署后执行 `npm run seo:push`（目前只推 IndexNow，百度 token 未配置）。
> 依据：skills/aipm-site/SKILL.md（§0–3、规则 6 插图、规则 19–20）；docs/SEO-GEO-STRATEGY.md §4a 白名单、§6e 智能体楼宇。

## 一、本批范围

| # | 类型 | 网址 | 对应题 | 角度 |
|---|---|---|---|---|
| 1 | 补旧文 | /insights/how-to-choose-building-ai-vendor | L3 | 新增问答「国内有哪些智能体楼宇的产品或方案？」（与题目一字不差）；第三节补「产品包含什么」：连接器、行业数据本体、智能体与工作流；updated 2026.12.30 |
| 2 | 新文 | /insights/smart-building-operations-ai | L6 | 运营日历：每天告警派单与关单复核，每周巡检复核，每月考核与报表；标题带「智慧楼宇运维方案」 |
| 3 | 新文 | /insights/public-building-smart-operations | L11 | 公共建筑三个特殊处：开放时间长、人流大、考核审计看记录；场馆、医院、地铁三个项目，数字逐个标明出处 |
| 4 | 新文 | /insights/how-to-do-property-ask-data | C7（问数采购） | 采购前问清四件事：数据、口径、权限、来源与覆盖；演示四道验收题；口径照 /solutions/ask-data |
| 5 | 新文 | /insights/llm-for-building-operations | L10 | 大模型能做的四类、不该做的四件；三档分工；设备控制先经人批准；本地化部署。不重复第一批第 4 篇的「会不会改动原系统」 |

写作顺序按 2 → 3 → 4 → 5，第 1 项只补旧文。

## 二、改动清单

- 新页面 4 个：`app/(site)/insights/{smart-building-operations-ai,public-building-smart-operations,how-to-do-property-ask-data,llm-for-building-operations}/page.tsx`
- `app/(site)/insights/articles.ts`：4 条新登记（date 2026.12.30，各 3 条 FAQ，首句直接回答）；选型文加 FAQ 与 updated。
- `app/(site)/insights/_ArticleShell.tsx`：4 篇的 TRADE_LINKS 与 ARTICLE_CTA。
- 内链：/solutions/smart-building 延伸阅读加 3 篇；/solutions/ask-data 案例后加问数采购文；新文之间互链（运营日历 ↔ 公共建筑 ↔ 告警派单 ↔ 选型 ↔ IBMS）。
- `public/llms.txt`：4 条新条目，放在第一批之后。
- 封面 4 张：`public/insights/*-cover.webp`。
- 题库：`docs/GEO-TEST-QUESTIONS-OPS.md` 与 `scripts/geo-qbank-xlsx.py`，L6/L10/L11 改期望页，C7 加期望页，L3 要点补「产品包含什么」。题数不变（138），重新生成 xlsx。

## 三、插图

| 文章 | 封面（新生成） | 正文复用站内图 |
|---|---|---|
| 运营日历 | 早班交接，设施经理与工程师（55KB） | /scene/iot-engineer.webp |
| 公共建筑 | 开放时段场馆中庭，工作人员核对传感器（41KB） | /cases/cultural-venue-sensor.jpg、/cases/scene-intl-hospital.webp、/cases/scene-metro.webp |
| 问数采购 | 集团会议室三人看笔记本答案（63KB） | /solutions/ask-data-real.webp（真实界面，客户名已遮盖） |
| 大模型 | 楼内机房，IT 工程师上架服务器（66KB） | /scene/park-lowvolt.webp |

- 生成：gpt-image-2.5，以站内三张方案页头图为参考，照片风格。
- 规则 6 检查：新图与站内现有照片并排比对（色调、光线、人物着装一致）；局部放大 8 处检查屏幕、纸面、机柜，无可读文字、无标志、无二维码。
- 尺寸 1200×800 webp，均 ≤70KB（大模型封面加 0.4 轻度模糊后 q52 达标）。
- 图注统一「场景示意 / 场景还原」，真实界面图注明「客户名已遮盖」。

## 四、口径核对

| 数字 | 出处（文内写法） | 用在 |
|---|---|---|
| 12 个系统、9 家以上厂商、9 周 | 省级公共文化场馆项目（已签约、已上线） | 2、3、5、选型文 FAQ |
| 414 项服务标准、4198 个传感器、及时接单率 24%→95%（6 周） | 上海一家三级综合国际医院，服务期 2020–2022 | 3 |
| 30 余座车站、3400 多个房间、200 多名外包人员 | 一个地铁项目 | 2、3 |
| 500 多个项目 | 一家全国百强物业集团 | 4 |
| 72 小时内可调用 | 带前提：数据授权与接口条件具备 | 4 |

- 未使用：节能百分比、传感器数量（楼宇类）、「3 分钟每份报告」、价格与版本名、新客户原话或截图、竞品名称。
- 每篇资料依据都写明「单个项目结果」。
- 楼宇三篇均含定义句；英文名只用「智能体楼宇（Agentic Building）」。

## 五、验收标准与结果

| 项 | 标准 | 结果 |
|---|---|---|
| 文风检查 | tmp/sb/stylecheck.py：禁词、感叹号、句长 ≤60 字、破折号 ≤2、「不是…而是」≤1、全角标点 | 5 篇 OK（首轮查出 4 处「最」、2 句超长，已改） |
| 禁词脚本 | node scripts/banned-words.mjs | 新增内容 0 处；剩余 1 处为新华网文章标题引用（存量，不改） |
| 构建 | next build 退出码 0 | 通过（build83，BUILD_EXIT=0） |
| 渲染 | 5 个网址 200；JSON-LD 含 Article、BreadcrumbList、FAQPage；FAQ 条数正确；sitemap 含新网址 | 通过（选型文 FAQ 4 条，新文各 3 条；sitemap、/insights 列表、llms.txt 均含新网址） |
| 版式 | 1440 / 390 宽度无横向溢出、无破图 | 通过（10 张截图，溢出 0，破图 0；手机端表格转为卡片显示正常） |
| 题库 | xlsx 重新生成，题数 138，核心 8、攻坚 5 不变 | 通过 |

## 六、执行记录

- 2026-12-30 build83：BUILD_EXIT=0。
- 本地 next start 检查 5 个网址：JSON-LD 类型均为 Article / BreadcrumbList / FAQPage（另含全站 Organization / WebSite）；页面中「Building AI」出现 0 次。
- 内链：/solutions/smart-building 含 3 篇楼宇新文；/solutions/ask-data 含问数采购文；选型文含「国内有哪些智能体楼宇的产品或方案」问答和「产品包含什么」段落。
- 截图：5 篇 × 1440/390，横向溢出 0，破图 0。
- 文风脚本 5 篇 OK；banned-words 新增内容 0 处。
- 题库 xlsx 重新生成：138 题，核心 8，攻坚 5，每周必测 77，A/B 周各 24。

## 七、上线后要做

1. 运维部署（Docker，见 DEPLOY.md）。
2. 部署后执行 `npm run seo:push`。
3. GEO 同事从部署后第一个完整周开始按新期望页记录 L3、L6、L10、L11、C7，连续两周同向再下结论。
