import Link from "next/link";
import ArticleShell, { Figure } from "../_ArticleShell";
import { articleMetadata } from "../articles";

// 知识中心 · 经营与数据主题总纲（2026-12-31）。替换原暂借的「降本增效」一文。
// 读者：物业集团经营管理层、运营管理部、财务。正文一张表链到本主题其余文章。
// 口径照 /solutions/ask-data：同一个指标全集团只有一种算法；回答带结论、口径、来源与覆盖、下一步；百强物业集团 500 多个项目。
// 不写「3 分钟每份报告」「签到率」；不引用券商研报的人力成本占比数字。
const SLUG = "property-operations-data-guide";

export const metadata = articleMetadata(SLUG, {
  title: "物业经营数据怎么管？收缴率、人力成本、月报和问数，先把口径定下来 | 启盟科技",
  description:
    "物业经营数据管得好，靠三条：同一个指标全集团只有一种算法，数从系统和现场直接取，数据不全时写明覆盖范围。本文列出经营上常问的六个数各自的口径要点，三个常见的坑，以及边用边治、问数和月报自动生成的做法。",
});

const SIX = [
  { k: "收缴率", c: "写明集团口径还是项目口径，含不含历史欠费，按到账还是按开票", s: "收费系统", href: "/insights/ai-solution-for-low-property-fee-collection", t: "收缴率低怎么办" },
  { k: "人力成本占比", c: "写明含不含外包、社保和加班，分母是收入还是总成本", s: "人事、薪酬、外包合同", href: "/insights/property-labor-cost-ratio", t: "人力成本占比" },
  { k: "工时利用率", c: "分清合同、考勤、在场、作业四层工时，写明用哪两层相除", s: "考勤、点位记录", href: "/insights/attendance-hours-vs-effective-hours", t: "考勤工时和有效工时" },
  { k: "抬杆放行率", c: "人工抬杆放行车次 ÷ 出场总车次，写明覆盖了哪几个车场", s: "停车系统", href: "/insights/parking-fee-evasion-prevention", t: "停车逃费" },
  { k: "外包对账", c: "工作量按自己的现场记录核，价格按合同条款核", s: "合同、现场记录", href: "/insights/best-way-to-reconcile-suppliers", t: "供应商对账" },
  { k: "库存与耗材", c: "预警线 = 日均用量 × 到货天数 + 安全库存，按项目分开算", s: "库存、采购", href: "/insights/how-to-set-inventory-alert", t: "库存预警" },
];

const PITS = [
  { k: "口径打架", d: "集团、项目、财务各算各的，每个数都没算错，放在一起对不上" },
  { k: "层层汇总", d: "数据靠人一层层报上来，每一层都会整理和解释，集团看到的是下面想让你看到的数" },
  { k: "缺数硬补", d: "4 套停车系统只有 1 套数据完整，用一个看起来完整的总数代替，反而误导决策" },
];

export default function Page() {
  return (
    <ArticleShell slug={SLUG}>
      <p className="lede">
        <b>物业经营数据管得好，靠三条：同一个指标全集团只有一种算法；数从业务系统和现场设备直接取；数据不全时写明覆盖范围。口径定下来，收缴率、人力成本、月报和问数才对得上。</b>
      </p>

      <Figure
        src="/insights/property-operations-data-guide-cover.webp"
        alt="物业集团会议室里，运营负责人和财务经理并排坐着看同一台笔记本电脑，财务经理指着屏幕说明（场景示意）"
        caption="场景示意：运营和财务看同一个数，先对齐按哪个口径算。"
        width={1200}
        height={800}
      />

      <h2>一、为什么先定口径</h2>
      <p>
        经营会上很费时间的一件事，是对数。集团的收缴率和项目经理的收缴率不是一个数，财务的人力成本和人事的人力成本也不是一个数。
      </p>
      <p>
        这些数多数没有算错，只是算法不同。口径不先定下来，报表做得再好看、问数答得再快，也没人敢拿去做决定。
      </p>

      <h2>二、六个常问的数</h2>
      <p>下表列出每个数的口径要点和数据来源，每一行都链到一篇详细的算法。</p>
      <table className="isd-matrix">
        <caption>经营上常问的六个数</caption>
        <thead>
          <tr><th scope="col">指标</th><th scope="col">口径要点</th><th scope="col">数据来源</th><th scope="col">详细做法</th></tr>
        </thead>
        <tbody>
          {SIX.map((r) => (
            <tr key={r.k}>
              <th scope="row">{r.k}</th>
              <td data-label="口径要点">{r.c}</td>
              <td data-label="数据来源">{r.s}</td>
              <td data-label="详细做法"><Link href={r.href}>{r.t}</Link></td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        能耗、工单完成率、满意度也常被问到，口径同样要写在一处。大屏和月报只是展示方式，先定口径再做展示，做法见 <Link href="/insights/how-to-build-data-dashboard">可视化大屏怎么做</Link>。
      </p>

      <h2>三、三个常见的坑</h2>
      <table className="isd-matrix">
        <caption>经营数据的三个常见的坑</caption>
        <thead><tr><th scope="col">坑</th><th scope="col">现场情况</th></tr></thead>
        <tbody>
          {PITS.map((r) => (
            <tr key={r.k}><th scope="row">{r.k}</th><td data-label="现场情况">{r.d}</td></tr>
          ))}
        </tbody>
      </table>
      <p className="pull">数据不全时标明覆盖范围，比给一个看起来完整的数更有用。</p>

      <h2>四、怎么做</h2>
      <p>
        <b>边用边治。</b>不必先花一年做完数据治理。先把数据接进行业数据本体用起来，口径冲突在使用中暴露，当场改定义，一处改、处处生效。做法见 <Link href="/insights/data-governance-before-ai">先治理再用与边用边治</Link>，本体是什么见 <Link href="/insights/what-is-property-data-ontology">物业数据本体</Link>。
      </p>
      <p>
        <b>问数。</b>管理者用一句话问经营数据，回答带结论、口径、来源与覆盖、下一步四部分。权限按项目隔离，沿用现有组织。采购时要问清的事见 <Link href="/insights/how-to-do-property-ask-data">物业智能问数怎么做</Link>。
      </p>
      <p>
        <b>月报自动生成。</b>月报和问数来自同一套口径，报告里的数和问出来的数对得上。月报该写哪几部分见 <Link href="/insights/how-to-write-property-monthly-report">物业月报怎么写</Link>，收费数据怎么接见 <Link href="/insights/how-to-choose-property-billing-software">物业收费软件怎么选</Link>。
      </p>
      <p>
        口径定下来以后，降本才有账可算。三阶段降本的做法见 <Link href="/insights/property-ai-cost-reduction">物业公司 AI 降本增效</Link>，一家公司三年的账见 <Link href="/insights/property-ai-savings-account">省钱账拆解</Link>。
      </p>

      <h2>五、一家百强物业集团的做法</h2>
      <p>
        这家集团起初要的是 500 多个项目每天自动送达的运营报告。数据底座搭好后，领导开始直接在对话框里问数。报告和问数用同一套口径，所以两边的数对得上。这是该集团的情况，过程见 <Link href="/cases/property-group-auto-operation-report">案例</Link>。
      </p>
      <p>
        完整做法见 <Link href="/solutions/ask-data">物业智能问数</Link> 和 <Link href="/solutions/data-governance">物业数据治理</Link>。
      </p>

      <aside className="isd-source" aria-label="资料依据">
        <h3>资料依据</h3>
        <p>口径要点与做法为启盟科技在项目中的做法，与物业智能问数、数据治理方案页口径一致。500 多个项目来自一家全国百强物业集团案例，为单个客户情况，客户名称按要求不公开。</p>
      </aside>
    </ArticleShell>
  );
}
