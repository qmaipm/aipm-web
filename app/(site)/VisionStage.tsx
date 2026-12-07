"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * 首页愿景段（2026-12-07 重写）：全站唯一的深色重点段，讲启盟「三步走」。
 * 滚动驱动的画布，三幕与左侧三章同步：
 *   ① 盘活楼宇（Building AI）：楼里各管各的子系统（虚线框 = 信息孤岛）依次点亮，
 *      连进同一条「数据底座」；虚线方块是今后还要新增的系统，同样接进来。数据粒子开始流动。
 *   ② 数据流通 · 智能体办事：数据进入 AI 智能体中枢，三条业务线（物业服务 / 设备运维 / 产业与用户服务）
 *      各自循环「发现 → 派单 → 处理 → 复核」，楼里对应位置先亮蓝色告警环，办完亮绿色。
 *   ③ 项目大脑 · 机器人：中枢变成「项目大脑」，沿干线向地面下发指令，
 *      机器人按规划路径出发、到点完成（绿色），具身智能接手现场劳动。
 * 只用一个强调色（蓝）+ 完成色（绿），其余为白色不同透明度。
 * 降级：窄屏 / 无 sticky 空间时，进入视口后自动播放一遍；prefers-reduced-motion 直接静态呈现终态。
 */

type Chapter = { no: string; title: string; body: ReactNode; link: ReactNode };
type RGB = [number, number, number];

const BLUE: RGB = [111, 168, 255];
const GREEN: RGB = [61, 214, 165];
const BG = "#0B1714";

const col = (c: RGB, a: number) => `rgba(${c[0]},${c[1]},${c[2]},${Math.max(0, a)})`;
const wht = (a: number) => `rgba(255,255,255,${Math.max(0, a)})`;
const clamp = (v: number) => Math.max(0, Math.min(1, v));
const ease = (v: number) => v * v * (3 - 2 * v);
const easeIO = (v: number) => (v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2);

/* 楼里的子系统：f = 楼层（0 为首层），u = 横向位置（0..1），nu = 今后新增 */
const SYS: { k: string; f: number; u: number; nu?: boolean }[] = [
  { k: "暖通", f: 7, u: 0.1 },
  { k: "照明", f: 6, u: 0.44 },
  { k: "电梯", f: 5, u: 0.1 },
  { k: "安防", f: 4, u: 0.48 },
  { k: "能耗", f: 3, u: 0.12 },
  { k: "消防", f: 2, u: 0.46 },
  { k: "门禁", f: 1, u: 0.14 },
  { k: "停车", f: 0, u: 0.08 },
  { k: "新增", f: 7, u: 0.6, nu: true },
  { k: "新增", f: 3, u: 0.62, nu: true },
];
/* 三条业务线，n = 对应楼里哪个子系统先报出问题 */
const LANES = [
  { k: "物业服务", n: 6 },
  { k: "设备运维", n: 0 },
  { k: "产业与用户服务", n: 7 },
];
const STEPS = ["发现", "派单", "处理", "复核"];

type Pt = { x: number; y: number };
type Path = { pts: Pt[]; seg: number[]; len: number };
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

const stageOf = (p: number) => (p < 0.1 ? 0 : p < 0.38 ? 1 : p < 0.62 ? 2 : p < 0.86 ? 3 : 4);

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

    /* ---------- 几何 ---------- */
    type Node = { k: string; nu: boolean; x: number; y: number; toBus: Path; toHub: Path; busFrac: number; order: number; bw: number };
    type Bot = { kind: "bot" | "clean" | "dog"; a: number; b: number; T: number; o: number };
    let W = 0, H = 0, dpr = 1, FF = "sans-serif";
    let narrow = false, s = 1, fs = 12;
    let bx0 = 0, bx1 = 0, by0 = 0, by1 = 0, fh = 0, busX = 0, busBot = 0, sx = 0, hy = 0, R = 12, cx0 = 0, cx1 = 0;
    let nodes: Node[] = [];
    let cards: { cy: number; h: number }[] = [];
    let bots: Bot[] = [];

    const font = (w: number, size: number) => { ctx.font = `${w} ${size}px ${FF}`; };
    const rr = (x: number, y: number, w: number, h: number, r: number) => {
      ctx.beginPath();
      ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r);
      ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      ctx.lineTo(x + r, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r);
      ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.closePath();
    };
    const line = (x1: number, y1: number, x2: number, y2: number) => { ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); };
    const dot = (x: number, y: number, r: number) => { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); };
    const ring = (x: number, y: number, r: number) => { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke(); };
    const glow = (x: number, y: number, c: RGB, a: number) => {
      ctx.fillStyle = col(c, 0.18 * a); dot(x, y, 4.2 * s);
      ctx.fillStyle = col(c, 0.95 * a); dot(x, y, 1.8 * s);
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
    const check = (x: number, y: number, r: number, a: number) => {
      ctx.fillStyle = col(GREEN, 0.95 * a); dot(x, y, r);
      ctx.strokeStyle = `rgba(11,23,20,${a})`; ctx.lineWidth = Math.max(1.4, r * 0.28);
      ctx.beginPath(); ctx.moveTo(x - r * 0.45, y + r * 0.02); ctx.lineTo(x - r * 0.1, y + r * 0.36); ctx.lineTo(x + r * 0.48, y - r * 0.3); ctx.stroke();
    };

    const build = () => {
      const r = canvas.getBoundingClientRect();
      W = r.width; H = r.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      FF = getComputedStyle(sec).fontFamily || FF;
      narrow = W < 600;
      s = Math.max(0.8, Math.min(1.2, W / 680));
      fs = narrow ? 10.5 : 12;

      bx0 = W * 0.04; bx1 = W * 0.46; by0 = H * 0.09; by1 = H * 0.86; fh = (by1 - by0) / 8;
      busX = W * 0.505; sx = W * 0.57; hy = by0 + fh * 0.5;
      R = Math.max(10, Math.min(17, W * 0.024));
      cx0 = sx + 16; cx1 = W * 0.985;

      font(500, fs);
      let order = 0;
      busBot = hy;
      nodes = SYS.map((d) => {
        const x = bx0 + d.u * (bx1 - bx0) + 6;
        const y = by1 - (d.f + 0.5) * fh;
        const tray = y - fh * 0.34; // 走线：沿楼板下方的桥架
        busBot = Math.max(busBot, tray);
        const base = [{ x, y }, { x, y: tray }, { x: busX, y: tray }];
        const toBus = mkPath([...base, { x: busX, y: hy }]);
        const toHub = mkPath([...base, { x: busX, y: hy }, { x: sx - R, y: hy }]);
        const busFrac = (toBus.len - toBus.seg[toBus.seg.length - 1]) / toBus.len;
        return { k: d.k, nu: !!d.nu, x, y, toBus, toHub, busFrac, order: d.nu ? -1 : order++, bw: 14 + ctx.measureText(d.k).width + 8 };
      });

      const top = hy + R + Math.max(24, H * 0.06);
      const bottom = by1 - Math.max(40, H * 0.1);
      const gap = Math.max(7, H * 0.016);
      const ch = Math.min(54, (bottom - top - gap * 2) / 3);
      cards = [0, 1, 2].map((i) => ({ cy: top + ch / 2 + i * (ch + gap), h: ch }));

      const bw = bx1 - bx0;
      bots = [
        { kind: "bot", a: bx0 + bw * 0.46, b: bx0 + bw * 0.9, T: 7200, o: 0 },
        { kind: "clean", a: W * 0.53, b: W * 0.73, T: 6600, o: 2300 },
        { kind: "dog", a: W * 0.79, b: W * 0.955, T: 7800, o: 4700 },
      ];
    };

    /* ---------- 机器人 ---------- */
    const drawBot = (bt: Bot, x: number, dir: number, moving: boolean, al: number, time: number) => {
      const y = by1;
      if (bt.kind === "clean") {
        if (moving) {
          const g = ctx.createLinearGradient(x, 0, x - dir * 34 * s, 0);
          g.addColorStop(0, wht(0.32 * al)); g.addColorStop(1, wht(0));
          ctx.fillStyle = g; ctx.fillRect(Math.min(x, x - dir * 34 * s), y - 1.5, 34 * s, 1.5);
        }
        ctx.fillStyle = wht(0.92 * al); rr(x - 8 * s, y - 7 * s, 16 * s, 6 * s, 3 * s); ctx.fill();
        rr(x - 5 * s, y - 10 * s, 10 * s, 4 * s, 2 * s); ctx.fill();
        ctx.fillStyle = col(BLUE, al); dot(x + dir * 5 * s, y - 4 * s, 1.3 * s);
      } else if (bt.kind === "dog") {
        ctx.strokeStyle = wht(0.85 * al); ctx.lineWidth = 1.4 * s;
        [-7, -4, 4, 7].forEach((o, i) => {
          const sw = moving ? Math.sin(time / 85 + i * 1.7) * 2.6 * s : 0;
          line(x + o * s, y - 8 * s, x + o * s + sw, y);
        });
        ctx.fillStyle = wht(0.92 * al); rr(x - 9 * s, y - 13 * s, 18 * s, 5.5 * s, 2 * s); ctx.fill();
        rr(x + dir * 9 * s - 3 * s, y - 16 * s, 6 * s, 4.5 * s, 1.5 * s); ctx.fill();
        ctx.fillStyle = col(BLUE, al); dot(x + dir * 10.5 * s, y - 14 * s, 1 * s);
      } else {
        ctx.fillStyle = wht(0.92 * al); rr(x - 5 * s, y - 15 * s, 10 * s, 14 * s, 3 * s); ctx.fill();
        ctx.fillStyle = col(BLUE, al); rr(x - 3.2 * s, y - 12.5 * s, 6.4 * s, 3 * s, 1 * s); ctx.fill();
      }
    };

    /* ---------- 绘制 ---------- */
    const draw = (p: number, time: number) => {
      ctx.clearRect(0, 0, W, H);
      const a = ease(clamp((p - 0.1) / 0.22));
      const b = ease(clamp((p - 0.38) / 0.18));
      const c = ease(clamp((p - 0.62) / 0.18));
      const st = stageOf(p);
      ctx.textBaseline = "middle";
      ctx.setLineDash([]);

      /* 地面 */
      ctx.strokeStyle = wht(0.16); ctx.lineWidth = 1;
      line(W * 0.015, by1 + 0.5, W * 0.985, by1 + 0.5);

      /* 楼体 */
      ctx.strokeStyle = wht(0.16 + 0.1 * a); ctx.lineWidth = 1;
      ctx.strokeRect(bx0 + 0.5, by0 + 0.5, bx1 - bx0, by1 - by0);
      ctx.strokeStyle = wht(0.06);
      for (let f = 1; f < 8; f++) line(bx0, by1 - f * fh + 0.5, bx1, by1 - f * fh + 0.5);
      ctx.fillStyle = wht(0.06 + 0.04 * a);
      for (let f = 0; f < 8; f++) {
        const y = by1 - (f + 0.5) * fh;
        for (let x = bx0 + 10; x < bx1 - 6; x += 14) {
          if (nodes.some((n) => Math.abs(n.y - y) < 2 && x > n.x - 10 && x < n.x + n.bw + 4)) continue;
          ctx.fillRect(x - 1, y - 1, 2, 2);
        }
      }

      /* 楼顶说明：从「各管各的」到「接进同一个数据底座」 */
      font(500, fs);
      ctx.textAlign = "left";
      const t1 = clamp(1 - a * 2.2), t2 = clamp((a - 0.55) / 0.3);
      ctx.fillStyle = wht(0.5 * t1); ctx.fillText(narrow ? "楼里的系统，各管各的" : "楼里的智能系统，各管各的", bx0, by0 - 18);
      ctx.fillStyle = wht(0.62 * t2); ctx.fillText(narrow ? "已建与新增，接进同一底座" : "已建和新增的系统，接进同一个数据底座", bx0, by0 - 18);

      /* ① 走线 + 数据底座 */
      const kOf = (n: Node) => (n.nu ? clamp((a - 0.62) / 0.38) : clamp((a - n.order * 0.07) / 0.42));
      ctx.lineWidth = 1;
      for (const n of nodes) {
        const k = kOf(n);
        if (k <= 0) continue;
        ctx.setLineDash(n.nu ? [3, 3] : []);
        ctx.strokeStyle = col(BLUE, 0.4 * k);
        strokeTo(n.toBus, k * n.busFrac);
      }
      ctx.setLineDash([]);
      if (a > 0) {
        ctx.strokeStyle = col(BLUE, 0.55 * a); ctx.lineWidth = 1.6;
        line(busX, busBot, busX, busBot - (busBot - hy) * a);
        ctx.lineWidth = 1;
        font(600, fs - 0.5);
        ctx.textAlign = "center";
        ctx.fillStyle = col(BLUE, 0.85 * a);
        const mid = (hy + busBot) / 2 + fh * 0.4;
        "数据底座".split("").forEach((ch, i) => ctx.fillText(ch, busX + 10 + (narrow ? 0 : 2), mid + (i - 1.5) * (fs + 2)));
      }

      /* 子系统节点 */
      for (const n of nodes) {
        const k = kOf(n);
        font(500, fs);
        ctx.textAlign = "left";
        if (!n.nu && k < 1) {
          ctx.strokeStyle = wht(0.22 * (1 - k)); ctx.setLineDash([2, 3]);
          rr(n.x - 8, n.y - 9, n.bw + 4, 18, 4); ctx.stroke(); ctx.setLineDash([]);
        }
        if (k > 0) { ctx.fillStyle = col(BLUE, 0.16 * k); dot(n.x, n.y, 8 * s); }
        if (n.nu) {
          ctx.setLineDash([2, 2]); ctx.strokeStyle = k > 0 ? col(BLUE, 0.4 + 0.6 * k) : wht(0.28);
          ctx.strokeRect(n.x - 3.5, n.y - 3.5, 7, 7); ctx.setLineDash([]);
          if (k > 0.98) { ctx.fillStyle = col(BLUE, 0.5); ctx.fillRect(n.x - 2, n.y - 2, 4, 4); }
          ctx.fillStyle = k > 0 ? col(BLUE, 0.5 + 0.4 * k) : wht(0.3);
        } else {
          ctx.fillStyle = wht(0.4 * (1 - k)); ctx.fillRect(n.x - 3, n.y - 3, 6, 6);
          ctx.fillStyle = col(BLUE, k); ctx.fillRect(n.x - 3, n.y - 3, 6, 6);
          ctx.fillStyle = wht(0.42 + 0.48 * k);
        }
        ctx.fillText(n.k, n.x + 9, n.y + 0.5);
      }

      /* 数据粒子 */
      nodes.forEach((n, i) => {
        const k = kOf(n);
        if (k < 1) return;
        for (let j = 0; j < 2; j++) {
          const u = (time / 3400 + i * 0.29 + j * 0.5) % 1;
          const path = b > 0.5 ? n.toHub : n.toBus;
          const q = at(path, u);
          glow(q.x, q.y, BLUE, a * Math.min(1, (1 - u) * 6, u * 8));
        }
      });

      /* ② 智能体中枢 + 三条业务线 */
      const lastCy = cards[cards.length - 1].cy;
      if (b > 0) {
        ctx.strokeStyle = col(BLUE, 0.55 * b); ctx.lineWidth = 1.6;
        line(busX, hy, busX + (sx - R - busX) * b, hy);
        ctx.lineWidth = 1;
        ctx.strokeStyle = col(BLUE, 0.32 * b);
        line(sx, hy + R, sx, hy + R + (lastCy - hy - R) * b);
      }
      if (c > 0) {
        ctx.strokeStyle = col(BLUE, 0.45 * c);
        line(sx, lastCy, sx, lastCy + (by1 - lastCy) * c);
      }

      cards.forEach((cd, i) => {
        const kb = clamp((b - i * 0.14) / 0.5);
        if (kb <= 0) return;
        const lane = LANES[i];
        const u = (time / 4800 + i / 3) % 1;
        const done = u >= 0.66 && u < 0.97;
        const x0 = cx0, x1 = cx1, w = x1 - x0, h = cd.h, cy = cd.cy, y0 = cy - h / 2;
        const two = w < 250;

        ctx.strokeStyle = col(BLUE, 0.32 * kb); line(sx, cy, x0, cy);
        rr(x0, y0, w, h, 8);
        ctx.fillStyle = wht(0.04 * kb); ctx.fill();
        ctx.strokeStyle = done ? col(GREEN, 0.6 * kb) : wht(0.14 * kb); ctx.stroke();

        font(700, narrow ? 11.5 : 13.5);
        ctx.textAlign = "left";
        ctx.fillStyle = wht(0.94 * kb);
        const ly = two ? cy - h * 0.2 : cy + 0.5;
        ctx.fillText(lane.k, x0 + (two ? 10 : 14), ly);
        const lw = ctx.measureText(lane.k).width;

        const dy = two ? cy + h * 0.22 : cy - 6;
        const dx0 = two ? x0 + 14 : x0 + Math.max(w * 0.44, lw + 30);
        const dx1 = x1 - (two ? 30 : 36);
        const step = (dx1 - dx0) / 3;
        const tone = done ? GREEN : BLUE;
        for (let j = 0; j < 4; j++) {
          const t0 = 0.06 + j * 0.16;
          const x = dx0 + j * step;
          if (j < 3) {
            ctx.strokeStyle = wht(0.14 * kb); line(x, dy, x + step, dy);
            const f = clamp((u - t0) / 0.16);
            if (f > 0) { ctx.strokeStyle = col(tone, 0.9 * kb); ctx.lineWidth = 1.5; line(x, dy, x + step * f, dy); ctx.lineWidth = 1; }
          }
          const lit = u >= t0;
          ctx.fillStyle = lit ? col(tone, kb) : BG; dot(x, dy, 3.2 * s);
          if (!lit) { ctx.strokeStyle = wht(0.32 * kb); ring(x, dy, 3.2 * s); }
          if (!two) {
            font(500, 10.5); ctx.textAlign = "center";
            ctx.fillStyle = wht((lit ? 0.75 : 0.36) * kb);
            ctx.fillText(STEPS[j], x, cy + 10);
          }
        }
        if (done) check(x1 - (two ? 14 : 17), dy, 6.5 * s, kb * clamp((u - 0.66) / 0.05));
        if (two) {
          // 窄卡：不在圆点下写四个字，改为标题行右侧显示当前步骤
          let cur = -1;
          for (let j = 0; j < 4; j++) if (u >= 0.06 + j * 0.16) cur = j;
          font(600, 10.5);
          const label = done ? "已复核" : cur >= 0 ? STEPS[cur] + "中" : "";
          if (cur >= 0 && lw + ctx.measureText(label).width + 30 <= w) {
            ctx.textAlign = "right";
            ctx.fillStyle = done ? col(GREEN, 0.95 * kb) : col(BLUE, 0.9 * kb);
            ctx.fillText(label, x1 - 10, ly);
          }
        }

        // 楼里对应的位置：先亮蓝色告警环，办完亮绿色
        const n = nodes[lane.n];
        if (u < 0.2) { const ph = u / 0.2; ctx.strokeStyle = col(BLUE, (1 - ph) * 0.95 * kb); ctx.lineWidth = 1.4; ring(n.x, n.y, 5 + ph * 18 * s); ctx.lineWidth = 1; }
        if (u >= 0.66 && u < 0.88) { const ph = (u - 0.66) / 0.22; ctx.strokeStyle = col(GREEN, (1 - ph) * 0.95 * kb); ctx.lineWidth = 1.4; ring(n.x, n.y, 5 + ph * 15 * s); ctx.lineWidth = 1; }
        // 中枢派单
        if (u >= 0.06 && u < 0.22) {
          const q = at(mkPath([{ x: sx, y: hy + R }, { x: sx, y: cy }, { x: x0, y: cy }]), (u - 0.06) / 0.16);
          glow(q.x, q.y, BLUE, kb);
        }
      });

      /* 中枢本体（② 出现，③ 变成项目大脑） */
      if (b > 0) {
        if (c > 0) {
          const g = ctx.createRadialGradient(sx, hy, 0, sx, hy, R * 4.2);
          g.addColorStop(0, col(BLUE, 0.3 * c)); g.addColorStop(1, col(BLUE, 0));
          ctx.fillStyle = g; dot(sx, hy, R * 4.2);
          ctx.setLineDash([2, 4]); ctx.lineDashOffset = -time / 60;
          ctx.strokeStyle = col(BLUE, 0.6 * c); ring(sx, hy, R * 1.75);
          ctx.lineDashOffset = time / 90; ctx.strokeStyle = col(BLUE, 0.28 * c); ring(sx, hy, R * 2.45);
          ctx.setLineDash([]); ctx.lineDashOffset = 0;
        }
        const ph = (time / 2100) % 1;
        ctx.strokeStyle = col(BLUE, (1 - ph) * 0.5 * b); ring(sx, hy, R + ph * R * 1.3);
        ctx.fillStyle = BG; dot(sx, hy, R);
        ctx.strokeStyle = col(BLUE, 0.95 * b); ctx.lineWidth = 1.6; ring(sx, hy, R); ctx.lineWidth = 1;
        ctx.fillStyle = col(BLUE, b); dot(sx, hy, R * 0.32);
        for (let j = 0; j < 3; j++) {
          const ang = time / 900 + (j * Math.PI * 2) / 3;
          ctx.fillStyle = wht(0.85 * b); dot(sx + Math.cos(ang) * R * 0.66, hy + Math.sin(ang) * R * 0.66, 1.5);
        }
        const lx = sx + R * 1.9 + 8;
        ctx.textAlign = "left";
        font(700, narrow ? 13 : 15);
        ctx.fillStyle = wht(0.96 * b * (1 - c)); ctx.fillText("AI 智能体", lx, hy - 8);
        ctx.fillStyle = wht(0.96 * c); ctx.fillText("项目大脑", lx, hy - 8);
        font(500, fs - 0.5);
        ctx.fillStyle = wht(0.58 * b * (1 - c)); ctx.fillText("行业数据 · 本地流通", lx, hy + 10);
        ctx.fillStyle = wht(0.62 * c); ctx.fillText(narrow ? "调度机器人" : "调度机器人与具身智能", lx, hy + 10);
      }

      /* ③ 项目大脑下发指令，机器人出发、到点完成 */
      if (c > 0) {
        for (const bt of bots) {
          const tt = time + bt.o;
          const n = Math.floor(tt / bt.T);
          const u = (tt % bt.T) / bt.T;
          const from = n % 2 ? bt.b : bt.a, to = n % 2 ? bt.a : bt.b;
          const dir = to > from ? 1 : -1;
          if (u < 0.22) {
            const path = mkPath([{ x: sx, y: hy + R }, { x: sx, y: by1 }, { x: to, y: by1 }]);
            const q = at(path, u / 0.22), q2 = at(path, Math.max(0, u / 0.22 - 0.06));
            ctx.strokeStyle = col(BLUE, 0.9 * c); ctx.lineWidth = 2; line(q2.x, q2.y, q.x, q.y); ctx.lineWidth = 1;
            glow(q.x, q.y, BLUE, c);
          }
          if (u > 0.12 && u < 0.78) {
            const fa = Math.min(1, (u - 0.12) / 0.08, (0.78 - u) / 0.08);
            ctx.setLineDash([3, 4]); ctx.strokeStyle = col(BLUE, 0.75 * fa * c);
            line(from, by1 + 5, to, by1 + 5); ctx.setLineDash([]);
            ctx.fillStyle = col(BLUE, 0.9 * fa * c); dot(to, by1 + 5, 2.2);
          }
          const m = clamp((u - 0.22) / 0.53);
          const x = from + (to - from) * easeIO(m);
          drawBot(bt, x, dir, m > 0 && m < 1, c, time);
          if (u >= 0.75 && u < 0.97) {
            const ph = (u - 0.75) / 0.22;
            ctx.strokeStyle = col(GREEN, (1 - ph) * 0.9 * c); ctx.lineWidth = 1.4; ring(to, by1 - 7 * s, 6 + ph * 14 * s); ctx.lineWidth = 1;
            check(to, by1 - 25 * s, 5.5 * s, c * Math.min(1, (0.97 - u) / 0.06, (u - 0.75) / 0.04));
          }
        }
      }

      /* 地面下的三步标记，与左侧三章对应 */
      const fy = by1 + Math.max(22, H * 0.065);
      const marks: [string, number, CanvasTextAlign, number][] = [
        [narrow ? "① 楼宇" : "① 盘活楼宇", bx0, "left", 1],
        [narrow ? "② 智能体" : "② 数据流通 · 智能体办事", narrow ? cx0 : busX - 4, "left", 2],
        [narrow ? "③ 机器人" : "③ 项目大脑 · 机器人", cx1, "right", 3],
      ];
      font(600, fs);
      for (const [t, x, al, k] of marks) {
        ctx.textAlign = al;
        ctx.fillStyle = st === k ? col(BLUE, 1) : st > k ? wht(0.72) : wht(0.3);
        ctx.fillText(t, x, fy);
      }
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
      else { if (!autoStart) autoStart = t; p = clamp((t - autoStart) / 9000); }
      progRef.current = p;
      setStage((v) => (v === stageOf(p) ? v : stageOf(p)));
      draw(p, t);
      if (visible) raf = requestAnimationFrame(loop);
    };

    build();
    if (reduce) { draw(1, 3200); setStage(4); }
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
      build(); draw(progRef.current, performance.now());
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
