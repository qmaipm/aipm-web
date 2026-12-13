#!/usr/bin/env node
/**
 * 客户案例页文案体检器 — docs/CASES-AUDIT-2026-07-25.md 第四部分写作规范的自动化版本。
 *
 * 用法：node scripts/cases-lint.mjs            # 全部案例
 *       node scripts/cases-lint.mjs <slug>     # 单个案例
 *
 * 检查项（硬上限）：
 *   正文 ≤900 字 / 单句 ≤60 字 / 破折号 ≤2 / 「不是…而是…」≤1
 *   禁用词零出现 / 同一数字全页 ≤3 次 / AI 首次出场在正文前 15%
 *   必须有 CaseFit,且 unfit 不为空(读者的「我这儿成立吗」要当场被回答;
 *   只写适用不写不适用,案例集会被当成战报折价阅读)
 *   监管机关名称零出现(公安/司法/警方…—— 官网写这些经不起审计,
 *   一律降级成「外部核查」这类中性口径;用户口径 2026-07-27)
 *   CaseFriction 可选,但一旦出现就必须三段齐全且每段 ≤80 字
 *
 * 2026-12-13 增补（docs/CASES-1213-ACCEPTANCE.md）：
 *   注册表每篇：title ≤34、summary 60–80、metrics 值必须含数字、group / lines / systems 齐全
 *   正文 + 注册表合计：禁「接管 / 跑完 / 把活干完」、「实时」不写、「第一次」≤1、FAQ「不是…而是」≤1
 *   正文必须有 ≥1 张 CaseFig；CaseShift 的站点与结论纳入文案检查
 */
import fs from "node:fs";
import path from "node:path";

const CASES_DIR = path.join(process.cwd(), "app", "(site)", "cases");

const LIMITS = {
  body: 900,       // 正文字数（不含 FAQ / CaseWins）
  sentence: 60,    // 单句字数绝对上限
  dash: 2,         // 破折号 —— 每篇
  contrast: 1,     // 「不是…而是…」每篇
  winItem: 30,     // CaseWins 单条字数
  winCount: 4,     // CaseWins 条数
  aiFirst: 0.15,   // AI/FMClaw 首次出场位置（占正文比例）
  numRepeat: 3,    // 同一数字全页出现次数
  fitItem: 3,      // CaseFit 每栏条数上限(超过就不是判断,是清单)
  frSeg: 80,       // CaseFriction 单段字数上限(写长就变公关稿)
  entryTag: 12,    // 痛点入口词字数上限(hero 入口行一行放得下多个,写长了会挤成两行)
  title: 34,       // h1 字数上限(1440 下两行内)
  summaryMin: 60,  // hero 导语下限
  summaryMax: 80,  // hero 导语上限
  firstTime: 1,    // 「第一次」每篇(正文 + 注册表)
  shiftStop: 10,   // CaseShift 每站字数
};

/* 2026-12-13：无主语的「接管 / 跑完 / 把活干完」不写，改用具体动词（识别 / 抽取 / 核验 / 判定 / 派发 / 预警）。
   「实时」不写：传感器与图片都是按频率上报，写「实时」经不起追问。 */
const BANNED_VERBS = ["接管", "跑完", "把活干完", "自己干完"];
const BANNED_REALTIME = ["实时"];
/* hero 大数字原则上必须是数。例外只收两种已核准的写法：§4a 规定不写确数的「数百个」，和预警时效「当天」。 */
const METRIC_TEXT_OK = ["数百个", "当天"];

// SEO-GEO-STRATEGY.md §3 禁用词
const BANNED = ["留痕", "管控", "门控", "控制层", "收口", "赋能", "抓手", "闭环", "拉通"];
/* 禁用词是子串匹配,会误伤正常词:「验收口径」里含「收口」、「验收标准」里含「收标」。
   这里先把确定无害的词组挖掉再查,避免为了过 lint 去改本来正确的中文。
   新增例外必须是**真的正常中文**,不能用它给禁用词开后门。 */
const BANNED_SAFE = ["验收口径", "验收口令"];

/* 监管机关与执法主体一律不写进对外物料(用户口径 2026-07-27)。
   即使案例里客户确实每月接受某机关核查,官网也只写「外部核查」「第三方核查」——
   点名机关既拉高审计风险,也把客户置于不必要的曝光下。这条没有例外。 */
const BANNED_REGULATOR = ["公安", "司法", "警方", "派出所", "执法", "检察", "法院"];
const AI_TOKENS = ["FMClaw", "AI ", "AI，", "AI。", "智能体", "Agent", "机器人", "系统"];

const strip = (s) =>
  s
    .replace(/<Link[^>]*>/g, "")
    .replace(/<\/Link>/g, "")
    .replace(/<[^>]+>/g, "")
    .replace(/\{[^}]*\}/g, "")
    .replace(/\s+/g, "")
    .trim();

/**
 * 按「读者的实际阅读顺序」抽出可读文案。
 * 顺序很重要：AI 首次出场位置要按读者真正读到的先后算，
 * 所以 CaseWins（在正文之上）与正文段落必须在同一条流里按源码位置排序。
 */
function extract(src) {
  const stream = []; // {i, kind, text}
  const push = (i, kind, text) => { const t = strip(text); if (t) stream.push({ i, kind, text: t }); };

  for (const m of src.matchAll(/<p>([\s\S]*?)<\/p>/g)) push(m.index, "para", m[1]);

  for (const block of src.matchAll(/<CaseWins items=\{\[([\s\S]*?)\]\}/g))
    for (const m of block[1].matchAll(/["'`]([\s\S]*?)["'`]\s*,/g)) push(block.index + m.index, "win", m[1]);

  for (const block of src.matchAll(/<Case(?:Flow steps|Points items)=\{\[([\s\S]*?)\]\}/g))
    for (const m of block[1].matchAll(/[kd]:\s*["'`]([\s\S]*?)["'`]/g)) push(block.index + m.index, "struct", m[1]);

  // CaseCompare:表头 label/head 与每一行的 k/before/after 都算可读文案,
  // 否则对比表会变成禁用词与数字重复检查的盲区。
  for (const block of src.matchAll(/<CaseCompare([\s\S]*?)\/>/g))
    for (const m of block[1].matchAll(/(?:label|k|before|after)=?:?\s*["'`]([\s\S]*?)["'`]/g))
      push(block.index + m.index, "struct", m[1]);

  // CaseFit:适用/不适用/接入方式的文案也要过禁用词与半角标点检查。
  for (const block of src.matchAll(/<CaseFit([\s\S]*?)\/>/g))
    for (const m of block[1].matchAll(/["'`]([^"'`]{4,})["'`]/g)) push(block.index + m.index, "fit", m[1]);

  // CaseFriction:摩擦叙事同样是正文,必须一起过禁用词、监管词与句长检查。
  for (const block of src.matchAll(/<CaseFriction([\s\S]*?)\/>/g))
    for (const m of block[1].matchAll(/["'`]([^"'`]{4,})["'`]/g)) push(block.index + m.index, "fr", m[1]);

  // CaseFig:图注(caption)与 alt 都是对外文案,同样要过禁用词与监管词。
  // 图注常被当成"顺手写的说明"而漏检,恰恰是最容易夹带旧口径的地方。
  for (const block of src.matchAll(/<CaseFig([\s\S]*?)\/>/g))
    for (const m of block[1].matchAll(/(?:alt|caption)="([^"]{4,})"/g))
      push(block.index + m.index, "fig", m[1]);

  // CaseShift:两条泳道的站点与「这个案例说明」都是对外文案。
  for (const block of src.matchAll(/<CaseShift([\s\S]*?)\/>/g)) {
    for (const m of block[1].matchAll(/steps:\s*\[([^\]]*)\]/g))
      for (const x of m[1].matchAll(/"([^"]+)"/g)) push(block.index + m.index + x.index, "shift", x[1]);
    const pt = block[1].match(/point="([^"]+)"/);
    if (pt) push(block.index + pt.index, "shiftPoint", pt[1]);
  }

  for (const m of src.matchAll(/<CaseNote[^>]*>([\s\S]*?)<\/CaseNote>/g)) push(m.index, "note", m[1]);
  for (const m of src.matchAll(/<CaseQuote[^>]*>([\s\S]*?)<\/CaseQuote>/g)) push(m.index, "quote", m[1]);

  stream.sort((a, b) => a.i - b.i);
  const of = (k) => stream.filter((s) => s.kind === k).map((s) => s.text);
  return {
    paras: of("para"),
    wins: of("win"),
    struct: of("struct"),
    fit: of("fit"),
    fr: of("fr"),
    fig: of("fig"),
    shift: of("shift"),
    shiftPoint: of("shiftPoint"),
    noteTexts: of("note"),
    quote: of("quote").join(""),
    reading: stream.map((s) => s.text).join(""),
  };
}

function sentences(text) {
  return text.split(/(?<=[。！？])/).map((s) => s.trim()).filter((s) => s.length > 1);
}

/** 取注册表里某一篇的源码片段（从它的 slug 到下一篇的 slug）。 */
function entryOf(reg, slug) {
  const body = reg.slice(reg.indexOf("export const ALL_CASES"));
  const i = body.indexOf(`slug: "${slug}"`);
  if (i < 0) return "";
  const j = body.indexOf("\n    slug: \"", i + 10);
  return body.slice(i, j < 0 ? undefined : j);
}
const strField = (e, k) => e.match(new RegExp(`\\b${k}:\\s*"([^"]*)"`))?.[1] ?? "";

const slugArg = process.argv[2];
const slugs = fs
  .readdirSync(CASES_DIR, { withFileTypes: true })
  .filter((d) => d.isDirectory() && fs.existsSync(path.join(CASES_DIR, d.name, "page.tsx")))
  .map((d) => d.name)
  .filter((s) => !slugArg || s === slugArg)
  .sort();

let fail = 0;
const rows = [];

/* cases.ts 单独查一遍监管机关词:标题、summary、seoTitle、metaDescription、FAQ
   都住在注册表里,而不是各案例的 page.tsx。这些字段直接进搜索结果和 AI 引用,
   漏查等于把风险最高的位置留成盲区。 */
{
  const reg = fs.readFileSync(path.join(CASES_DIR, "cases.ts"), "utf8");
  const hits = BANNED_REGULATOR.filter((w) => reg.includes(w));
  const regErrs = hits.map((w) => `监管机关名称「${w}」不得出现在对外文案，改用「外部核查」`);

  /* TAG_ENTRY 是 hero 痛点入口行的落地表:9 个痛点词各指一篇案例。
     两条硬约束——漏一个词,那个词在页面上就没有入口;指错篇,用户点进去看到的是另一件事。 */
  const order = [...(reg.match(/USE_CASE_ORDER = \[([\s\S]*?)\] as const/)?.[1] ?? "")
    .matchAll(/"([^"]+)"/g)].map((m) => m[1]);
  const entryBlock = reg.match(/TAG_ENTRY: Record<string, string> = \{([\s\S]*?)\n\};/)?.[1] ?? "";
  const entries = [...entryBlock.matchAll(/"([^"]+)":\s*"([^"]+)"/g)].map((m) => [m[1], m[2]]);
  const entryMap = new Map(entries);

  for (const tag of order) {
    if (!entryMap.has(tag))
      regErrs.push(`TAG_ENTRY 缺少「${tag}」，这个痛点在 hero 入口行里点不出去`);
    if (tag.length > LIMITS.entryTag)
      regErrs.push(`痛点词「${tag}」${tag.length} 字 > ${LIMITS.entryTag}，hero 入口行会挤`);
  }
  for (const [tag, slug] of entries) {
    if (!order.includes(tag))
      regErrs.push(`TAG_ENTRY 多出「${tag}」，USE_CASE_ORDER 里没有这个词`);
    // 被指的那篇必须真的挂着这个词:否则入口和落地页说的是两件事
    const tagsOfSlug = reg.match(
      new RegExp(`"${slug}":\\s*\\{[^}]*useCases:\\s*\\[([^\\]]*)\\]`)
    )?.[1] ?? "";
    if (!tagsOfSlug.includes(`"${tag}"`))
      regErrs.push(`TAG_ENTRY「${tag}」指向 ${slug}，但该案例的 useCases 里没有这个词`);
  }

  /* 列表页分组从 Case.group 生成（2026-12-13）：每个案例目录都必须在注册表里，且 group / lines / systems 齐全。
     注册表没有这篇，列表页、相关案例、系统页「在用的项目」都找不到它。 */
  {
    const allDirs = fs
      .readdirSync(CASES_DIR, { withFileTypes: true })
      .filter((d) => d.isDirectory() && fs.existsSync(path.join(CASES_DIR, d.name, "page.tsx")))
      .map((d) => d.name);
    for (const s of allDirs) {
      const e = entryOf(reg, s);
      if (!e) { regErrs.push(`案例 ${s} 不在 cases.ts 注册表里，列表页上找不到它`); continue; }
      if (!/group:\s*"(enterprise|operator|public|provider)"/.test(e)) regErrs.push(`${s} 缺 group（用户群）`);
      if (!/lines:\s*\[\s*"/.test(e)) regErrs.push(`${s} 缺 lines（业务线）`);
      if (!/systems:\s*\[\s*"/.test(e)) regErrs.push(`${s} 缺 systems（用到的系统）`);
    }
    for (const m of reg.matchAll(/^\s{4}slug:\s*"([^"]+)"/gm))
      if (!allDirs.includes(m[1])) regErrs.push(`注册表里的 ${m[1]} 找不到对应案例目录`);
  }

  if (regErrs.length) {
    fail++;
    console.log(`\n✗ cases.ts（注册表：标题 / SEO / FAQ / 痛点入口 / 列表页收录）`);
    for (const e of regErrs) console.log(`   ${e}`);
  }
}

for (const slug of slugs) {
  const src = fs.readFileSync(path.join(CASES_DIR, slug, "page.tsx"), "utf8");
  const { paras, wins, struct, fit, fr, fig, shift, shiftPoint, noteTexts, quote, reading } = extract(src);
  const body = paras.join("");
  const all = [...paras, ...wins, ...struct, ...fit, ...fr, ...fig, ...shift, ...shiftPoint, noteTexts.join(""), quote].join("");
  const errs = [];

  /* 注册表字段（2026-12-13）：标题、导语、大数字、FAQ 都住在 cases.ts，直接进搜索结果和 AI 引用。 */
  const regSrc = fs.readFileSync(path.join(CASES_DIR, "cases.ts"), "utf8");
  const entry = entryOf(regSrc, slug);
  const title = strField(entry, "title");
  const summary = strField(entry, "summary");
  if (title.length > LIMITS.title) errs.push(`标题 ${title.length} 字 > ${LIMITS.title}`);
  if (summary.length < LIMITS.summaryMin || summary.length > LIMITS.summaryMax)
    errs.push(`summary ${summary.length} 字，应在 ${LIMITS.summaryMin}–${LIMITS.summaryMax}`);
  const metricBlock = entry.match(/metrics:\s*\[([\s\S]*?)\],/)?.[1] ?? "";
  for (const m of metricBlock.matchAll(/value:\s*"([^"]*)"/g))
    if (!/\d/.test(m[1]) && !METRIC_TEXT_OK.includes(m[1])) errs.push(`metrics「${m[1]}」不含数字：hero 大数字必须是数`);
  const faqText = [...(entry.match(/faq:\s*\[([\s\S]*)\]/)?.[1] ?? "").matchAll(/[qa]:\s*["`]([^"`]*)["`]/g)].map((m) => m[1]).join("");
  const regText = [title, summary, strField(entry, "lead"), strField(entry, "seoTitle"), strField(entry, "metaDescription"), strField(entry, "cardMetric"), faqText].join("");
  const both = all + regText;
  for (const w of BANNED_VERBS) if (both.includes(w)) errs.push(`「${w}」不写，改用具体动词（识别 / 核验 / 派发 / 预警）`);
  for (const w of BANNED_REALTIME) if (both.includes(w)) errs.push(`「${w}」不写：数据按频率上报，改「每天」「当天」「逐次」`);
  const ft = (both.match(/第一次/g) || []).length;
  if (ft > LIMITS.firstTime) errs.push(`「第一次」${ft} 处 > ${LIMITS.firstTime}`);
  const faqContrast = (faqText.match(/不是[^。！？]{0,30}?而是/g) || []).length;
  if (faqContrast > LIMITS.contrast) errs.push(`FAQ「不是…而是…」${faqContrast} > ${LIMITS.contrast}`);
  // 每篇至少一张图：案例讲的是现场发生的事，纯文字读者只能听我们说。
  if (!/<CaseFig[\s>]/.test(src)) errs.push("缺少 <CaseFig>：每篇正文至少一张场景还原或证据图");
  const fatStops = shift.filter((t) => t.length > LIMITS.shiftStop);
  if (fatStops.length) errs.push(`CaseShift 站点超 ${LIMITS.shiftStop} 字：${fatStops.join("、")}`);

  /* 过程中的摩擦:不强制每篇都有(没有真实素材就不许编),
     但写了就必须三段齐全——只写「起初以为」不写「后来怎么过的」,
     等于把读者留在焦虑里,比不写更糟。 */
  const frBlock = src.match(/<CaseFriction([\s\S]*?)\/>/);
  if (frBlock) {
    for (const f of ["title", "expected", "actual", "resolution"])
      if (!new RegExp(`${f}=`).test(frBlock[1])) errs.push(`CaseFriction 缺 ${f}`);
    const fat = fr.filter((t) => t.length > LIMITS.frSeg);
    if (fat.length)
      errs.push(`CaseFriction 单段超 ${LIMITS.frSeg} 字 ${fat.length} 处（最长 ${Math.max(...fat.map((t) => t.length))}），写长就成公关稿`);
  }

  // 适用性判断:必须存在,且必须写「不适用」。
  const fitBlock = src.match(/<CaseFit([\s\S]*?)\/>/);
  if (!fitBlock) {
    errs.push("缺少 <CaseFit>：读者读完结果会问「我这儿成立吗」，必须当场回答");
  } else {
    const arr = (name) => {
      const m = fitBlock[1].match(new RegExp(`${name}=\\{\\[([\\s\\S]*?)\\]\\}`));
      return m ? [...m[1].matchAll(/["'`]([^"'`]+)["'`]/g)].map((x) => x[1]) : [];
    };
    const yes = arr("fit");
    const no = arr("unfit");
    if (!yes.length) errs.push("CaseFit 缺 fit（适用条件）");
    if (!no.length) errs.push("CaseFit 缺 unfit：只写适用不写不适用，等于一份战报");
    for (const [n, list] of [["fit", yes], ["unfit", no]])
      if (list.length > LIMITS.fitItem)
        errs.push(`CaseFit ${n} ${list.length} 条 > ${LIMITS.fitItem}，条数一多就从判断退化成清单`);
  }

  // 篇幅
  if (body.length > LIMITS.body) errs.push(`正文 ${body.length} 字 > ${LIMITS.body}`);

  // 句长
  const sents = paras.flatMap(sentences);
  const longs = sents.filter((s) => s.length > LIMITS.sentence);
  if (longs.length) {
    errs.push(`超长句 ${longs.length} 句（最长 ${Math.max(...longs.map((s) => s.length))} 字）`);
    for (const s of longs.slice(0, 3)) errs.push(`  └ ${s.slice(0, 46)}…`);
  }

  // 破折号 / 修正式句型
  const dash = (all.match(/——/g) || []).length;
  if (dash > LIMITS.dash) errs.push(`破折号 ${dash} > ${LIMITS.dash}`);
  const contrast = (all.match(/不是[^。！？]{0,30}?而是/g) || []).length;
  if (contrast > LIMITS.contrast) errs.push(`「不是…而是…」${contrast} > ${LIMITS.contrast}`);

  // 禁用词(先剔除无害词组,见 BANNED_SAFE)
  let scan = all;
  for (const s of BANNED_SAFE) scan = scan.split(s).join("");
  for (const w of BANNED) if (scan.includes(w)) errs.push(`禁用词「${w}」`);
  // 监管机关名称:含 SEO 字段一起查,seoTitle/metaDescription 会直接进搜索结果,
  // 风险比正文更高,不能只扫正文。
  for (const w of BANNED_REGULATOR)
    if (all.includes(w)) errs.push(`监管机关名称「${w}」不得出现在对外文案，改用「外部核查」`);

  // 半角标点（代码之外的中文正文里不应出现）
  const halfw = (all.match(/[a-zA-Z\u4e00-\u9fa5],|[\u4e00-\u9fa5]:/g) || []).length;
  if (halfw) errs.push(`半角标点 ${halfw} 处`);

  // CaseWins
  if (wins.length > LIMITS.winCount) errs.push(`CaseWins ${wins.length} 条 > ${LIMITS.winCount}`);
  const fatWins = wins.filter((w) => w.length > LIMITS.winItem);
  if (fatWins.length) errs.push(`CaseWins 超 ${LIMITS.winItem} 字 ${fatWins.length} 条（最长 ${Math.max(...fatWins.map((w) => w.length))}）`);

  // AI 出场位置（按读者实际阅读顺序，含 CaseWins / CaseFlow）
  const idx = AI_TOKENS.map((t) => reading.indexOf(t)).filter((i) => i >= 0);
  const aiPos = idx.length ? Math.min(...idx) / reading.length : 1;
  if (aiPos > LIMITS.aiFirst) errs.push(`AI 首次出场在全文 ${(aiPos * 100).toFixed(0)}% > ${LIMITS.aiFirst * 100}%`);

  // 数字重复
  const nums = {};
  for (const m of all.matchAll(/\d[\d,.]*\s*(?:%|次|人|个|家|项|台|分钟|小时|万㎡|㎡)?/g)) {
    const k = m[0].trim();
    if (k.length < 2) continue;
    nums[k] = (nums[k] || 0) + 1;
  }
  const hot = Object.entries(nums).filter(([, n]) => n > LIMITS.numRepeat);
  if (hot.length) errs.push(`数字重复超 ${LIMITS.numRepeat} 次：${hot.map(([k, n]) => `${k}×${n}`).join("、")}`);

  rows.push({ slug, body: body.length, sents: sents.length, max: sents.length ? Math.max(...sents.map((s) => s.length)) : 0, dash, ai: `${(aiPos * 100).toFixed(0)}%`, ok: errs.length === 0 });
  if (errs.length) {
    fail++;
    console.log(`\n✗ ${slug}`);
    for (const e of errs) console.log(`   ${e}`);
  }
}

console.log("\n slug".padEnd(44) + "正文".padStart(6) + "句数".padStart(6) + "最长".padStart(6) + "破折".padStart(6) + "AI".padStart(7));
for (const r of rows) {
  console.log(
    `${r.ok ? " ✓" : " ✗"} ${r.slug}`.padEnd(44) +
      String(r.body).padStart(6) + String(r.sents).padStart(6) + String(r.max).padStart(6) +
      String(r.dash).padStart(6) + String(r.ai).padStart(7)
  );
}
console.log(`\n${rows.length - fail}/${rows.length} 通过`);
process.exit(fail ? 1 : 0);
