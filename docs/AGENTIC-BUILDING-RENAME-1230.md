# 智能体楼宇英文名改为 Agentic Building · 计划与验收（2026-12-30）

分支：`geo-1207-smart-building`。决策：用户 2026-12-30 确认（「可以，你全部一起开始做吧」）。

## 0. 为什么改

| 问题 | Building AI（旧） | Agentic Building（新） |
|---|---|---|
| 同名占用 | GitHub 开源项目 BuildingAI（国内团队的通用智能体开发平台）活跃在豆包、千问、DeepSeek。12-21 周报：单问 Building AI 时，回答常转到这个开源平台 | 没有同名产品或项目 |
| 英文里的意思 | 「building AI」最常见的意思是「构建 AI」，会淹在开发类内容里 | 「由智能体运营的楼宇」，和中文「智能体楼宇」逐字对应 |
| 行业语境 | 无 | 海外楼宇行业已在用 agentic building operations：AI 智能体读楼宇数据、判断、执行、核实结果，和我们的定义一致 |
| 代价 | — | 是品类词，不是独占品牌名；agentic 对国内客户偏生僻。英文只作标注，人看层用中文，影响小 |

## 1. 改什么、不改什么

| 项 | 做法 |
|---|---|
| 中文名 | 不变：**智能体楼宇**。导航、h1、标题、销售话术只用中文 |
| 英文标注 | 统一为 **Agentic Building**，写法「智能体楼宇（Agentic Building）」或「智能体楼宇 · Agentic Building」；不单独使用英文 |
| 伙伴计划 | 「智能体楼宇伙伴（Agentic Building Partner）」 |
| 网址 | **全部不变**，包括 `/insights/what-is-building-ai`、`/solutions/smart-building`、`/partners/smart-building`、`/news/building-ai-double-honors-2026`。改网址会丢掉已有收录和引用 |
| 过渡说明 | 只在两处保留旧名：定义文（正文一句 + 一条问答）、llms.txt 方案条目。统一写法「曾用英文名 Building AI」，让已记住旧名的 AI 能对上新名 |
| 文档名引用 | 注释里引用的原始资料名《Building AI 智能体楼宇伙伴彩页》保持原样（那是文件名） |
| 已发的站外稿 | 不撤；之后的统一用新写法 |

## 2. 执行步骤

1. 盘点：`grep -rn "Building AI" app components lib public scripts`（12-30 盘点 16 个文件，全部是显示文字、结构化数据和注释，图片里没有旧名）。
2. 全站替换显示文字、JSON-LD（Organization knowsAbout / Offer / Service / FAQ）、metadata、llms.txt。
3. 定义文：新增两条问答「Agentic Building 是什么意思？」「智能体楼宇的英文名为什么改成 Agentic Building？」，替换旧的「Building AI 和开源项目 BuildingAI 是一回事吗？」；登记 `updated: 2026.12.30`。
4. 伙伴页 h2「上方加一层 Building AI」改为「上方加一层智能体」。
5. 规则：
   - `skills/aipm-site/SKILL.md` 楼宇命名条目更新。
   - `docs/SEO-GEO-STRATEGY.md` §6e 加 12-30 改名段与关键词表。
   - `scripts/banned-words.mjs` 把「Building AI」列为旧名，对外文案出现即报错；「曾用英文名 Building AI」为唯一放行写法。
6. 题库：
   - L5「Building AI 是什么？」保留，改为**旧名监测**，测到 2027-01-24（4 周），看混淆是否下降。
   - 新增 L17「Agentic Building 是什么？」（攻坚，每天测）、L18「智能体楼宇的英文名是什么？」（每周）。
   - 新增 L16「已有智慧楼宇系统，想加智能体运营」（12-21 周报已在测，问法待 GEO 同事核对）。
   - 重新生成 12-28 周（A 周）Excel。
7. GEO 同事说明：`docs/GEO-1230-AGENTIC-BUILDING-RENAME.md`（同步 Word 版到 AI Drive）。
8. 构建、截图、提交、合并 PR，上传 AI Drive。

## 3. 验收清单

- [x] `grep -rn "Building AI" app components lib` 只剩：定义文的「曾用英文名 Building AI」两处、注释里的资料名
- [x] `node scripts/banned-words.mjs` 对「Building AI」对外文案 0 处
- [x] 生产构建 BUILD_EXIT=0
- [x] 渲染后 HTML 检查：首页、公司页、方案页、伙伴页、伙伴总页、产品页、工具箱页、定义文、第一批文章 1、新闻页，可见文字与 JSON-LD 里无「Building AI」（定义文过渡说明除外），且都出现「Agentic Building」
- [x] 定义文 FAQPage 含两条新问答；dateModified = 2026-12-30
- [x] llms.txt 无旧名单独出现（过渡说明一处除外）
- [x] 网址未变：上述页面全部 200，无新增重定向
- [x] 英文变长后的版面：首页楼宇专区眉标、方案页面包屑、公司页合作方式卡片、伙伴总页标签，在 1440 / 390 下不溢出、不难看断行
- [x] SKILL.md、SEO-GEO-STRATEGY §6e、banned-words、题库 md / Excel、GEO 说明文档均已更新
- [x] 已合入 main；AI Drive 已上传题库与 GEO 说明

## 4. 验收记录（2026-12-30）

- 改动文件：15 个页面/组件文件 + llms.txt；规则 3 处（SKILL.md、SEO-GEO-STRATEGY §6e、banned-words.mjs）；题库 md、生成脚本。
- `grep "Building AI" app components lib`：剩 4 处，2 处为定义文过渡说明（正文 + 问答），2 处为注释里的资料名《Building AI 智能体楼宇伙伴彩页》。
- `node scripts/banned-words.mjs`：旧名对外文案 0 处（注释 2 处仅提示）。另有 4 处「赋能」为新闻标题与新华网引文原文，改名前已存在，本次未动。
- 生产构建 BUILD_EXIT=0。
- 渲染 HTML（11 页）：首页、公司页、方案页、伙伴页、伙伴总页、产品页、工具箱页、第一批文章 1、新闻页、场馆案例的旧名均为 0，全部出现 Agentic Building；定义文 6 处旧名全部是「曾用英文名 Building AI」；llms.txt 旧名 1 处，为过渡说明。
- 定义文 FAQPage 含「Agentic Building 是什么意思？」「智能体楼宇的英文名为什么改成 Agentic Building？」；dateModified 2026-12-30。
- 11 页全部 200，无重定向，网址未变。
- 版面：首页楼宇专区眉标、方案页面包屑、公司页合作方式卡片、伙伴总页标签、伙伴页 h2，在 1440 / 390 下横向溢出为 0，截图人工过目，无难看断行。
- 题库：138 题；攻坚 5 题（L1、L2、L3、L15、L17）；新增 L16、L17、L18；L5 改旧名监测至 2027-01-24；12-28 周（A 周）Excel 已生成。
- GEO 说明：docs/GEO-1230-AGENTIC-BUILDING-RENAME.md（同步 Word 版）。
