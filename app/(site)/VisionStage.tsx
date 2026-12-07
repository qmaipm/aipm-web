"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * 首页愿景段（2026-12-07 第二版）：全站唯一的深色重点段，讲启盟「三步走」。
 * 2.5D 等轴场景，滚动驱动，三幕与左侧三章同步：
 *   ① 盘活楼宇（Building AI）：玻璃楼体里各管各的子系统依次点亮，沿楼层接进中央竖井；
 *      顶上虚线的一层是「今后新增的系统」，最后接入。窗户随之亮起（楼活了）。
 *      竖井出楼，汇入右上方的「FMClaw™ 行业数据本体」：空间 / 设备 / 工单 / 人员 / 能耗 / 合同 六类实体。
 *   ② 智能体办事：本体下方的智能体面板，三条业务线循环「发现 → 派单 → 处理 → 复核」，
 *      楼里对应的系统先亮蓝色告警环，复核后亮绿色。
 *   ③ 项目大脑：本体中心变成项目大脑（光晕 + 轨道），沿右侧指令线下到现场；
 *      配送机器人、清洁机器人、四足机器人按规划路径出发，到点打勾。
 * 全部在 680×580 的设计坐标里绘制，整体等比缩放。只用品牌蓝 + 完成绿 + 窗光暖白。
 * 降级：窄屏 / 无 sticky 空间时进入视口后自动播放一遍；prefers-reduced-motion 直接静态呈现终态。
 */

type Chapter = { no: string; title: string; body: ReactNode; link: ReactNode };
type RGB = [number, number, number];
type Pt = { x: number; y: number };
type Path = { pts: Pt[]; seg: number[]; len: number };

const BLUE: RGB = [111, 168, 255];
const GREEN: RGB = [61, 214, 165];
const WARM: RGB = [255, 228, 186];
const BG = "#0B1714";

const DW = 680, DH = 580;
const K = 54, CX = K * Math.cos(Math.PI / 6), SY = K * 0.5;
const OX = 210, OY = 330;
const FA = 3, FB = 2.2;            // 楼体占地（等轴坐标）
const NF = 8, FH = 0.55;           // 层数 / 层高
const TOP = NF * FH, GTOP = TOP + FH; // 屋面 / 新增层顶
const HX = 510, HY = 128, HR = 14, RX = 82, RY = 50; // 本体中心与实体环
const PX0 = 392, PX1 = 640, PT = 204, RH = 38;      // 智能体面板
const RAILX = 656;

const SYS = ["停车", "门禁", "消防", "能耗", "安防", "电梯", "照明", "暖通"]; // 由下到上
const ENT = [
  { k: "设备", ang: 0 }, { k: "能耗", ang: 60 }, { k: "工单", ang: 120 },
  { k: "人员", ang: 180 }, { k: "空间", ang: 240 }, { k: "合同", ang: 300 },
];
const LANES = [
  { k: "物业服务", n: 1 },
  { k: "设备运维", n: 7 },
  { k: "产业与用户服务", n: 0 },
];
const STEPS = ["发现", "派单", "处理", "复核"];

const col = (c: RGB, a: number) => `rgba(${c[0]},${c[1]},${c[2]},${Math.max(0, Math.min(1, a))})`;
const wht = (a: number) => `rgba(255,255,255,${Math.max(0, Math.min(1, a))})`;
const clamp = (v: number) => Math.max(0, Math.min(1, v));
const ease = (v: number) => v * v * (3 - 2 * v);
const easeIO = (v: number) => (v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2);
const iso = (x: number, y: number, z = 0): Pt => ({ x: OX + (x - y) * CX, y: OY + (x + y) * SY - z * K });

const mkPath = (pts: Pt[]): Path => {
  const seg: number[] = [];
  let len = 0;
  for (let i = 1; i < pts.length; i++) {
    const d = Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
    seg.push(d); len += d;
  }
  return { pts, seg, len };
};
const at = (p: Path, u: number): Pt => {
  let d = clamp(u) * p.len;
  for (let i = 0; i < p.seg.length; i++) {
    if (d <= p.seg[i] || i === p.seg.length - 1) {
      const k = p.seg[i] ? Math.min(1, d / p.seg[i]) : 0;
      const A = p.pts[i], B = p.pts[i + 1];
      return { x: A.x + (B.x - A.x) * k, y: A.y + (B.y - A.y) * k };
    }
    d -= p.seg[i];
  }
  return p.pts[p.pts.length - 1];
};

const stageOf = (p: number) => (p < 0.08 ? 0 : p < 0.38 ? 1 : p < 0.62 ? 2 : p < 0.86 ? 3 : 4);

function mulberry(seed: number) {
  let a = seed;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export default function VisionStage({
  en, zh, note, chapters, close, film,
}: {
  en: string;
  zh: ReactNode;
  note: ReactNode;
  chapters: Chapter[];
  close: ReactNode;
  film: ReactNode;
}) {
  const secRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progRef = useRef(1); // SSR / 无 JS：终态
  const [stage, setStage] = useState(4);

  useEffect(() => {
    const sec = secRef.current;
    const canvas = canvasRef.current;
    if (!sec || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scrollMode = () => window.matchMedia("(min-width: 981px) and (min-height: 640px)").matches && !reduce;
    sec.dataset.mode = scrollMode() ? "scroll" : "auto";

    /* ---------- 光点贴图（叠加混合） ---------- */
    const sprite = (c: RGB) => {
      const s = document.createElement("canvas");
      s.width = s.height = 64;
      const g = s.getContext("2d");
      if (g) {
        const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
        gr.addColorStop(0, col(c, 1)); gr.addColorStop(0.22, col(c, 0.5)); gr.addColorStop(1, col(c, 0));
        g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
      }
      return s;
    };
    const SB = sprite(BLUE), SG = sprite(GREEN), SW = sprite(WARM);

    /* ---------- 静态几何 ---------- */
    const markers = Array.from({ length: NF + 1 }, (_, i) => {
      const z = (i + 0.5) * FH;
      return { k: i < NF ? SYS[i] : "新增系统", ghost: i === NF, z, p: iso(0.35, FB, z), c: iso(1.5, 1.1, z) };
    });
    const coreX = iso(1.5, 1.1, 0).x;
    const routeTail: Pt[] = [{ x: coreX, y: 52 }, { x: HX, y: 52 }, { x: HX, y: HY - HR }];
    const spinePath = mkPath([markers[0].c, ...routeTail]);
    const mFull = markers.map((m) => mkPath([m.p, m.c, ...routeTail]));
    const mInner = markers.map((m) => mkPath([m.p, m.c]));
    const ents = ENT.map((e) => {
      const r = (e.ang * Math.PI) / 180;
      return { k: e.k, x: HX + RX * Math.cos(r), y: HY + RY * Math.sin(r), cos: Math.cos(r), ang: e.ang };
    });
    const entPaths = ents.map((e) => mkPath([{ x: HX, y: HY }, { x: e.x, y: e.y }]));
    const gCorner = iso(6.2, -2.6);
    const railPts: Pt[] = [{ x: HX + HR, y: HY }, { x: RAILX, y: HY }, { x: RAILX, y: gCorner.y }, gCorner];
    const railPath = mkPath(railPts);
    const zone = [iso(3.6, 0.2), iso(6.2, 0.2), iso(6.2, -2.6), iso(3.6, -2.6)];
    const busPts: Pt[] = [{ x: HX, y: HY + HR }, { x: HX, y: 196 }, { x: PX0 - 8, y: 196 }, { x: PX0 - 8, y: PT + RH * 2.5 }];

    const rnd = mulberry(11);
    const windows: { p: Pt; f: number; lit: boolean; side: 0 | 1 }[] = [];
    for (let f = 0; f < NF; f++) {
      const z = (f + 0.5) * FH;
      for (let x = 0.78; x < FA - 0.1; x += 0.3) windows.push({ p: iso(x, FB, z), f, lit: rnd() < 0.46, side: 0 });
      for (let y = 0.22; y < FB - 0.1; y += 0.3) windows.push({ p: iso(FA, y, z), f, lit: rnd() < 0.46, side: 1 });
    }

    type Bot = { kind: "bot" | "clean" | "dog"; A: [number, number]; C: [number, number]; B: [number, number]; T: number; o: number };
    const bots: Bot[] = [
      { kind: "bot", A: [3.9, 0.0], C: [5.9, 0.0], B: [5.9, -1.0], T: 7600, o: 0 },
      { kind: "clean", A: [4.0, -2.3], C: [4.0, -1.25], B: [5.2, -1.25], T: 8200, o: 2700 },
      { kind: "dog", A: [4.9, -2.35], C: [5.95, -2.35], B: [5.95, -1.55], T: 7000, o: 5200 },
    ];

    /* ---------- 视口 ---------- */
    let W = 0, H = 0, dpr = 1, sc = 1, offX = 0, offY = 0, narrow = false, FF = "sans-serif";
    let grid: HTMLCanvasElement | null = null;
    const fz = (b: number) => (narrow ? b * 1.6 : b * Math.max(1, 0.92 / sc));
    const font = (w: number, b: number) => { ctx.font = `${w} ${fz(b)}px ${FF}`; };
    const design = () => ctx.setTransform(dpr * sc, 0, 0, dpr * sc, dpr * offX, dpr * offY);

    const buildGrid = () => {
      grid = document.createElement("canvas");
      grid.width = canvas.width; grid.height = canvas.height;
      const g = grid.getContext("2d");
      if (!g) return;
      g.setTransform(dpr * sc, 0, 0, dpr * sc, dpr * offX, dpr * offY);
      g.lineWidth = 1;
      const segA = (mx: number, my: number) => {
        const d = Math.hypot((mx - 3) / 6.2, (my - 0.2) / 4.6);
        return 0.085 * Math.pow(Math.max(0, 1 - d), 1.5);
      };
      const inside = (x: number, y: number) => x > -0.01 && x < FA + 0.01 && y > -0.01 && y < FB + 0.01;
      const st = 0.25;
      for (let gx = -3; gx <= 9.01; gx += 0.5) {
        for (let y = -4; y < 5; y += st) {
          if (inside(gx, y + st / 2)) continue;
          const a = segA(gx, y + st / 2); if (a < 0.004) continue;
          const p1 = iso(gx, y), p2 = iso(gx, y + st);
          g.strokeStyle = wht(a); g.beginPath(); g.moveTo(p1.x, p1.y); g.lineTo(p2.x, p2.y); g.stroke();
        }
      }
      for (let gy = -4; gy <= 5.01; gy += 0.5) {
        for (let x = -3; x < 9; x += st) {
          if (inside(x + st / 2, gy)) continue;
          const a = segA(x + st / 2, gy); if (a < 0.004) continue;
          const p1 = iso(x, gy), p2 = iso(x + st, gy);
          g.strokeStyle = wht(a); g.beginPath(); g.moveTo(p1.x, p1.y); g.lineTo(p2.x, p2.y); g.stroke();
        }
      }
    };

    const build = () => {
      const r = canvas.getBoundingClientRect();
      W = r.width; H = r.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      sc = Math.min(W / DW, H / DH);
      offX = (W - DW * sc) / 2; offY = (H - DH * sc) / 2;
      narrow = sc < 0.62;
      FF = getComputedStyle(sec).fontFamily || FF;
      buildGrid();
    };

    /* ---------- 绘图工具 ---------- */
    const line = (a: Pt, b: Pt) => { ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); };
    const poly = (pts: Pt[], close = true) => {
      ctx.beginPath(); ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
      if (close) ctx.closePath();
    };
    const dot = (x: number, y: number, r: number) => { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); };
    const ring = (x: number, y: number, r: number) => { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke(); };
    const glow = (s: HTMLCanvasElement, x: number, y: number, r: number, a: number) => {
      if (a <= 0.003) return;
      ctx.globalCompositeOperation = "lighter"; ctx.globalAlpha = Math.min(1, a);
      ctx.drawImage(s, x - r, y - r, r * 2, r * 2);
      ctx.globalAlpha = 1; ctx.globalCompositeOperation = "source-over";
    };
    const spark = (x: number, y: number, a: number, s = SB) => {
      glow(s, x, y, 9, 0.75 * a);
      ctx.fillStyle = wht(0.95 * a); dot(x, y, 1.3);
    };
    const strokeTo = (p: Path, u: number) => {
      if (u <= 0) return;
      const d = u * p.len;
      ctx.beginPath(); ctx.moveTo(p.pts[0].x, p.pts[0].y);
      let acc = 0;
      for (let i = 0; i < p.seg.length; i++) {
        const A = p.pts[i], B = p.pts[i + 1];
        if (acc + p.seg[i] >= d) {
          const k = p.seg[i] ? (d - acc) / p.seg[i] : 0;
          ctx.lineTo(A.x + (B.x - A.x) * k, A.y + (B.y - A.y) * k); break;
        }
        ctx.lineTo(B.x, B.y); acc += p.seg[i];
      }
      ctx.stroke();
    };
    const rr = (x: number, y: number, w: number, h: number, r: number) => {
      ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
    };
    const check = (x: number, y: number, r: number, a: number) => {
      if (a <= 0) return;
      glow(SG, x, y, r * 3, 0.45 * a);
      ctx.fillStyle = col(GREEN, a); dot(x, y, r);
      ctx.strokeStyle = `rgba(11,23,20,${a})`; ctx.lineWidth = Math.max(1.3, r * 0.3); ctx.lineCap = "round"; ctx.lineJoin = "round";
      ctx.beginPath(); ctx.moveTo(x - r * 0.42, y + r * 0.02); ctx.lineTo(x - r * 0.1, y + r * 0.34); ctx.lineTo(x + r * 0.45, y - r * 0.3); ctx.stroke();
      ctx.lineWidth = 1; ctx.lineCap = "butt";
    };
    const isoRing = (x: number, y: number, r: number) => {
      const c = iso(x, y);
      ctx.beginPath(); ctx.ellipse(c.x, c.y, r * Math.SQRT2 * CX, r * Math.SQRT2 * SY, 0, 0, Math.PI * 2); ctx.stroke();
    };
    const box = (x: number, y: number, z: number, dx: number, dy: number, dz: number, al: number) => {
      const lf = [iso(x, y + dy, z), iso(x + dx, y + dy, z), iso(x + dx, y + dy, z + dz), iso(x, y + dy, z + dz)];
      const rt = [iso(x + dx, y, z), iso(x + dx, y + dy, z), iso(x + dx, y + dy, z + dz), iso(x + dx, y, z + dz)];
      const tp = [iso(x, y, z + dz), iso(x + dx, y, z + dz), iso(x + dx, y + dy, z + dz), iso(x, y + dy, z + dz)];
      poly(lf); ctx.fillStyle = wht(0.62 * al); ctx.fill();
      poly(rt); ctx.fillStyle = wht(0.4 * al); ctx.fill();
      poly(tp); ctx.fillStyle = wht(0.96 * al); ctx.fill();
    };

    /* ---------- 机器人 ---------- */
    const drawBot = (bt: Bot, x: number, y: number, axis: "x" | "y", dir: number, moving: boolean, al: number, time: number) => {
      if (bt.kind === "bot") {
        box(x - 0.16, y - 0.16, 0, 0.32, 0.32, 0.42, al);
        poly([iso(x - 0.1, y + 0.161, 0.24), iso(x + 0.1, y + 0.161, 0.24), iso(x + 0.1, y + 0.161, 0.34), iso(x - 0.1, y + 0.161, 0.34)]);
        ctx.fillStyle = col(BLUE, al); ctx.fill();
        const t = iso(x, y, 0.42); glow(SB, t.x, t.y, 8, 0.7 * al);
      } else if (bt.kind === "clean") {
        const c = iso(x, y), rx = 0.22 * Math.SQRT2 * CX, ry = 0.22 * Math.SQRT2 * SY, h = 0.11 * K;
        ctx.fillStyle = wht(0.42 * al);
        ctx.beginPath(); ctx.ellipse(c.x, c.y, rx, ry, 0, 0, Math.PI); ctx.lineTo(c.x - rx, c.y - h); ctx.ellipse(c.x, c.y - h, rx, ry, 0, Math.PI, 0, true); ctx.closePath(); ctx.fill();
        ctx.fillStyle = wht(0.95 * al); ctx.beginPath(); ctx.ellipse(c.x, c.y - h, rx, ry, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = wht(0.35 * al); ctx.beginPath(); ctx.ellipse(c.x, c.y - h, rx * 0.55, ry * 0.55, 0, 0, Math.PI * 2); ctx.stroke();
        const led = axis === "x" ? iso(x + dir * 0.12, y, 0.11) : iso(x, y + dir * 0.12, 0.11);
        glow(SB, led.x, led.y, 7, 0.8 * al);
      } else {
        const L = 0.25, Wd = 0.1;
        const bx = axis === "x" ? [x - L, y - Wd, 0.5, 0.2] : [x - Wd, y - L, 0.2, 0.5];
        ctx.strokeStyle = wht(0.8 * al); ctx.lineWidth = 1.6; ctx.lineCap = "round";
        const legs: [number, number][] = axis === "x"
          ? [[x - L + 0.06, y - Wd + 0.03], [x + L - 0.06, y - Wd + 0.03], [x - L + 0.06, y + Wd - 0.03], [x + L - 0.06, y + Wd - 0.03]]
          : [[x - Wd + 0.03, y - L + 0.06], [x - Wd + 0.03, y + L - 0.06], [x + Wd - 0.03, y - L + 0.06], [x + Wd - 0.03, y + L - 0.06]];
        legs.forEach(([lx, ly], i) => {
          const sw = moving ? Math.sin(time / 90 + (i % 2 ? Math.PI : 0) + (i > 1 ? Math.PI : 0)) * 0.07 : 0;
          const top = iso(lx, ly, 0.2);
          const foot = axis === "x" ? iso(lx + sw, ly, 0) : iso(lx, ly + sw, 0);
          line(top, foot);
        });
        ctx.lineCap = "butt"; ctx.lineWidth = 1;
        box(bx[0], bx[1], 0.2, bx[2], bx[3], 0.13, al);
        const hx = axis === "x" ? x + dir * (L + 0.02) : x, hy = axis === "y" ? y + dir * (L + 0.02) : y;
        box(hx - 0.065, hy - 0.065, 0.27, 0.13, 0.13, 0.11, al);
        const e = iso(hx + (axis === "x" ? dir * 0.07 : 0), hy + (axis === "y" ? dir * 0.07 : 0), 0.33);
        glow(SB, e.x, e.y, 6, 0.8 * al);
      }
    };

    /* ---------- 绘制 ---------- */
    const draw = (p: number, time: number) => {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (grid) ctx.drawImage(grid, 0, 0);
      design();
      ctx.textBaseline = "middle";
      ctx.setLineDash([]);
      ctx.lineWidth = 1;

      const a = ease(clamp((p - 0.08) / 0.27));
      const b = ease(clamp((p - 0.38) / 0.18));
      const c = ease(clamp((p - 0.62) / 0.18));
      const st = stageOf(p);
      const kM = (i: number) => (i === NF ? clamp((a - 0.62) / 0.25) : clamp((a - i * 0.045) / 0.3));
      const spineK = clamp(a / 0.86);
      const kO = clamp((a - 0.74) / 0.26);

      /* 环境光 */
      const base = iso(1.5, 1.1, 0);
      ctx.save(); ctx.translate(base.x, base.y + 4); ctx.scale(1, 0.5);
      glow(SB, 0, 0, 170, 0.07 + 0.1 * a); ctx.restore();
      glow(SB, HX, HY, 120, 0.1 * kO + 0.16 * c);

      /* ③ 现场作业区 */
      if (c > 0) {
        poly(zone); ctx.fillStyle = col(BLUE, 0.05 * c); ctx.fill();
        ctx.setLineDash([2, 4]); ctx.strokeStyle = col(BLUE, 0.4 * c); poly(zone); ctx.stroke(); ctx.setLineDash([]);
        ctx.strokeStyle = col(BLUE, 0.1 * c);
        for (let gx = 4.1; gx < 6.2; gx += 0.5) line(iso(gx, 0.2), iso(gx, -2.6));
        for (let gy = -0.3; gy > -2.6; gy -= 0.5) line(iso(3.6, gy), iso(6.2, gy));
      }

      /* 楼体：内部走线与竖井（先画，透过玻璃看） */
      ctx.lineWidth = 1;
      markers.forEach((m, i) => {
        const k = kM(i); if (k <= 0) return;
        ctx.setLineDash(m.ghost ? [3, 3] : []);
        ctx.strokeStyle = col(BLUE, 0.5 * k);
        strokeTo(mInner[i], k);
      });
      ctx.setLineDash([]);
      if (spineK > 0) {
        ctx.lineWidth = 5; ctx.strokeStyle = col(BLUE, 0.1); strokeTo(spinePath, spineK);
        ctx.lineWidth = 1.6; ctx.strokeStyle = col(BLUE, 0.85);
        strokeTo(spinePath, spineK);
        ctx.lineWidth = 1;
      }

      /* 楼体：玻璃面 */
      const L0 = iso(0, FB), F0 = iso(FA, FB), R0 = iso(FA, 0), B0 = iso(0, 0);
      const LT = iso(0, FB, TOP), FT = iso(FA, FB, TOP), RT = iso(FA, 0, TOP), BT = iso(0, 0, TOP);
      ctx.setLineDash([2, 4]); ctx.strokeStyle = wht(0.1);
      line(B0, BT); line(B0, L0); line(B0, R0); ctx.setLineDash([]);
      const gl = ctx.createLinearGradient(0, LT.y, 0, F0.y);
      gl.addColorStop(0, wht(0.06 + 0.02 * a)); gl.addColorStop(1, wht(0.015));
      poly([L0, F0, FT, LT]); ctx.fillStyle = gl; ctx.fill();
      const gr2 = ctx.createLinearGradient(0, RT.y, 0, F0.y);
      gr2.addColorStop(0, wht(0.035 + 0.015 * a)); gr2.addColorStop(1, wht(0.008));
      poly([F0, R0, RT, FT]); ctx.fillStyle = gr2; ctx.fill();
      poly([BT, RT, FT, LT]); ctx.fillStyle = wht(0.05 + 0.03 * a); ctx.fill();
      ctx.strokeStyle = wht(0.07 + 0.03 * a);
      for (let f = 1; f < NF; f++) { poly([iso(0, FB, f * FH), iso(FA, FB, f * FH), iso(FA, 0, f * FH)], false); ctx.stroke(); }
      ctx.strokeStyle = wht(0.3 + 0.1 * a);
      line(L0, LT); line(R0, RT); poly([BT, RT, FT, LT]); ctx.stroke(); poly([L0, F0, R0], false); ctx.stroke();
      ctx.strokeStyle = wht(0.5 + 0.15 * a); line(F0, FT);

      /* 新增层（虚线 → 接入后实线） */
      const kg = kM(NF);
      const LG = iso(0, FB, GTOP), FG = iso(FA, FB, GTOP), RG = iso(FA, 0, GTOP), BG_ = iso(0, 0, GTOP);
      if (kg > 0) { poly([LT, FT, FG, LG]); ctx.fillStyle = col(BLUE, 0.05 * kg); ctx.fill(); poly([FT, RT, RG, FG]); ctx.fillStyle = col(BLUE, 0.03 * kg); ctx.fill(); }
      ctx.setLineDash(kg >= 1 ? [] : [3, 3]);
      ctx.strokeStyle = kg > 0 ? col(BLUE, 0.35 + 0.35 * kg) : wht(0.26);
      line(LT, LG); line(FT, FG); line(RT, RG); poly([BG_, RG, FG, LG]); ctx.stroke();
      ctx.setLineDash([]);

      /* 窗光：楼活了 */
      for (const w of windows) {
        const kw = w.lit ? clamp((a * 1.3 - w.f * 0.07 - 0.12) / 0.3) : 0;
        const x = w.p.x, y = w.p.y;
        ctx.fillStyle = wht(0.08 * (1 - kw));
        ctx.fillRect(x - 1.3, y - 2.2, 2.6, 4.4);
        if (kw > 0) {
          ctx.fillStyle = col(WARM, (w.side ? 0.5 : 0.7) * kw);
          ctx.fillRect(x - 1.3, y - 2.2, 2.6, 4.4);
          glow(SW, x, y, 6, 0.12 * kw);
        }
      }

      /* 系统节点与左侧标签 */
      const labX = 92;
      font(500, 11);
      ctx.textAlign = "right";
      const capA = clamp(1 - a * 2.4), capB = clamp((a - 0.5) / 0.3);
      ctx.fillStyle = wht(0.42 * capA); ctx.fillText("各管各的", labX, markers[NF].p.y - 26);
      ctx.fillStyle = col(BLUE, 0.9 * capB); ctx.fillText("已接入本体", labX, markers[NF].p.y - 26);
      markers.forEach((m, i) => {
        const k = kM(i);
        const { x, y } = m.p;
        ctx.strokeStyle = k > 0 ? col(BLUE, 0.3 + 0.3 * k) : wht(0.14);
        ctx.setLineDash(m.ghost && k < 1 ? [2, 2] : []);
        line({ x: labX + 6, y }, { x: x - 6, y });
        ctx.setLineDash([]);
        // 菱形节点
        ctx.save(); ctx.translate(x, y); ctx.rotate(Math.PI / 4);
        if (k > 0) { ctx.fillStyle = col(BLUE, k); ctx.fillRect(-3, -3, 6, 6); }
        if (k < 1) {
          ctx.strokeStyle = wht(0.45 * (1 - k)); ctx.setLineDash(m.ghost ? [1.5, 1.5] : []);
          ctx.strokeRect(-3, -3, 6, 6); ctx.setLineDash([]);
        }
        ctx.restore();
        if (k > 0) glow(SB, x, y, 12, 0.55 * k);
        font(k > 0.5 ? 600 : 500, 11.5);
        ctx.textAlign = "right";
        ctx.fillStyle = m.ghost ? (k > 0 ? col(BLUE, 0.55 + 0.4 * k) : wht(0.36)) : wht(0.4 + 0.52 * k);
        ctx.fillText(m.k, labX, y + 0.5);
      });

      /* 数据流：节点 → 竖井 → 本体 */
      if (!narrow && spineK > 0.5) {
        font(500, 10.5); ctx.textAlign = "center";
        ctx.fillStyle = wht(0.42 * clamp((spineK - 0.5) * 2));
        ctx.fillText("实时接入 · 本地流通", (coreX + HX) / 2, 42);
      }
      markers.forEach((m, i) => {
        if (kM(i) < 1) return;
        const full = spineK >= 1;
        const path = full ? mFull[i] : mInner[i];
        const n = full ? 2 : 1;
        for (let j = 0; j < n; j++) {
          const u = ((time * 0.11 + i * 97 + j * (path.len / n)) % path.len) / path.len;
          const q = at(path, u);
          spark(q.x, q.y, Math.min(1, u * 10, (1 - u) * 10) * (full ? 1 : 0.7));
        }
      });

      /* FMClaw™ 行业数据本体 */
      if (kO > 0) {
        ctx.strokeStyle = wht(0.12 * kO);
        for (let i = 0; i < ents.length; i++) {
          const e1 = ents[i], e2 = ents[(i + 1) % ents.length];
          const kk = clamp((kO - i * 0.06) / 0.5);
          if (kk > 0) line(e1, { x: e1.x + (e2.x - e1.x) * kk, y: e1.y + (e2.y - e1.y) * kk });
        }
        ents.forEach((e, i) => {
          const kk = clamp((kO - i * 0.07) / 0.45);
          if (kk <= 0) return;
          if (i === 0 && c > 0) return; // 设备方向由指令线接管
          ctx.strokeStyle = col(BLUE, 0.32 * kk);
          strokeTo(entPaths[i], kk);
        });
        ents.forEach((e, i) => {
          const kk = clamp((kO - i * 0.07 - 0.2) / 0.4);
          if (kk <= 0) return;
          const u = ((time / 2600) + i / 6) % 1;
          if (kO >= 1) { const q = at(entPaths[i], u); spark(q.x, q.y, Math.sin(u * Math.PI) * 0.8); }
          glow(SB, e.x, e.y, 13, 0.5 * kk);
          ctx.fillStyle = BG; dot(e.x, e.y, 4.6);
          ctx.strokeStyle = col(BLUE, 0.95 * kk); ctx.lineWidth = 1.3; ring(e.x, e.y, 4.6); ctx.lineWidth = 1;
          ctx.fillStyle = col(BLUE, kk); dot(e.x, e.y, 1.8);
          font(500, 11.5);
          ctx.fillStyle = wht(0.78 * kk);
          if (i === 0) { ctx.textAlign = "center"; ctx.fillText(e.k, e.x, e.y - 14); }
          else { ctx.textAlign = e.cos > 0 ? "left" : "right"; ctx.fillText(e.k, e.x + (e.cos > 0 ? 10 : -10), e.y); }
        });
      }

      /* ② 智能体面板 */
      if (b > 0) {
        const bus = mkPath(busPts);
        ctx.strokeStyle = col(BLUE, 0.4 * b);
        strokeTo(bus, b);
        rr(PX0, PT, PX1 - PX0, RH * 3, 10);
        ctx.fillStyle = wht(0.035 * b); ctx.fill();
        ctx.strokeStyle = wht(0.12 * b); ctx.stroke();
        LANES.forEach((ln, i) => {
          const kb = clamp((b - i * 0.15) / 0.55);
          if (kb <= 0) return;
          const cy = PT + RH / 2 + i * RH;
          const y0 = PT + i * RH;
          const u = (time / 5400 + i / 3) % 1;
          const done = u >= 0.66 && u < 0.97;
          let cur = -1;
          for (let j = 0; j < 4; j++) if (u >= 0.06 + j * 0.16) cur = j;
          const tone = done ? GREEN : BLUE;
          if (i > 0) { ctx.strokeStyle = wht(0.07 * kb); line({ x: PX0 + 12, y: y0 }, { x: PX1 - 12, y: y0 }); }
          ctx.strokeStyle = col(BLUE, 0.4 * kb); line({ x: PX0 - 8, y: cy }, { x: PX0, y: cy });
          if (done) {
            ctx.save(); rr(PX0 + 1, y0 + 1, PX1 - PX0 - 2, RH - 2, 9); ctx.clip();
            const gg = ctx.createLinearGradient(PX0, 0, PX1, 0);
            gg.addColorStop(0, col(GREEN, 0.0)); gg.addColorStop(1, col(GREEN, 0.09 * kb));
            ctx.fillStyle = gg; ctx.fillRect(PX0, y0, PX1 - PX0, RH); ctx.restore();
          }
          // 图标：旋转的工作环 / 完成打勾
          const ix = PX0 + 17;
          if (done) check(ix, cy, 6.5, kb);
          else {
            ctx.strokeStyle = wht(0.18 * kb); ctx.lineWidth = 1.5; ring(ix, cy, 6);
            if (cur >= 0) {
              ctx.strokeStyle = col(BLUE, kb); const s0 = time / 260;
              ctx.beginPath(); ctx.arc(ix, cy, 6, s0, s0 + Math.PI * 0.9); ctx.stroke();
            }
            ctx.lineWidth = 1;
          }
          font(600, 12.5); ctx.textAlign = "left";
          ctx.fillStyle = wht(0.94 * kb);
          ctx.fillText(ln.k, PX0 + 31, cy + 0.5);
          const nameEnd = PX0 + 31 + ctx.measureText(ln.k).width;
          font(600, 10.5);
          const label = done ? "已复核" : cur >= 0 ? STEPS[cur] + "中" : "待命";
          const sw = ctx.measureText("已复核").width;
          ctx.textAlign = "right";
          ctx.fillStyle = done ? col(GREEN, kb) : cur >= 0 ? col(BLUE, 0.95 * kb) : wht(0.35 * kb);
          ctx.fillText(label, PX1 - 12, cy + 0.5);
          const segEnd = PX1 - 12 - sw - 10;
          const avail = segEnd - (nameEnd + 14);
          const prog = (j: number) => clamp((u - (0.06 + j * 0.16)) / 0.16);
          if (avail >= 56) {
            const segW = Math.min(avail, 92), x0 = segEnd - segW, g = 3, w4 = (segW - g * 3) / 4;
            for (let j = 0; j < 4; j++) {
              const x = x0 + j * (w4 + g);
              rr(x, cy - 1.5, w4, 3, 1.5); ctx.fillStyle = wht(0.1 * kb); ctx.fill();
              const f = done ? 1 : prog(j);
              if (f > 0) { rr(x, cy - 1.5, Math.max(3, w4 * f), 3, 1.5); ctx.fillStyle = col(tone, kb); ctx.fill(); }
            }
          } else {
            const f = done ? 1 : clamp((u - 0.06) / 0.64);
            ctx.fillStyle = wht(0.08 * kb); ctx.fillRect(PX0 + 12, y0 + RH - 3, PX1 - PX0 - 24, 1.5);
            ctx.fillStyle = col(tone, kb); ctx.fillRect(PX0 + 12, y0 + RH - 3, (PX1 - PX0 - 24) * f, 1.5);
          }
          // 楼里对应的系统：先亮告警环，复核后亮绿色
          const m = markers[ln.n].p;
          if (u < 0.22) { const ph = u / 0.22; ctx.strokeStyle = col(BLUE, (1 - ph) * kb); ctx.lineWidth = 1.4; ring(m.x, m.y, 5 + ph * 20); ctx.lineWidth = 1; }
          if (u >= 0.66 && u < 0.9) { const ph = (u - 0.66) / 0.24; ctx.strokeStyle = col(GREEN, (1 - ph) * kb); ctx.lineWidth = 1.4; ring(m.x, m.y, 5 + ph * 16); ctx.lineWidth = 1; glow(SG, m.x, m.y, 14, (1 - ph) * 0.6 * kb); }
          // 派单：从中心沿总线送到这一行
          if (u >= 0.06 && u < 0.22) {
            const q = at(mkPath([...busPts.slice(0, 3), { x: PX0 - 8, y: cy }, { x: PX0, y: cy }]), (u - 0.06) / 0.16);
            spark(q.x, q.y, kb);
          }
        });
      }

      /* ③ 指令线 + 机器人 */
      if (c > 0) {
        ctx.lineWidth = 4; ctx.strokeStyle = col(BLUE, 0.08); strokeTo(railPath, c);
        ctx.lineWidth = 1.2; ctx.strokeStyle = col(BLUE, 0.55);
        strokeTo(railPath, c);
        ctx.lineWidth = 1;
        const order = bots.map((bt, i) => ({ bt, i })).sort((p1, p2) => {
          const q = (bt: Bot) => bt.A[0] + bt.A[1];
          return q(p1.bt) - q(p2.bt);
        });
        for (const { bt } of order) {
          const tt = time + bt.o;
          const n = Math.floor(tt / bt.T);
          const u = (tt % bt.T) / bt.T;
          const fwd = n % 2 === 0;
          const from = fwd ? bt.A : bt.B, to = fwd ? bt.B : bt.A;
          const route: [number, number][] = [from, bt.C, to];
          const rPts = route.map(([x, y]) => iso(x, y));
          if (u < 0.24 && c >= 1) {
            const pp = mkPath([...railPts, iso(6.2, to[1]), iso(to[0], to[1])]);
            const q = at(pp, u / 0.24);
            const q2 = at(pp, Math.max(0, u / 0.24 - 0.05));
            ctx.strokeStyle = col(BLUE, 0.9); ctx.lineWidth = 2; line(q2, q); ctx.lineWidth = 1;
            spark(q.x, q.y, 1);
          }
          if (u > 0.14 && u < 0.8) {
            const fa = Math.min(1, (u - 0.14) / 0.08, (0.8 - u) / 0.08) * c;
            ctx.setLineDash([3, 4]); ctx.strokeStyle = col(BLUE, 0.8 * fa); poly(rPts, false); ctx.stroke(); ctx.setLineDash([]);
            const ph = (time / 1400) % 1;
            ctx.strokeStyle = col(BLUE, (1 - ph) * fa); isoRing(to[0], to[1], 0.1 + ph * 0.18);
            ctx.strokeStyle = col(BLUE, 0.9 * fa); isoRing(to[0], to[1], 0.1);
          }
          const m = easeIO(clamp((u - 0.24) / 0.52));
          const l1 = Math.abs(bt.C[0] - from[0]) + Math.abs(bt.C[1] - from[1]);
          const l2 = Math.abs(to[0] - bt.C[0]) + Math.abs(to[1] - bt.C[1]);
          const d = m * (l1 + l2);
          let x: number, y: number, axis: "x" | "y", dir: number;
          if (d <= l1) {
            const k = l1 ? d / l1 : 1; x = from[0] + (bt.C[0] - from[0]) * k; y = from[1] + (bt.C[1] - from[1]) * k;
            axis = from[0] !== bt.C[0] ? "x" : "y"; dir = Math.sign((axis === "x" ? bt.C[0] - from[0] : bt.C[1] - from[1])) || 1;
          } else {
            const k = l2 ? (d - l1) / l2 : 1; x = bt.C[0] + (to[0] - bt.C[0]) * k; y = bt.C[1] + (to[1] - bt.C[1]) * k;
            axis = bt.C[0] !== to[0] ? "x" : "y"; dir = Math.sign((axis === "x" ? to[0] - bt.C[0] : to[1] - bt.C[1])) || 1;
          }
          const moving = m > 0 && m < 1;
          if (bt.kind === "clean" && m > 0) {
            // 清洁过的地面留下一道淡淡的痕迹
            const pts: Pt[] = [iso(from[0], from[1])];
            if (d > l1) pts.push(iso(bt.C[0], bt.C[1]));
            pts.push(iso(x, y));
            ctx.strokeStyle = wht(0.07 * c * (u < 0.92 ? 1 : (1 - u) / 0.08)); ctx.lineWidth = 9; ctx.lineCap = "round"; ctx.lineJoin = "round";
            poly(pts, false); ctx.stroke(); ctx.lineWidth = 1; ctx.lineCap = "butt";
          }
          ctx.save(); ctx.translate(0, 0);
          const shadow = iso(x, y);
          ctx.fillStyle = "rgba(0,0,0,.35)"; ctx.beginPath(); ctx.ellipse(shadow.x, shadow.y + 1, 13, 6, 0, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
          drawBot(bt, x, y, axis, dir, moving, c, time);
          if (u >= 0.76 && u < 0.97) {
            const ph = (u - 0.76) / 0.21;
            ctx.strokeStyle = col(GREEN, (1 - ph) * c); ctx.lineWidth = 1.4; isoRing(to[0], to[1], 0.14 + ph * 0.3); ctx.lineWidth = 1;
            const tp = iso(x, y, 0.82);
            check(tp.x, tp.y, 6, c * Math.min(1, (0.97 - u) / 0.05, (u - 0.76) / 0.04));
          }
        }
      }

      /* 本体中心：② 起脉动，③ 变成项目大脑 */
      if (kO > 0) {
        const r = HR * (1 + 0.22 * c);
        if (c > 0) {
          glow(SB, HX, HY, 70, 0.35 * c);
          ctx.setLineDash([2, 5]); ctx.lineDashOffset = -time / 50;
          ctx.strokeStyle = col(BLUE, 0.6 * c); ring(HX, HY, r + 9);
          ctx.lineDashOffset = time / 80; ctx.strokeStyle = col(BLUE, 0.3 * c); ring(HX, HY, r + 17);
          ctx.setLineDash([]); ctx.lineDashOffset = 0;
          for (let j = 0; j < 3; j++) {
            const ang = time / 1100 + (j * Math.PI * 2) / 3;
            const ox = HX + Math.cos(ang) * (r + 9), oy = HY + Math.sin(ang) * (r + 9);
            spark(ox, oy, c * 0.9);
          }
        }
        if (b > 0) {
          const ph = (time / 2000) % 1;
          ctx.strokeStyle = col(BLUE, (1 - ph) * 0.55 * b); ring(HX, HY, r + ph * r * 1.5);
        }
        ctx.fillStyle = BG; dot(HX, HY, r);
        const hg = ctx.createRadialGradient(HX, HY - r * 0.4, 0, HX, HY, r);
        hg.addColorStop(0, col(BLUE, 0.35 * kO + 0.3 * c)); hg.addColorStop(1, col(BLUE, 0.05));
        ctx.fillStyle = hg; dot(HX, HY, r);
        ctx.strokeStyle = col(BLUE, kO); ctx.lineWidth = 1.6; ring(HX, HY, r); ctx.lineWidth = 1;
        // 中心图形：三个相连的实体（本体）
        const tri = [0, 1, 2].map((j) => {
          const ang = time / 2400 + (j * Math.PI * 2) / 3 - Math.PI / 2;
          return { x: HX + Math.cos(ang) * r * 0.48, y: HY + Math.sin(ang) * r * 0.48 };
        });
        ctx.strokeStyle = wht(0.55 * kO); poly(tri); ctx.stroke();
        ctx.fillStyle = wht(0.95 * kO); tri.forEach((q) => dot(q.x, q.y, 1.7));
      }

      /* 右上标题 */
      if (kO > 0) {
        ctx.textAlign = "right";
        font(700, 13); ctx.fillStyle = wht(0.96 * kO);
        ctx.fillText("FMClaw™ 行业数据本体", 668, 16);
        font(500, 11);
        const s1 = clamp(1 - b * 2), s2 = clamp(b * 2 - 1) * clamp(1 - c * 2), s3 = clamp(c * 2 - 1);
        const t1 = narrow ? "统一建模 · 本地流通" : "楼宇数据统一建模，本地流通";
        const t2 = narrow ? "智能体在本体上办事" : "AI 智能体在本体上办事";
        const t3 = narrow ? "项目大脑 · 调度机器人" : "项目大脑：调度机器人与具身智能";
        ctx.fillStyle = wht(0.56 * kO * s1); ctx.fillText(t1, 668, 34);
        ctx.fillStyle = wht(0.6 * s2); ctx.fillText(t2, 668, 34);
        ctx.fillStyle = col(BLUE, 0.95 * s3); ctx.fillText(t3, 668, 34);
      }

      /* 左上三步进度 */
      const marks: [string, number][] = [["01 楼宇", a], ["02 智能体", b], ["03 机器人", c]];
      font(600, 11);
      ctx.textAlign = "left";
      let hx = 14;
      marks.forEach(([t, k], i) => {
        const n = i + 1;
        const w = ctx.measureText(t).width;
        ctx.fillStyle = st === n ? col(BLUE, 1) : st > n ? wht(0.78) : wht(0.32);
        ctx.fillText(t, hx, 16);
        ctx.fillStyle = wht(0.12); ctx.fillRect(hx, 28, w, 1.5);
        ctx.fillStyle = st === n ? col(BLUE, 1) : wht(0.6); ctx.fillRect(hx, 28, w * k, 1.5);
        hx += w + (narrow ? 16 : 20);
      });
    };

    /* ---------- 进度来源 ---------- */
    let raf = 0, visible = false, autoStart = 0;
    const scrollProg = () => {
      const r = sec.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      return total > 0 ? clamp(-r.top / total) : 1;
    };

    const loop = (t: number) => {
      let p: number;
      if (sec.dataset.mode === "scroll") p = scrollProg();
      else { if (!autoStart) autoStart = t; p = clamp((t - autoStart) / 9500); }
      progRef.current = p;
      setStage((v) => (v === stageOf(p) ? v : stageOf(p)));
      draw(p, t);
      if (visible) raf = requestAnimationFrame(loop);
    };

    build();
    if (reduce) { draw(1, 2600); setStage(4); }
    else { progRef.current = 0; setStage(0); draw(0, 0); }

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (reduce) return;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(loop);
    }, { threshold: 0 });
    io.observe(sec);

    const onResize = () => {
      sec.dataset.mode = scrollMode() ? "scroll" : "auto";
      build(); draw(progRef.current, reduce ? 2600 : performance.now());
    };
    window.addEventListener("resize", onResize);
    return () => { io.disconnect(); cancelAnimationFrame(raf); window.removeEventListener("resize", onResize); };
  }, []);

  return (
    <section className="h-vision" id="mission" ref={secRef} data-stage={stage}>
      <div className="h-vision__stick">
        <div className="wrap h-vision__grid">
          <div className="h-vision__text">
            <p className="h-vision__en">{en}</p>
            <h2 className="h-vision__zh">{zh}</h2>
            <p className="h-vision__note">{note}</p>
            <ol className="h-vision__ch">
              {chapters.map((c, i) => (
                <li key={c.no} className={stage === i + 1 ? "is-on" : stage > i + 1 ? "is-done" : undefined}>
                  <span className="no">{c.no}</span>
                  <div>
                    <h3>{c.title}</h3>
                    <p>{c.body}</p>
                    <span className="go">{c.link}</span>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="h-vision__art">
            <canvas ref={canvasRef} aria-hidden="true" />
          </div>
        </div>
        <div className="wrap h-vision__end">
          <p className="h-vision__close">{close}</p>
          {film}
        </div>
      </div>
    </section>
  );
}
