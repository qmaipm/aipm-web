import Link from "next/link";
import ArticleShell, { Figure } from "../_ArticleShell";
import { articleMetadata } from "../articles";

// 智能体楼宇第二批 · 04（2026-12-30）。GEO 题 L10「楼宇运维能用大模型吗？」，收窄为：能做什么、不能做什么、设备控制先经人批准、本地化部署。
// 不重复第一批第 4 篇（IBMS 多厂商）已答的「会不会改动原系统」，只在资料依据里一句带过。
// 读者：业主方信息化 / IT 部门、设施运维负责人。不写「国内首个」，不写节能百分比。
const SLUG = "llm-for-building-operations";

export const metadata = articleMetadata(SLUG, {
  title: "楼宇运维能用大模型吗？能做什么、不能做什么，设备控制和本地化部署怎么定 · 行业研究 | 启盟科技",
  description:
    "楼宇运维能用大模型，但要分清用在哪。判断告警、派单、写报表可以交给它；设备控制要先经人批准；数据敏感的楼可以本地化部署。本文列出三档分工、四件不该交给大模型的事，以及信息化部门要定的部署与权限问题。",
});

const CAN = [
  { k: "看懂告警", d: "把不同厂商的告警读成同一种描述，判断真假和轻重" },
  { k: "派单", d: "按告警类型、位置和当班表，派到具体岗位，超时升级" },
  { k: "复核", d: "关单时比对数据是否恢复，巡检时比对记录和读数" },
  { k: "问答和报表", d: "回答运营数据的问题，生成周报、月报，标明数据覆盖范围" },
];

const CANNOT = [
  { k: "不经批准控制设备", d: "远程调空调、关照明、启停水泵，涉及安全和成本，先经人批准" },
  { k: "替代消防联动", d: "消防报警和联动按原有消防系统和规范执行，大模型只做告警后的派单和记录" },
  { k: "没有数据时给结论", d: "某个系统没接入，回答里写明未覆盖，不编一个数" },
  { k: "决定考核结果", d: "它汇总响应和关单记录，考核结果由人来定" },
];

const TIERS = [
  { k: "直接执行", d: "生成工单、派单、提醒、汇总报表", w: "数据可靠、判断明确，出错代价小" },
  { k: "先经人确认", d: "拿不准真假的告警、读数突变的点位", w: "可能是设备故障，也可能是传感器问题" },
  { k: "先经人批准再执行", d: "远程调整设备运行参数", w: "涉及安全、舒适度和能耗成本" },
];

export default function Page() {
  return (
    <ArticleShell slug={SLUG}>
      <p className="lede">
        <b>楼宇运维能用大模型，关键是分清用在哪。看懂告警、派单、复核、写报表，可以交给它；设备控制要先经人批准；数据敏感的楼可以本地化部署。</b>
      </p>

      <Figure
        src="/insights/llm-for-building-operations-cover.webp"
        alt="楼宇设备机房里，穿浅蓝衬衫的 IT 工程师把一台小型服务器推进机柜，旁边穿深蓝工装的设施工程师拿着笔记本电脑在看（场景示意）"
        caption="场景示意：本地化部署时，服务器放在楼内机房，挨着原有的楼宇自控柜。"
        width={1200}
        height={800}
      />

      <h2>一、大模型在楼宇运维里能做的事</h2>
      <p>
        楼宇运维每天的大量工作，是读告警、找人、催进度、核结果、写报表。这些事规则清楚、数量大，适合交给大模型驱动的智能体。
      </p>
      <table className="isd-matrix">
        <caption>可以交给大模型的四类事</caption>
        <thead><tr><th scope="col">事项</th><th scope="col">怎么做</th></tr></thead>
        <tbody>
          {CAN.map((r) => (
            <tr key={r.k}><th scope="row">{r.k}</th><td data-label="怎么做">{r.d}</td></tr>
          ))}
        </tbody>
      </table>
      <p>
        单靠通用大模型做不了这些。它要先知道楼里有哪些设备、在哪个空间、归哪个岗位。启盟科技用行业数据本体把各家厂商的点位统一成同一套定义，大模型在这套定义上判断和派单，做法见 <Link href="/products/fmclaw/ontology">行业数据本体</Link>。
      </p>

      <h2>二、不该交给大模型的事</h2>
      <table className="isd-matrix">
        <caption>不该交给大模型的四件事</caption>
        <thead><tr><th scope="col">事项</th><th scope="col">原因与做法</th></tr></thead>
        <tbody>
          {CANNOT.map((r) => (
            <tr key={r.k}><th scope="row">{r.k}</th><td data-label="原因与做法">{r.d}</td></tr>
          ))}
        </tbody>
      </table>
      <p className="pull">大模型负责判断和安排，动设备的决定留给人。</p>

      <h2>三、按三档分工</h2>
      <p>每一类动作归哪一档，由业主方的设施运维部门确认，写进工作流。</p>
      <table className="isd-matrix">
        <caption>大模型动作的三档</caption>
        <thead><tr><th scope="col">档位</th><th scope="col">适用动作</th><th scope="col">为什么</th></tr></thead>
        <tbody>
          {TIERS.map((r) => (
            <tr key={r.k}><th scope="row">{r.k}</th><td data-label="适用动作">{r.d}</td><td data-label="为什么">{r.w}</td></tr>
          ))}
        </tbody>
      </table>
      <p>
        批准由谁做、什么时候执行，都有记录。告警派单的具体规则见 <Link href="/insights/building-alarm-auto-dispatch">楼宇告警自动派单</Link>。
      </p>

      <h2>四、信息化部门要定的三件事</h2>
      <Figure
        src="/scene/park-lowvolt.webp"
        alt="弱电机房里，两位工程师在机柜间对着图纸讨论（场景示意）"
        caption="场景示意：部署方式和权限，在上线前和信息化部门一起定。"
        width={1800}
        height={1208}
      />
      <ul>
        <li><b>部署方式。</b>平台支持云端或本地化部署。政府、医院、文博场馆等数据敏感的楼，可以把平台和模型部署在楼内或自有机房。</li>
        <li><b>数据权限。</b>接入采用只读方式；谁能看哪些楼、哪些系统，按组织和岗位设置。</li>
        <li><b>操作记录。</b>大模型做出的每次判断、派单和每次人工批准，都能查到时间和依据，便于审计。</li>
      </ul>
      <p>
        三件事定好，后面新增场景沿用同一套平台和权限。原系统接入时的边界，见 <Link href="/insights/ibms-multi-vendor-building-ai">IBMS 之上怎么加智能体</Link>。
      </p>

      <h2>五、一个已上线项目</h2>
      <p>
        一座省级公共文化场馆，12 个已建系统来自 9 家以上厂商，接进一个平台后由智能体判断告警、派单和关单复核。项目 9 周完成上线，数字只代表这一个项目，过程见 <Link href="/cases/provincial-cultural-venue-smart-building">案例</Link>。完整做法见 <Link href="/solutions/smart-building">智能体楼宇</Link>。
      </p>

      <aside className="isd-source" aria-label="资料依据">
        <h3>资料依据</h3>
        <p>三档分工、只读接入与本地化部署为启盟科技智能体楼宇的做法，与智能体楼宇方案页和行业数据本体页口径一致。场馆数据来自启盟科技省级公共文化场馆项目（已签约、已上线），为单个项目结果。客户名称按要求不公开。</p>
      </aside>
    </ArticleShell>
  );
}
