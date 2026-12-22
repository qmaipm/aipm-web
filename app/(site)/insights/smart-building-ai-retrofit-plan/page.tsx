import Link from "next/link";
import ArticleShell, { Figure } from "../_ArticleShell";
import { articleMetadata } from "../articles";

// 「智慧楼宇改造方案 / 智慧楼宇改造项目」（2026-12-07，智慧楼宇专项 P1）。百度联想原词已核对。
// 读者：楼宇业主的信息化、设施运维、标准化（SOP）部门。案例数字来自 §4a 白名单；72 小时带前提。
// 渠道口径：不写价格对比，不写「唯一」；采购写「可直接或经伙伴」。
const SLUG = "smart-building-ai-retrofit-plan";

export const metadata = articleMetadata(SLUG, {
  title: "智慧楼宇改造方案怎么写？已建的楼交给智能体运营的五个步骤 · 行业研究 | 启盟科技",
  description:
    "已建智慧楼宇交给智能体运营，不需要换系统，也不用再立一个工程。改造方案按五步写：盘点已建系统和厂商、确认只读接入与数据授权、找出靠人巡检的盲点并加装传感器、把告警处置写成工作流、按部门定好谁用什么。本文给出每一步要准备的材料、三个部门各自要回答的问题，以及一座省级公共文化场馆 9 周上线的实际节奏。",
});

const STEPS = [
  { h: "盘点系统与厂商", d: "列出楼里已建的子系统、各自厂商、有没有接口、谁有权限开账号", out: "系统清单" },
  { h: "确认接入方式", d: "逐个确认只读接入的方式与数据授权；接口现成的先接，其余排期", out: "接入排期" },
  { h: "找出盲点、补传感器", d: "列出仍靠人工巡检的部位，如消防水压、电气火灾、机房温湿度、水浸", out: "补点清单" },
  { h: "告警写成工作流", d: "每类告警派给谁、多久到、什么条件算关单、超时升级给谁", out: "处置规则" },
  { h: "按部门定好分工", d: "IT 管平台与权限，运维管处置，标准化部门管规则与考核", out: "上线验收标准" },
];

const DEPTS = [
  { k: "信息化 / IT 部门", q: "数据放在哪、谁能看、智能体能做哪些操作、能否本地化部署" },
  { k: "设施运维部门", q: "哪些告警直接派单、哪些先由人确认、关单看回单还是看数据恢复" },
  { k: "标准化 / SOP 部门", q: "巡检标准和处置流程怎么写进工作流、考核取哪些记录" },
];

export default function Page() {
  return (
    <ArticleShell slug={SLUG}>
      <p className="lede">
        <b>已建智慧楼宇交给智能体运营，不需要换系统。方案按五步写：盘点已建系统、确认只读接入、补上靠人巡检的盲点、把告警处置写成工作流、按部门定好分工。真正决定进度的通常不是技术，是各厂商的接口授权。</b>
      </p>

      <h2>一、先想清楚：要解决什么</h2>
      <p>
        多数已建楼宇不缺系统，缺的是系统之间不通、盲点靠人跑、告警之后没人跟。所以目标不是再加一块屏，而是<b>每一条告警都有去向</b>：派给了谁、多久处理、数据有没有恢复。
      </p>
      <p>
        这个目标决定了方案的边界：原系统保持运行，只读接入，新增的是接入层、平台层和应用层。楼里有哪些系统，可以先对照 <Link href="/insights/smart-building-systems-list">智慧楼宇包括哪些系统</Link>。
      </p>

      <h2>二、方案的五个步骤</h2>
      <table className="isd-matrix">
        <caption>已建楼宇交给智能体运营：五步与产出</caption>
        <thead><tr><th scope="col">步骤</th><th scope="col">做什么</th><th scope="col">产出</th></tr></thead>
        <tbody>
          {STEPS.map((s, i) => (
            <tr key={s.h}><th scope="row">{i + 1} · {s.h}</th><td data-label="做什么">{s.d}</td><td data-label="产出">{s.out}</td></tr>
          ))}
        </tbody>
      </table>
      <p>
        第一步的系统清单是整个方案的起点，<b>一张表就够</b>：系统名称、厂商、是否有接口、权限在谁手里。有了它，接入范围、补点数量和周期才算得出来。
      </p>
      <Figure
        src="/scene/fc-cabinet.webp"
        alt="设备走廊里，一位工程人员打开配电柜，一手拿手电，一手拿手机查看"
        caption="配电柜温度这类部位，很多楼至今靠人定期去看。方案里要单独列出来，决定是否加装传感器。"
        width={1800}
        height={1208}
      />

      <h2>三、三个部门，各自要回答的问题</h2>
      <p>把楼交给智能体运营，不是一个部门的事。方案评审前，三个部门各自把下面的问题答清楚，上线时就不会互相等。</p>
      <table className="isd-matrix">
        <caption>方案评审：三个部门的问题清单</caption>
        <thead><tr><th scope="col">部门</th><th scope="col">要回答的问题</th></tr></thead>
        <tbody>
          {DEPTS.map((r) => (
            <tr key={r.k}><th scope="row">{r.k}</th><td data-label="问题">{r.q}</td></tr>
          ))}
        </tbody>
      </table>
      <p className="pull">关单看数据恢复，不看回单。这一条写进规则，告警才真正有下文。</p>

      <h2>四、要多久：一个真实项目的节奏</h2>
      <p>
        能用起来的部分按天算：数据授权、接口与安全条件具备后，原则上 72 小时内完成必要数据接入与可用性验证。整楼上线看系统数量和补点范围。
      </p>
      <p>
        一座省级公共文化场馆接入 12 个已建系统，来自 9 家以上厂商，并在靠人巡检的部位加装传感器，9 周完成上线。过程中最大的变量是接口：每家厂商的授权流程不同。做法是先接接口现成的系统，让全馆一屏先用起来，其余逐个排期，不让一家拖住整体。过程见 <Link href="/cases/provincial-cultural-venue-smart-building">案例</Link>。
      </p>

      <h2>五、新建楼宇：招标里怎么写</h2>
      <p>
        新建楼宇的招标文件开始写明智能体、大模型要求。这部分建议写清三件事：<b>能接哪些子系统、告警之后怎么处置、有没有已运行的案例</b>。只写「具备 AI 能力」，交付时很难验收。六项条款和两次验收的写法，见 <Link href="/insights/smart-building-tender-ai-clauses">智慧楼宇招标里的智能体条款怎么写</Link>。
      </p>
      <p>
        楼宇项目通常由集成商或弱电总包牵头实施，AI 部分可以由集成商联合启盟应标和交付，甲方也可以直接与启盟沟通技术要求。完整做法见 <Link href="/solutions/smart-building">智能体楼宇</Link>；集成商与设计院见 <Link href="/partners/smart-building">智能体楼宇伙伴</Link>。
      </p>

      <aside className="isd-source" aria-label="资料依据">
        <h3>资料依据</h3>
        <p>五个步骤、部门问题清单为启盟科技在项目中的经验总结。案例数据来自启盟科技省级公共文化场馆项目（已签约、已上线），客户名称按脱敏要求不公开。72 小时为原则性时效，前提是数据授权、接口与安全条件具备。</p>
      </aside>
    </ArticleShell>
  );
}
