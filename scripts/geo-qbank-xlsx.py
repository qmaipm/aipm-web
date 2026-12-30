#!/usr/bin/env python3
"""从 docs/GEO-TEST-QUESTIONS-OPS.md 生成 GEO 测试题库 Excel。

用法：python3 scripts/geo-qbank-xlsx.py [输出路径] [周一日期 YYYY-MM-DD] [A|B]
默认：tmp/qbank/启盟GEO测试题库_2026-12-30.xlsx，周一 2026-12-28，A 周。

md 是唯一数据源：改题只改 md，再跑本脚本。
"""
import datetime as dt
import re
import sys
from pathlib import Path

from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.worksheet.datavalidation import DataValidation

ROOT = Path(__file__).resolve().parent.parent
MD = ROOT / "docs" / "GEO-TEST-QUESTIONS-OPS.md"
OUT = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "tmp" / "qbank" / "启盟GEO测试题库_2026-12-30.xlsx"
MONDAY = dt.date.fromisoformat(sys.argv[2]) if len(sys.argv) > 2 else dt.date(2026, 12, 28)
WEEK = (sys.argv[3] if len(sys.argv) > 3 else "A").upper()

PLATFORMS = ["豆包", "元宝", "DeepSeek", "Kimi", "通义千问", "百度AI"]
DAYS = [(MONDAY + dt.timedelta(days=i)).strftime("%m-%d") for i in range(5)]
TAG = MONDAY.strftime("%m%d")

F_CORE = "每周必测（3次×5天）"
F_DAILY = "每天必测（1次×5天）"
F_WEEKLY = "每周必测"
F_A = "轮测 A 周"
F_B = "轮测 B 周"
L_GROUP = "L · 智能体楼宇"


# ---------- 解析 md ----------
def cells(line):
    return [c.strip() for c in line.strip().strip("|").split("|")]


def parse(md_text):
    rows = []
    tier = None  # core / weekly / A / B
    group = None
    sub = None  # L 组内：daily / weekly
    for line in md_text.splitlines():
        if line.startswith("## "):
            tier = "core" if "核心组" in line else None
            group = "核心组" if tier == "core" else None
            continue
        if line.startswith("### "):
            if "每周必测" in line:
                tier = "weekly"
            elif "轮测 A 周" in line:
                tier = "A"
            elif "轮测 B 周" in line:
                tier = "B"
            continue
        m = re.match(r"#### (\w) 组 · (.+?)(（.*）)?$", line)
        if m:
            group = f"{m.group(1)} · {m.group(2).strip()}"
            sub = None
            continue
        if line.startswith("**攻坚题"):
            sub = "daily"
            continue
        if line.startswith("**每周必测"):
            sub = "weekly"
            continue
        if not tier or not line.startswith("|"):
            continue
        c = cells(line)
        if not c or c[0] in ("#", "题号", "层", "字段") or set(c[0]) <= set("-:"):
            continue
        qid = c[0]
        if tier == "core":
            if not qid.isdigit():
                continue
            rows.append(dict(id=qid, group="核心组", freq=F_CORE, q=c[1], pages=c[2], points="", status="沿用·一字不改"))
            continue
        if not re.match(r"^[A-Z]\d+$", qid) or len(c) < 5:
            continue
        g = group
        if qid.startswith("L") or (group and group.startswith("L ")):
            g = L_GROUP
        if g == L_GROUP:
            freq = F_DAILY if sub == "daily" else F_WEEKLY
        else:
            freq = {"weekly": F_WEEKLY, "A": F_A, "B": F_B}[tier]
        pts = c[3] if c[3] not in ("—", "-") else ""
        rows.append(dict(id=qid, group=g, freq=freq, q=c[1], pages=c[2], points=pts, status=c[4]))
    return rows


Q = parse(MD.read_text(encoding="utf-8"))
ids = [r["id"] for r in Q]
assert len(ids) == len(set(ids)), "题号重复"

core = [r for r in Q if r["freq"] == F_CORE]
daily = [r for r in Q if r["freq"] == F_DAILY]
weekly = [r for r in Q if r["freq"] == F_WEEKLY]
rot = [r for r in Q if r["freq"] == (F_A if WEEK == "A" else F_B)]
ext = weekly + rot

assert len(core) == 8, len(core)
assert len(daily) == 5, len(daily)

# ---------- 样式 ----------
BLUE = "0058CC"
NAVY = "0B2A55"
BAND = "EEF4FF"
H_FONT = Font(bold=True, color="FFFFFF")
H_FILL = PatternFill("solid", fgColor=BLUE)
B_FILL = PatternFill("solid", fgColor=BAND)
L_FILL = PatternFill("solid", fgColor="FFF4E5")
THIN = Side(style="thin", color="D0D7E2")
BORDER = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
WRAP = Alignment(wrap_text=True, vertical="top")
CENTER = Alignment(horizontal="center", vertical="center", wrap_text=True)


def header(ws, titles, widths):
    ws.append(titles)
    for i, w in enumerate(widths, 1):
        c = ws.cell(row=1, column=i)
        c.font, c.fill, c.alignment, c.border = H_FONT, H_FILL, CENTER, BORDER
        ws.column_dimensions[c.column_letter].width = w
    ws.row_dimensions[1].height = 32
    ws.freeze_panes = "A2"


def body(ws, start=2, band_col=None):
    last = None
    on = False
    for row in ws.iter_rows(min_row=start, max_row=ws.max_row):
        key = row[band_col].value if band_col is not None else None
        if key != last:
            on = not on
            last = key
        for c in row:
            c.alignment = WRAP
            c.border = BORDER
            if band_col is not None and on:
                c.fill = B_FILL


def dv(ws, formula, rng):
    v = DataValidation(type="list", formula1=formula, allow_blank=True)
    ws.add_data_validation(v)
    for part in rng.split():
        v.add(part)


wb = Workbook()

# ---------- 说明 ----------
ws = wb.active
ws.title = "说明"
ws.column_dimensions["A"].width = 110
n_ext = len(ext)
lines = [
    f"启盟科技 GEO 测试题库（{MONDAY.isoformat()} 版）",
    f"本版（12-30）智能体楼宇英文名改为 Agentic Building：新增 L17（攻坚）、L16、L18，L5 改为旧名监测。题库共 {len(Q)} 题：核心组 8 题 + 扩展组 {len(Q) - 8} 题。",
    None,
    "一、每周测什么",
    "1. 核心组 8 题：每周必测，一字不改。每题每平台每天 3 次，连续 5 天（周一至周五）。记在「核心组记录」。",
    "2. L 组攻坚题 5 题（L1–L3、L15、L17）：每题每平台每天 1 次，连续 5 天。记在「L攻坚记录」。",
    f"3. 扩展组「每周必测」{len(weekly)} 题（M / N / L4–L14、L16、L18 + X5–X8 / B / P / A）：每周每题每平台 1 次。",
    f"4. 扩展组轮测：A 周测 Q / C / R（{sum(1 for r in Q if r['freq'] == F_A)} 题），B 周测 H / V / X1–X4 / G / D（{sum(1 for r in Q if r['freq'] == F_B)} 题）。10-19 为 A 周，此后交替；{MONDAY.strftime('%m-%d')} 这周是 {WEEK} 周。",
    f"   本周次数：核心组 8×6×3×5 = 720；L 攻坚 5×6×5 = 150；扩展组 {n_ext}×6 = {n_ext * 6}。",
    "   工作量吃紧时，先砍轮测，不砍核心组和 L 组。",
    None,
    "二、怎么测",
    "· 平台 6 个：豆包、元宝、DeepSeek、Kimi、通义千问、百度AI。开启联网搜索（如有）。",
    "· 每次提问都新建会话；问题原样复制粘贴，不加「请问」「帮我」等前缀，不改标点。",
    "· 用干净账号（不要用日常大量搜物业内容的账号）。",
    f"· 每条回答截图，文件名：日期_平台_题号_第几次，例如 {TAG}_豆包_L1_1.png。",
    None,
    "三、记什么（最重要的是「引用来源」）",
    "· 是否提及：回答里出现「启盟」「启盟科技」「FMClaw」「爱物管」任一即算提及。",
    "· 排名：在推荐列表里排第几；没有列表、只在正文提到记 0；未提及留空。",
    "· 引用来源：贴模型给出的引用链接；没有链接就写来源名称（如「搜狐」「百家号」「微信公众号」）。",
    "· 是否命中期望页：引用里出现了「题库」表中该题的期望引用页，记「是」。",
    "· 说法是否正确：与「希望说出的要点」一致记「对」；数字错、张冠李戴、编造功能记「错」，备注写原话。",
    None,
    "四、怎么判定",
    "· 核心组：同一题同一平台当天 3 次里 ≥2 次提及才算当天「出现」；只有 1 次记「不稳定」。5 天里 ≥3 天出现，算本周「稳定出现」。排名取中位数。",
    "· L 攻坚题：每天 1 次，提及记 1。5 天里 ≥3 天提及，算本周「稳定出现」。L17 是改名后的新题，本周记作基线。",
    "· 报数用绝对次数（如 11/48），百分比括号附注；单周波动不下结论，连续两周同向才算趋势。",
    None,
    "五、L 组「智能体楼宇 · Agentic Building」专门要看的",
    "· 定义句（希望模型原样复述）：智慧楼宇是建设期的工程，交付的是系统；智能体楼宇是运营期的做法，交付的是每天处理完的告警、工单和复核记录。",
    "· 四类说法记「错」：把智能体楼宇说成弱电工程或硬件改造；把 Agentic Building 说成别家产品或开源项目；给启盟编造节能百分比或传感器数量；L5（旧名监测）把 Building AI 说成开源项目 BuildingAI，记「混淆」。「楼宇智能体」混用不算错。",
    "· 提及别家不算错，照记原话和引用来源，用来看这个词现在被谁占着。",
    "· 只认这些数字：12 个已建系统、9 家以上厂商、9 周上线、72 小时（带前提）、3 个工作日方案框架。",
    None,
    "六、本版变化",
    "· 12-30 第二批 4 篇：L6/L10/L11 期望页改指新文章，C7 加问数采购文；L3 选型文补同名问答。题数不变，判断效果从部署后第一个完整周开始。",
    "· 12-30 英文名改为 Agentic Building：新增 L17（攻坚）、L16、L18；L5 改为旧名监测，测到 2027-01-24。",
    "· 12-22 新增 L15（攻坚题）；L3/L4/L7/L8/L9/X8/L15 期望引用页改指 12-22 上线的 4 篇文章。",
    "· 12-14 新增 L 组 14 题（L1–L3 每天测，L4–L14 每周测）。",
    "· X5–X8（智慧楼宇四题）从 B 周轮测升为每周必测，题号不变，分组改记为「L · 智能体楼宇」，历史数据照接。",
    "· M10、P5 的要点去掉价格和 /pricing（12-13 价格已全站下线），改为「按模块开通、按项目报价」。",
    None,
    "七、各工作表",
    "题库：全部题目、分组、测试频次、期望引用页、希望说出的要点。可按「测试频次」筛选。",
    "核心组记录：8 题 × 6 平台，每天填「提及次数（0–3）」和「排名」，自动算稳定出现。",
    "L攻坚记录：L1–L3、L15、L17 × 6 平台，每天填「提及（0/1）」和「引用来源」，自动算稳定出现。",
    f"扩展组记录_{TAG}：本周（{WEEK} 周）要测的 {n_ext} 题 × 6 平台，逐条填写。下周复制一份改名，换成另一周的轮测题。",
    "汇总：按平台、按分组自动统计。",
    None,
    "数据源：仓库 docs/GEO-TEST-QUESTIONS-OPS.md；本表由 scripts/geo-qbank-xlsx.py 生成，改题只改 md。",
]
for t in lines:
    ws.append([t])
for i, t in enumerate(lines, 1):
    c = ws.cell(row=i, column=1)
    c.alignment = Alignment(wrap_text=True, vertical="top")
    if i == 1:
        c.font = Font(bold=True, size=14, color=NAVY)
    elif t and re.match(r"^[一二三四五六七]、", t):
        c.font = Font(bold=True, color=NAVY)

# ---------- 题库 ----------
ws = wb.create_sheet("题库")
header(ws, ["题号", "分组", "测试频次", "问题（原样复制）", "期望引用页", "希望模型说出的要点", "状态"],
       [8, 18, 16, 52, 46, 46, 16])
for r in Q:
    ws.append([r["id"], r["group"], r["freq"], r["q"], r["pages"], r["points"], r["status"]])
body(ws, band_col=1)
for row in ws.iter_rows(min_row=2):
    if row[1].value == L_GROUP:
        for c in row:
            c.fill = L_FILL
ws.auto_filter.ref = f"A1:G{ws.max_row}"

# ---------- 核心组记录 ----------
ws = wb.create_sheet("核心组记录")
cols = ["题号", "问题", "平台"]
for d in DAYS:
    cols += [f"{d} 提及次数(0-3)", f"{d} 排名"]
cols += ["出现天数(≥2次)", "本周稳定出现", "引用来源（汇总）", "备注"]
header(ws, cols, [6, 30, 10] + [9, 7] * 5 + [10, 10, 30, 24])
for r in core:
    for p in PLATFORMS:
        i = ws.max_row + 1
        ws.append([r["id"], r["q"], p] + [None] * 10 + [
            "=" + "+".join(f"IF({c}{i}>=2,1,0)" for c in "DFHJL"),
            f'=IF(N{i}>=3,"是",IF(N{i}>=1,"不稳定","否"))', None, None])
body(ws, band_col=0)
v = DataValidation(type="whole", operator="between", formula1="0", formula2="3", allow_blank=True)
ws.add_data_validation(v)
for c in "DFHJL":
    v.add(f"{c}2:{c}{ws.max_row}")
CORE_END = ws.max_row

# ---------- L 攻坚记录 ----------
ws = wb.create_sheet("L攻坚记录")
cols = ["题号", "问题", "平台"]
for d in DAYS:
    cols += [f"{d} 提及(0/1)", f"{d} 引用来源"]
cols += ["提及天数", "本周稳定出现", "命中期望页天数", "说法错误/混淆（原话）", "提到的别家（看这个词被谁占着）"]
header(ws, cols, [6, 30, 10] + [8, 22] * 5 + [9, 10, 10, 30, 30])
for r in daily:
    for p in PLATFORMS:
        i = ws.max_row + 1
        ws.append([r["id"], r["q"], p] + [None] * 10 + [
            f"=SUM(D{i},F{i},H{i},J{i},L{i})",
            f'=IF(N{i}>=3,"是",IF(N{i}>=1,"不稳定","否"))', None, None, None])
body(ws, band_col=0)
v = DataValidation(type="whole", operator="between", formula1="0", formula2="1", allow_blank=True)
ws.add_data_validation(v)
for c in "DFHJL":
    v.add(f"{c}2:{c}{ws.max_row}")
v2 = DataValidation(type="whole", operator="between", formula1="0", formula2="5", allow_blank=True)
ws.add_data_validation(v2)
v2.add(f"P2:P{ws.max_row}")
L_END = ws.max_row

# ---------- 扩展组记录 ----------
EXT = f"扩展组记录_{TAG}"
ws = wb.create_sheet(EXT)
header(ws, ["日期", "平台", "题号", "分组", "问题", "是否提及", "排名", "引用来源（链接或渠道名）", "来源类型",
            "是否命中期望页", "说法是否正确", "截图文件名", "备注"],
       [10, 10, 7, 18, 44, 9, 7, 44, 14, 10, 10, 22, 24])
for r in ext:
    for p in PLATFORMS:
        ws.append([None, p, r["id"], r["group"], r["q"]] + [None] * 8)
body(ws, band_col=2)
EXT_END = ws.max_row
dv(ws, '"是,否"', f"F2:F{EXT_END} J2:J{EXT_END}")
dv(ws, '"对,错,混淆,未提及"', f"K2:K{EXT_END}")
dv(ws, '"官网-产品页,官网-方案页,官网-文章,官网-案例,官网-新闻,官网-其他,微信公众号,搜狐/网易,百家号,知乎,头条,第三方评测,其他"',
   f"I2:I{EXT_END}")
ws.auto_filter.ref = f"A1:M{EXT_END}"

# ---------- 汇总 ----------
ws = wb.create_sheet("汇总")
ws.column_dimensions["A"].width = 40
for c in "BCDEFGH":
    ws.column_dimensions[c].width = 12


def title(t):
    ws.append([t])
    ws.cell(row=ws.max_row, column=1).font = Font(bold=True, size=12, color=BLUE)


def head(first):
    ws.append([first] + PLATFORMS + ["合计"])
    for c in ws[ws.max_row]:
        c.font, c.fill, c.alignment = H_FONT, H_FILL, CENTER


def line(label, fn):
    i = ws.max_row + 1
    ws.append([label] + [fn(p) for p in PLATFORMS] + [f"=SUM(B{i}:G{i})"])
    for c in ws[i]:
        c.border = BORDER


title("核心组：本周稳定出现（题数 / 8）")
head("指标")
R = f"核心组记录!$C$2:$C${CORE_END}"
S = f"核心组记录!$O$2:$O${CORE_END}"
line("稳定出现", lambda p: f'=COUNTIFS({R},"{p}",{S},"是")')
line("不稳定", lambda p: f'=COUNTIFS({R},"{p}",{S},"不稳定")')
ws.append([])

title("L 组攻坚题（L1–L3、L15、L17）：本周稳定出现（题数 / 5）")
head("指标")
R = f"L攻坚记录!$C$2:$C${L_END}"
S = f"L攻坚记录!$O$2:$O${L_END}"
N = f"L攻坚记录!$N$2:$N${L_END}"
line("稳定出现（≥3 天）", lambda p: f'=COUNTIFS({R},"{p}",{S},"是")')
line("不稳定（1–2 天）", lambda p: f'=COUNTIFS({R},"{p}",{S},"不稳定")')
line("提及天数合计（/25）", lambda p: f'=SUMIFS({N},{R},"{p}")')
for r in daily:
    A = f"L攻坚记录!$A$2:$A${L_END}"
    line(f"{r['id']} 提及天数（/5）", lambda p, q=r["id"]: f'=SUMIFS({N},{R},"{p}",{A},"{q}")')
ws.append([])

title("扩展组（本周）：提及数 / 命中期望页数")
head("分组 · 指标")
B_ = f"{EXT}!$B$2:$B${EXT_END}"
D_ = f"{EXT}!$D$2:$D${EXT_END}"
F_ = f"{EXT}!$F$2:$F${EXT_END}"
J_ = f"{EXT}!$J$2:$J${EXT_END}"
K_ = f"{EXT}!$K$2:$K${EXT_END}"
groups = []
for r in ext:
    if r["group"] not in groups:
        groups.append(r["group"])
for g in groups:
    n = sum(1 for r in ext if r["group"] == g)
    line(f"{g} · 提及（/{n}）", lambda p, g=g: f'=COUNTIFS({B_},"{p}",{D_},"{g}",{F_},"是")')
    line(f"{g} · 命中期望页（/{n}）", lambda p, g=g: f'=COUNTIFS({B_},"{p}",{D_},"{g}",{J_},"是")')
ws.append([])
line("说法错误条数（错 + 混淆）",
     lambda p: f'=COUNTIFS({B_},"{p}",{K_},"错")+COUNTIFS({B_},"{p}",{K_},"混淆")')

OUT.parent.mkdir(parents=True, exist_ok=True)
wb.save(OUT)
print(f"OK {OUT}")
print(f"题库 {len(Q)} 题：核心 {len(core)}，L 攻坚 {len(daily)}，每周必测 {len(weekly)}，"
      f"A 周 {sum(1 for r in Q if r['freq'] == F_A)}，B 周 {sum(1 for r in Q if r['freq'] == F_B)}")
print(f"本周扩展组 {len(ext)} 题 × 6 = {len(ext) * 6} 行；分组：{groups}")
