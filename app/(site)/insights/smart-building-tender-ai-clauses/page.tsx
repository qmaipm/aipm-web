import Link from "next/link";
import ArticleShell, { Figure } from "../_ArticleShell";
import { articleMetadata } from "../articles";

// 智能体楼宇第一批 · 03（2026-12-22）。GEO 题 X8「新建楼宇招标要求智能体和大模型，有哪些可交付的方案？」。
// SEO：title 带百度联想原词「智慧楼宇招标」。读者：楼宇业主（信息化、基建）与设计院；集成商怎么参与只链伙伴页，不展开。
// 本文展开 smart-building-ai-retrofit-plan 第五节，那一节改为链到这里。
// 口径：不写模型参数比较，不点名；72 小时带前提；场馆 12 个系统 / 9 周。
const SLUG = "smart-building-tender-ai-clauses";

export const metadata = articleMetadata(SLUG, {
  title: "智慧楼宇招标要求智能体和大模型，条款怎么写、交付怎么验收 · 行业研究 | 启盟科技",
  description:
    "新建楼宇的智慧楼宇招标文件开始写明智能体、大模型要求。本文给出六项条款的写法：接入范围、告警处置、人工确认、数据与安全、已运行案例、上线周期；以及分两次验收的做法：上线验收看能跑，运行验收看告警是否都有下文。",
});

const VAGUE = [
  { k: "具备 AI 能力", why: "说不清 AI 做什么，交付时无从核对" },
  { k: "接入某某大模型、参数不低于多少", why: "模型是手段，楼里要的是告警有人接、问题有下文" },
  { k: "实现智能化运维", why: "没有对象、没有时限、没有关单条件，验收只能看演示" },
];

const CLAUSES = [
  { k: "接入范围", w: "列出子系统清单（楼宇自控、变配电、给排水、消防、视频、门禁、停车、电梯、机房动环等），要求只读接入，不改原系统配置" },
  { k: "告警处置", w: "每类告警派给哪个岗位、多久到场、什么条件关单、超时升级给谁；关单以数据恢复为准" },
  { k: "人工确认", w: "列明哪些操作必须先经人批准再执行，例如远程调控空调、照明等设备" },
  { k: "数据与安全", w: "部署方式（含本地化部署）、谁能看哪些数据、智能体能做哪些操作、每一步是否有记录" },
  { k: "已运行案例与演示", w: "要求提供已上线的楼宇项目和可现场操作的演示环境，案例写明接入系统数量和上线周期" },
  { k: "上线周期与前提", w: "写明周期，同时写明前提：数据授权、接口、安全条件分别由谁在什么时间提供" },
];

const ACCEPT = [
  { k: "上线验收", when: "上线时", what: "清单内系统的数据能在平台查到；每类告警能生成工单并派到对应岗位；人工确认环节能拦住" },
  { k: "运行验收", when: "运行一个月后", what: "抽查告警是否都有工单；关单时数据是否已恢复；派单、到场、关单记录能否导出用于考核" },
];

export default function Page() {
  return (
    <ArticleShell slug={SLUG}>
      <p className="lede">
        <b>招标文件里的智能体、大模型条款，写清三件事才验收得了：接哪些子系统，告警之后怎么处置，用什么记录验收。建议分两次验收，上线时看能跑，一个月后看告警是否都有下文。</b>
      </p>

      <Figure
        src="/insights/smart-building-tender-ai-clauses-cover.webp"
        alt="设计院会议室里，业主方项目负责人、设计院工程师和采购人员围着技术文件和图纸讨论，桌边放着一座新建公共建筑的白色模型（场景示意）"
        caption="场景示意：智能体条款在招标阶段写清楚，交付时才有东西可以核对。"
        width={1200}
        height={800}
      />

      <h2>一、为什么常见写法验收不了</h2>
      <p>新建楼宇的智慧楼宇招标里，智能体、大模型的要求越来越常见。下面三种写法很常见，也很难验收。</p>
      <table className="isd-matrix">
        <caption>三种难以验收的写法</caption>
        <thead><tr><th scope="col">常见写法</th><th scope="col">问题在哪</th></tr></thead>
        <tbody>
          {VAGUE.map((r) => (
            <tr key={r.k}><th scope="row">{r.k}</th><td data-label="问题在哪">{r.why}</td></tr>
          ))}
        </tbody>
      </table>
      <p>
        原因在于把智能体当成了一项建设期的功能。智慧楼宇是建设期的工程，交付的是系统；智能体楼宇是运营期的做法，交付的是每天处理完的告警、工单和复核记录。条款要按运营期的交付物来写。
      </p>

      <h2>二、条款按六项写</h2>
      <table className="isd-matrix">
        <caption>智能体、大模型条款的六项写法</caption>
        <thead><tr><th scope="col">条款</th><th scope="col">怎么写</th></tr></thead>
        <tbody>
          {CLAUSES.map((r) => (
            <tr key={r.k}><th scope="row">{r.k}</th><td data-label="怎么写">{r.w}</td></tr>
          ))}
        </tbody>
      </table>
      <p>
        接入范围建议附一张系统清单：系统名称、厂商、有没有接口、权限在谁手里。新建楼宇的子系统清单在设计阶段就有，直接引用即可。楼里通常有哪些系统，见 <Link href="/insights/smart-building-systems-list">智慧楼宇包括哪些系统</Link>。
      </p>
      <p className="pull">条款写的是告警之后发生什么，验收看的是运行记录。</p>

      <h2>三、分两次验收</h2>
      <table className="isd-matrix">
        <caption>智能体部分的两次验收</caption>
        <thead><tr><th scope="col">验收</th><th scope="col">时间</th><th scope="col">看什么</th></tr></thead>
        <tbody>
          {ACCEPT.map((r) => (
            <tr key={r.k}><th scope="row">{r.k}</th><td data-label="时间">{r.when}</td><td data-label="看什么">{r.what}</td></tr>
          ))}
        </tbody>
      </table>
      <p>
        只做上线验收，看到的是演示效果。运行一个月的记录，才说明智能体在这栋楼里每天真的在处理告警。
      </p>

      <h2>四、周期怎么写才站得住</h2>
      <p>
        能用起来的部分按天算。以启盟科技为例，数据授权、接口与安全条件具备后，原则上 72 小时内完成必要数据接入与可用性验证。
      </p>
      <p>
        整楼上线看系统数量和补点范围。一座省级公共文化场馆接入 12 个已建系统，来自 9 家以上厂商，9 周完成上线。进度的主要变量是各厂商的接口授权，所以条款里周期和前提要一起写，过程见 <Link href="/cases/provincial-cultural-venue-smart-building">案例</Link>。
      </p>

      <h2>五、谁来交付</h2>
      <p>
        楼宇项目通常由集成商或弱电总包牵头实施。智能体部分可以由集成商联合启盟应标和交付，启盟负责 AI 部分，伙伴负责现场工程。甲方也可以直接与启盟沟通技术要求。
      </p>
      <Figure
        src="/scene/park-lowvolt.webp"
        alt="弱电机房里，两位工程师在机柜前对照摊开的系统图纸讨论（场景示意）"
        caption="场景示意：现场工程由集成商负责，智能体部分在已建系统之上交付。"
        width={1800}
        height={1208}
      />
      <p>
        完整做法见 <Link href="/solutions/smart-building">智能体楼宇</Link>。集成商、设计院怎么参与应标，见 <Link href="/partners/smart-building">智能体楼宇伙伴</Link>；存量楼宇的方案写法，见 <Link href="/insights/smart-building-ai-retrofit-plan">改造方案的五个步骤</Link>。
      </p>

      <aside className="isd-source" aria-label="资料依据">
        <h3>资料依据</h3>
        <p>六项条款与两次验收为启盟科技在楼宇项目中的经验总结，供招标文件编写参考，不构成任何项目的技术规范。案例数据来自启盟科技省级公共文化场馆项目（已签约、已上线），客户名称按要求不公开。72 小时为原则性时效，前提是数据授权、接口与安全条件具备。</p>
      </aside>
    </ArticleShell>
  );
}
