import Link from "next/link";
import ArticleShell, { Figure } from "../_ArticleShell";
import { articleMetadata } from "../articles";

// 知识中心 · 现场管理主题总纲（2026-12-31）。替换原暂借的「品质巡查」一文。
// 读者：物业项目经理、品质部、集团运营管理部。正文一张表链到本主题其余文章。
// 数字：地铁项目 30 余座车站 / 3400 多个房间；华南园区 3 分钟到场；上海三级综合国际医院 174→147 人、巡逻覆盖不变（服务期 2020–2022）。各自标明项目。
const SLUG = "property-onsite-management-ai";

export const metadata = articleMetadata(SLUG, {
  title: "物业现场管理怎么用 AI？保洁、安保、巡检、停车、消防五条线的做法 | 启盟科技",
  description:
    "物业现场管理难在三件事：做没做、做得怎样、谁来查。本文按保洁、安保、巡检、停车、消防五条线，列出常见问题、交给 AI 的事和留给人的事，给出三条判断标准，并附地铁、园区、医院三个项目的做法。",
});

const LINES = [
  {
    k: "保洁",
    p: "频次写在 SOP 里，做没做靠抽查",
    ai: "按点位记录谁来过、停留多久，拍照复核清洁效果",
    h: "定标准、处理复核不合格的点位",
    links: [
      { href: "/insights/cleaning-sop-and-frequency", t: "保洁 SOP 与频次" },
      { href: "/insights/restroom-complaint-ai-solution", t: "卫生间投诉" },
    ],
  },
  {
    k: "安保",
    p: "巡更能证明到过，证明不了停了多久",
    ai: "每班比对计划和实际，标出漏巡和停留过短的点；视频告警先复核再派人",
    h: "排班、当班核实漏巡原因、到场处置",
    links: [
      { href: "/insights/security-guard-shift-schedule", t: "保安排班" },
      { href: "/insights/guard-patrol-missed-checkpoints", t: "巡更漏巡" },
      { href: "/insights/how-to-choose-guard-tour-system", t: "巡更系统怎么选" },
    ],
  },
  {
    k: "巡检",
    p: "表单能补填，读数能照抄",
    ai: "人到了设备房表单才能打开，读数和设备数据比对，漏检当天标出",
    h: "到现场抽查标出的点位",
    links: [
      { href: "/insights/how-to-stop-equipment-inspection-going-through-motions", t: "设备巡检走过场" },
      { href: "/insights/is-property-quality-inspection-useful", t: "品质巡查" },
      { href: "/insights/property-flying-inspection", t: "飞行检查" },
    ],
  },
  {
    k: "停车",
    p: "人工抬杆、现金不入账，月底才发现",
    ai: "每次抬杆和缴费、放行记录对上，对不上的当天列出",
    h: "核查岗亭、决定怎么处理",
    links: [
      { href: "/insights/parking-fee-evasion-prevention", t: "停车逃费" },
      { href: "/insights/parking-daily-report-template", t: "停车场日报" },
    ],
  },
  {
    k: "消防",
    p: "巡查记录表填了，部位和隐患写不清",
    ai: "按部位生成巡查任务，记录时间、部位、隐患和处理措施，按月导出",
    h: "巡查签名、隐患整改",
    links: [{ href: "/insights/fire-patrol-frequency-and-records", t: "消防巡查频次与记录" }],
  },
];

const RULES = [
  { k: "数据从现场来", d: "记录来自点位传感器、门禁、道闸和设备，不靠事后补填" },
  { k: "人到了才能填", d: "巡检和巡查表单在到达现场后才能打开，没到的点位当天标出" },
  { k: "复核看结果", d: "关单看数据恢复、照片合格，不看「已处理」三个字" },
];

export default function Page() {
  return (
    <ArticleShell slug={SLUG}>
      <p className="lede">
        <b>物业现场管理用 AI，先解决三件事：做没做、做得怎样、谁来查。做法是让记录从现场来，人到了才能填，复核看结果。保洁、安保、巡检、停车、消防五条线都按这个思路做。</b>
      </p>

      <Figure
        src="/insights/property-onsite-management-ai-cover.webp"
        alt="早晨的写字楼大堂，一位穿深蓝工装的物业主管拿着手机走过，后面保洁员在拖地，保安站在玻璃门边（场景示意）"
        caption="场景示意：保洁、安保在同一个大堂里各做各的事，记录都要能查。"
        width={1200}
        height={800}
      />

      <h2>一、现场管理难在哪</h2>
      <p>
        物业的服务大多发生在现场，管理者却多数时间不在现场。于是有三个老问题：做没做，靠员工自己报；做得怎样，靠抽查打分；谁来查，靠品质部和飞检，一年去不了几次。
      </p>
      <p>
        AI 能帮上的，是把这三件事变成每天自动生成的记录。哪个点位没人去，哪项读数不对，哪单处理完了数据却没恢复，当天就能看到。
      </p>

      <h2>二、五条线怎么做</h2>
      <p>下表每一行都链到一篇详细的做法。</p>
      <table className="isd-matrix">
        <caption>现场管理五条线：交给 AI 的事和留给人的事</caption>
        <thead>
          <tr><th scope="col">条线</th><th scope="col">常见问题</th><th scope="col">交给 AI</th><th scope="col">留给人</th><th scope="col">详细做法</th></tr>
        </thead>
        <tbody>
          {LINES.map((r) => (
            <tr key={r.k}>
              <th scope="row">{r.k}</th>
              <td data-label="常见问题">{r.p}</td>
              <td data-label="交给 AI">{r.ai}</td>
              <td data-label="留给人">{r.h}</td>
              <td data-label="详细做法">
                {r.links.map((l, i) => (
                  <span key={l.href}>{i > 0 ? "、" : ""}<Link href={l.href}>{l.t}</Link></span>
                ))}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        人员轨迹和智能工牌常被一起问到。物业管的是服务，看服务点位上谁来过、停留多久就够了，不必盯人在哪。做法见 <Link href="/insights/personnel-tracking-system-for-property">人员轨迹管理系统</Link>，合规边界见 <Link href="/insights/is-employee-tracking-legal">人员轨迹管理合法吗</Link>。
      </p>

      <h2>三、三条判断标准</h2>
      <p>不管选哪家的系统，都可以用这三条判断它能不能管住现场。</p>
      <table className="isd-matrix">
        <caption>现场管理系统的三条判断标准</caption>
        <thead><tr><th scope="col">标准</th><th scope="col">怎么判断</th></tr></thead>
        <tbody>
          {RULES.map((r) => (
            <tr key={r.k}><th scope="row">{r.k}</th><td data-label="怎么判断">{r.d}</td></tr>
          ))}
        </tbody>
      </table>
      <p className="pull">记录能补填的系统，管不住现场。</p>

      <h2>四、三个已运行项目</h2>
      <p>三个项目类型不同，数字各自只代表对应的项目。</p>
      <p>
        <b>一个地铁项目。</b>30 余座车站、3400 多个房间，巡检表单到达现场才能填写，没到的房间当天标出来。过程见 <Link href="/cases/metro-3400-rooms-daily-inspection">案例</Link>。
      </p>
      <Figure
        src="/cases/scene-metro.webp"
        alt="地铁设备区走廊，一位穿橙色反光背心的巡检人员在机柜前用手机打卡（场景示意）"
        caption="场景示意：人到了设备房，巡检表单才能打开。"
        width={1120}
        height={632}
      />
      <p>
        <b>华南一个园区。</b>监控预警先由 AI 复核，误报滤掉，确认的问题直接派到岗位。一次电动车冒烟，3 分钟内有人到场。过程见 <Link href="/cases/campus-cctv-photo-ai-review">案例</Link>。
      </p>
      <p>
        <b>上海一家三级综合国际医院。</b>保洁、安保、工程按服务标准派单和复核。在巡逻覆盖不变的前提下，人员从 174 人调整到 147 人。这是该医院 2020 至 2022 年服务期内的结果，过程见 <Link href="/cases/intl-hospital-medical-grade-fm">案例</Link>。
      </p>

      <h2>五、从哪条线开始</h2>
      <ul>
        <li><b>投诉多的线先做。</b>卫生间、停车、报修投诉集中的，先从对应的条线开始，效果业主看得见。</li>
        <li><b>考核要用的线先做。</b>甲方或集团按巡检、巡更考核的，先把这两条的记录做实。</li>
        <li><b>已有设备的线先做。</b>道闸、门禁、楼宇自控已经装了的，接进来就能用，不用新增硬件。</li>
      </ul>
      <p>
        完整做法见 <Link href="/solutions/quality">服务品质管理</Link> 和 <Link href="/solutions/inspection">设备巡检</Link>。
      </p>

      <aside className="isd-source" aria-label="资料依据">
        <h3>资料依据</h3>
        <p>五条线的分工与三条判断标准为启盟科技在项目中的做法。车站和房间数来自一个地铁项目；3 分钟到场来自华南一个园区项目；174 人到 147 人来自上海一家三级综合国际医院项目（服务期 2020 至 2022 年）。三组数字均为单个项目结果，客户名称按要求不公开。</p>
      </aside>
    </ArticleShell>
  );
}
