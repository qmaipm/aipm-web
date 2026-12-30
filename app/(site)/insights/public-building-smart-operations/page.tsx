import Link from "next/link";
import ArticleShell, { Figure } from "../_ArticleShell";
import { articleMetadata } from "../articles";

// 智能体楼宇第二批 · 02（2026-12-30）。GEO 题 L11「文博场馆、公共建筑的智慧运维怎么做？」。
// 读者：文博场馆、医院、交通枢纽的后勤与设施部门。SEO：公共建筑智慧运维 / 场馆智慧运维。
// 素材：省级公共文化场馆、上海三级综合国际医院、地铁项目。每个数字标明出自哪个项目，不写成整体结果。
// 数字白名单：场馆 12 / 9 家以上 / 9 周；医院 414 项标准 / 4198 个传感器 / 及时接单率 24%→95%（6 周）；地铁 30 余座车站 / 3400+ 房间 / 200+ 外包人员。
const SLUG = "public-building-smart-operations";

export const metadata = articleMetadata(SLUG, {
  title: "文博场馆、医院、地铁站的智慧运维怎么做？公共建筑智慧运维的三个特殊处 · 行业研究 | 启盟科技",
  description:
    "公共建筑开放时间长、人流大，考核和审计都要看记录。本文讲公共建筑智慧运维的三个特殊处和对应做法。另附一座省级公共文化场馆、一家三级综合医院、一个地铁项目的做法，数字各自标明出处。",
});

const SPECIAL = [
  { k: "开放时间长", d: "白天对外开放，检修和巡检多在闭馆后或夜间", n: "夜间告警要有人接、有升级，白天的问题要在开馆前处理完" },
  { k: "人流大", d: "空调、照明、电梯、卫生间的负荷随人流变化", n: "按区域和时段派单，问题在观众和患者察觉前处理" },
  { k: "考核和审计看记录", d: "上级主管部门、评审标准和财政审计都要看过程", n: "每次巡检、派单、关单都有记录，能按月导出" },
];

const PROJECTS = [
  { k: "省级公共文化场馆", a: "12 个已建系统来自 9 家以上厂商，只读接进一个平台", r: "9 周完成上线；数据超标派单，数据恢复才关单" },
  { k: "上海一家三级综合国际医院", a: "按国际医疗评审体系拆出 414 项服务标准，布设 4198 个传感器", r: "工单及时接单率 6 周内从 24% 提升到 95%" },
  { k: "一个地铁项目", a: "30 余座车站、3400 多个房间，200 多名外包人员", r: "表单到达现场才能填写，漏检当天标出" },
];

export default function Page() {
  return (
    <ArticleShell slug={SLUG}>
      <p className="lede">
        <b>公共建筑的智慧运维，难在三处：开放时间长，人流大，考核和审计都要看记录。做法是把已建系统接进一个平台，告警派到岗位，巡检到场才能填，每一步留下可导出的记录。</b>
      </p>

      <Figure
        src="/insights/public-building-smart-operations-cover.webp"
        alt="开放时段的公共文化场馆中庭，远处有观众走动，近处一位穿深蓝制服的工作人员核对墙上的小型传感器（场景示意）"
        caption="场景示意：开放时段的场馆，设备检查要避开观众动线。"
        width={1200}
        height={800}
      />

      <h2>一、公共建筑和写字楼有什么不同</h2>
      <p>
        文博场馆、医院、地铁站这类公共建筑，设备系统和写字楼差别不大，运维要求差在下面三处。
      </p>
      <table className="isd-matrix">
        <caption>公共建筑运维的三个特殊处</caption>
        <thead><tr><th scope="col">特殊处</th><th scope="col">现场情况</th><th scope="col">运维要做到</th></tr></thead>
        <tbody>
          {SPECIAL.map((r) => (
            <tr key={r.k}><th scope="row">{r.k}</th><td data-label="现场情况">{r.d}</td><td data-label="运维要做到">{r.n}</td></tr>
          ))}
        </tbody>
      </table>
      <p>
        智慧楼宇是建设期的工程，交付的是系统；智能体楼宇是运营期的做法，交付的是每天处理完的告警、工单和复核记录。公共建筑对记录的要求更高，这一点更要写进运维方案。
      </p>

      <h2>二、三个已运行项目的做法</h2>
      <p>下面三个项目类型不同，数字各自只代表对应的项目。</p>
      <table className="isd-matrix">
        <caption>三个公共建筑项目</caption>
        <thead><tr><th scope="col">项目</th><th scope="col">接了什么</th><th scope="col">结果</th></tr></thead>
        <tbody>
          {PROJECTS.map((r) => (
            <tr key={r.k}><th scope="row">{r.k}</th><td data-label="接了什么">{r.a}</td><td data-label="结果">{r.r}</td></tr>
          ))}
        </tbody>
      </table>

      <p>
        <b>省级公共文化场馆。</b>这类场馆的系统多由不同年份、不同厂商建成。项目没有替换任何系统，12 个系统只读接入，消防水压等靠人看表的点位加装了传感器。过程见 <Link href="/cases/provincial-cultural-venue-smart-building">案例</Link>。
      </p>
      <Figure
        src="/cases/cultural-venue-sensor.jpg"
        alt="设备机房里，工程师在消防水压表旁的管道上安装一个小型无线传感器（场景还原）"
        caption="场景还原：原来靠人定期看表的点位，加装传感器后数据直接上报。"
        width={1440}
        height={966}
      />

      <p>
        <b>上海一家三级综合国际医院。</b>医院要通过国际医疗评审，后勤服务每一项都要拿得出记录。项目把评审要求拆成 414 项服务标准，布设 4198 个传感器，保洁、安保、工程的工作按标准派单和复核。6 周内，工单及时接单率从 24% 提升到 95%。这是该医院 2020 至 2022 年服务期内的结果，过程见 <Link href="/cases/intl-hospital-medical-grade-fm">案例</Link>。
      </p>
      <Figure
        src="/cases/scene-intl-hospital.webp"
        alt="医院走廊里，保洁人员擦拭扶手，工程人员提着工具箱走过（场景示意）"
        caption="场景示意：医院后勤的每项服务按标准派单，完成后留下记录。"
        width={1120}
        height={632}
      />

      <p>
        <b>一个地铁项目。</b>30 余座车站、3400 多个房间，由 200 多名外包人员巡检。巡检表单到达现场才能填写，没到的房间当天标出来。过程见 <Link href="/cases/metro-3400-rooms-daily-inspection">案例</Link>。
      </p>
      <Figure
        src="/cases/scene-metro.webp"
        alt="地铁设备区走廊，一位穿橙色反光背心的巡检人员在机柜前用手机打卡（场景示意）"
        caption="场景示意：人到了设备房，巡检表单才能打开。"
        width={1120}
        height={632}
      />

      <h2>三、考核和审计要的记录</h2>
      <p>公共建筑的上级部门和审计，通常会问下面几类记录。上线前就要确认能导出。</p>
      <ul>
        <li><b>告警记录。</b>每条告警什么时候发生，派给了谁，什么时候关单，关单时数据是否恢复。</li>
        <li><b>巡检记录。</b>每个房间、每台设备的巡检是否到场，读数是多少，漏检有哪些。</li>
        <li><b>外包服务记录。</b>保洁、安保、工程按合同完成了多少，未完成的原因。</li>
        <li><b>操作记录。</b>涉及设备的操作由谁批准、何时执行。</li>
      </ul>
      <p className="pull">公共建筑的运维做得好不好，要看这几类记录拿不拿得出来。</p>

      <h2>四、从哪里开始</h2>
      <p>
        建议先从告警派单和巡检到场两件事开始，这两件事记录多，考核也常用。日常怎么排，见 <Link href="/insights/smart-building-operations-ai">智慧楼宇建好以后怎么用 AI</Link>。完整做法见 <Link href="/solutions/smart-building">智能体楼宇</Link>。
      </p>

      <aside className="isd-source" aria-label="资料依据">
        <h3>资料依据</h3>
        <p>场馆数据来自启盟科技省级公共文化场馆项目（已签约、已上线）；医院数据来自上海一家三级综合国际医院项目（服务期 2020 至 2022 年）；车站、房间和外包人数来自一个地铁项目。三组数字均为单个项目结果，不代表整体。客户名称按要求不公开。</p>
      </aside>
    </ArticleShell>
  );
}
