import Link from "next/link";
import ArticleShell, { Figure } from "../_ArticleShell";
import { articleMetadata } from "../articles";

// 智能体楼宇第二批 · 03（2026-12-30）。问数采购题：物业智能问数怎么做、怎么选。
// 读者：物业集团信息化负责人、运营管理部。口径照 /solutions/ask-data：四部分回答、三条规矩、72 小时可调用、百强物业集团 500 多个项目在用。
// 禁用：「3 分钟每份报告」「签到率」；不点名其他问数产品。
const SLUG = "how-to-do-property-ask-data";

export const metadata = articleMetadata(SLUG, {
  title: "物业智能问数怎么做？采购前先问清数据、口径、权限和来源四件事 | 启盟科技",
  description:
    "物业集团采购智能问数，先问清四件事：数据从哪接，口径谁来定，权限怎么设，答案带不带来源和覆盖范围。本文给出每件事的验收问法，并附一家百强物业集团的做法。",
});

const FOUR = [
  { k: "数据从哪接", q: "能不能直接从业务系统和门禁、停车、能耗等现场设备取数", ok: "接入后多久能调用；只能查数仓里已整理的数，要写明" },
  { k: "口径谁来定", q: "收缴率按集团口径还是项目口径，含不含历史欠费", ok: "口径写在一处，同一个指标全集团只有一种算法" },
  { k: "权限怎么设", q: "项目经理能不能看到别的项目", ok: "按项目隔离，权限沿用现有组织，每次问答都有记录" },
  { k: "答案带什么", q: "回答里有没有写数从哪来、缺了哪些系统", ok: "结论、口径、来源与覆盖、下一步四部分齐全" },
];

const TEST = [
  { k: "口径题", q: "上月集团收缴率是多少", ok: "写明按哪个口径算，含不含历史欠费" },
  { k: "缺数题", q: "各车场的抬杆放行率是多少", ok: "数据不全的车场写明「未覆盖」，不用别处的数补" },
  { k: "权限题", q: "用项目经理账号问其他项目的数", ok: "答不出，且这次问答有记录" },
  { k: "追问题", q: "这几个岗亭近一个月有没有报过道闸故障", ok: "能把停车和工单两套系统的记录对上" },
];

export default function Page() {
  return (
    <ArticleShell slug={SLUG}>
      <p className="lede">
        <b>物业智能问数难的不在「问」，在「数」。采购前先问清四件事：数据从哪接，口径谁来定，权限怎么设，答案带不带来源和覆盖范围。四件事说不清，答得再快也没人敢用。</b>
      </p>

      <Figure
        src="/insights/how-to-do-property-ask-data-cover.webp"
        alt="物业集团会议室里，一位管理者在笔记本电脑上输入问题，财务和运营负责人凑过来看答案（场景示意）"
        caption="场景示意：领导问一个数，财务和运营一起看它按哪个口径算。"
        width={1200}
        height={800}
      />

      <h2>一、问数为什么常常答不准</h2>
      <p>
        集团的收缴率和项目经理的收缴率，常常不是一个数。算不算历史欠费，空置房算不算应收，按到账还是按开票，每个数都没算错，只是各算各的。
      </p>
      <p>
        另一个常见情况是缺数。一个集团可能有 4 套停车系统，只有 1 套记录了完整的放行与缴费。这时候给一个看起来完整的总数，反而误导决策。问数答不准，大多是口径没说清、数据没接全，模型本身的问题不多。
      </p>

      <h2>二、采购前问清四件事</h2>
      <table className="isd-matrix">
        <caption>智能问数采购的四件事</caption>
        <thead><tr><th scope="col">事项</th><th scope="col">要问供应商</th><th scope="col">合格的回答</th></tr></thead>
        <tbody>
          {FOUR.map((r) => (
            <tr key={r.k}><th scope="row">{r.k}</th><td data-label="要问供应商">{r.q}</td><td data-label="合格的回答">{r.ok}</td></tr>
          ))}
        </tbody>
      </table>

      <p>
        <b>数据从哪接。</b>在已整理好的数仓或预制指标上加一个对话框，预制指标之外往往答不了。更稳的做法是从业务系统和现场设备直接取数，绕过层层汇总。启盟科技的做法是接入后通常 72 小时内可调用。
      </p>
      <p>
        <b>口径谁来定。</b>口径要写在一处，集团口径、项目口径、财务口径分别命名，回答时标明按哪个算。这件事不必等数据治理全部做完，可以边用边治，做法见 <Link href="/insights/data-governance-before-ai">先治理再用与边用边治</Link>。
      </p>
      <p>
        <b>权限怎么设。</b>项目经理只问得到自己的项目，区域看区域，集团看全局。入口在钉钉、飞书或 FMClaw™ 首页的对话框，权限沿用原有组织设置，不因为换成对话就放宽。
      </p>

      <h2>三、一个可信的回答长什么样</h2>
      <p>每个回答都应有四个部分：结论、口径、来源与覆盖、下一步。</p>
      <Figure
        src="/solutions/ask-data-real.webp"
        alt="智能问数的对话界面，左侧是问答过程，右侧是指标卡片和柱状图（真实界面）"
        caption="真实界面，客户名已遮盖。回答里写明口径和数据来源。"
        width={1024}
        height={507}
      />
      <ul>
        <li><b>结论。</b>直接给出问到的那个数，以及和上期比是高是低。</li>
        <li><b>口径。</b>例如抬杆放行率 = 人工抬杆放行车次 ÷ 出场总车次。</li>
        <li><b>来源与覆盖。</b>取自哪几个系统、截至什么时间；4 套停车系统只覆盖了 1 套，就写明只覆盖 1 套。</li>
        <li><b>下一步。</b>放行率异常的岗亭，可以当场开单派人核查，跟到关闭。</li>
      </ul>
      <p className="pull">数据不全时标明覆盖范围，比给一个看起来完整的数更有用。</p>

      <h2>四、演示时用四道题验收</h2>
      <p>让供应商用自己的演示环境，当场答下面四道题。</p>
      <table className="isd-matrix">
        <caption>智能问数演示验收的四道题</caption>
        <thead><tr><th scope="col">题型</th><th scope="col">怎么问</th><th scope="col">合格表现</th></tr></thead>
        <tbody>
          {TEST.map((r) => (
            <tr key={r.k}><th scope="row">{r.k}</th><td data-label="怎么问">{r.q}</td><td data-label="合格表现">{r.ok}</td></tr>
          ))}
        </tbody>
      </table>

      <h2>五、一家百强物业集团的做法</h2>
      <p>
        这家集团起初要的是 500 多个项目每天自动送达的运营报告。数据底座搭好后，领导开始在对话框里直接问数，比如某个项目上月能耗怎么样、哪些项目工单异常。报告里的数和问出来的数来自同一套口径，所以对得上。这是该集团的情况，过程见 <Link href="/cases/property-group-auto-operation-report">案例</Link>。
      </p>
      <p>
        完整做法见 <Link href="/solutions/ask-data">物业智能问数</Link>。楼宇业主想问能耗、车场和外包服务，做法相同，见 <Link href="/solutions/smart-building">智能体楼宇</Link>。
      </p>

      <aside className="isd-source" aria-label="资料依据">
        <h3>资料依据</h3>
        <p>四件事与四部分回答为启盟科技智能问数的做法，与物业智能问数方案页口径一致。500 多个项目来自一家全国百强物业集团案例，为单个客户情况；72 小时可调用的前提是数据授权与接口条件具备。客户名称按要求不公开。</p>
      </aside>
    </ArticleShell>
  );
}
