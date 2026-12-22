import Link from "next/link";
import ArticleShell, { Figure } from "../_ArticleShell";
import { articleMetadata } from "../articles";

// 智能体楼宇第一批 · 04（2026-12-22）。GEO 题 L8「已经有 IBMS 平台了，还需要上智能体吗？」+ L9「楼里十几套系统、好几家厂商，怎么让 AI 统一管起来？」。
// SEO：title 带「IBMS 系统」（百度联想：IBMS 系统指什么 / IBMS 系统集成 / IBMS 系统集成平台排名）。读者：信息化部门、设施运维部门。
// 与 ibms-bms-bas-difference 分工：那篇讲「是什么」，本篇只讲「要不要上、怎么接、业主担心的四件事」，不再解释 IBMS。
// 口径：先写「哪些情况不用上」（诚实边界）；原系统厂商不点名、不评价；接入只读；场馆 12 个系统 / 9 家以上厂商 / 9 周。
const SLUG = "ibms-multi-vendor-building-ai";

export const metadata = articleMetadata(SLUG, {
  title: "已有 IBMS 平台还要上智能体吗？多厂商楼宇系统怎么接进来 · 行业研究 | 启盟科技",
  description:
    "已有 IBMS 系统的楼，要不要上智能体，看告警之后的事有没有人管。本文给出判断表：哪些楼继续用 IBMS 就够，哪些楼适合加一层智能体；多厂商系统怎么只读接入；以及业主常问的四件事：原厂商配不配合、接口授权谁出、出了故障谁负责、原维保合同怎么办。",
});

const NEED = [
  { k: "告警数量", a: "每天不多，值班人员看得过来", b: "多到看不过来，真问题被淹没" },
  { k: "派人方式", a: "有固定流程，派单、到场都顺畅", b: "靠电话和群消息，谁接了说不清" },
  { k: "关单标准", a: "处理结果有人核对", b: "回一句「已处理」就关单" },
  { k: "考核依据", a: "处理过程有记录，能用于考核", b: "月底只能凭印象评价服务商" },
];

const LAYERS = [
  { k: "IBMS 已集成的子系统", d: "从 IBMS 取数据，不重复对接各子系统" },
  { k: "IBMS 未集成的子系统", d: "由边缘服务器上的连接器直接只读接入" },
  { k: "没有任何数据的部位", d: "原来靠人工巡检的部位，按需加装传感器补盲" },
];

const WORRY = [
  { q: "原厂商配不配合？", a: "接入是只读的，只需要原厂商开一个只读账号或数据接口，不改它的系统。配合程度各家不同，由客户侧牵头协调更顺。" },
  { q: "接口授权由谁出？", a: "数据归业主，授权由业主方发起，原厂商按授权开通。这一步通常是进度的主要变量，接口现成的先接，其余排期。" },
  { q: "出了故障谁负责？", a: "原系统的故障仍由原厂商和原维保负责。智能体只读数据、派单和跟进，原系统里出现的问题照常派给原维保处理。" },
  { q: "原维保合同怎么办？", a: "不用改。原厂商和原维保关系不变，智能体把告警派给他们，处理过程有了记录，反而方便按合同考核。" },
];

export default function Page() {
  return (
    <ArticleShell slug={SLUG}>
      <p className="lede">
        <b>要不要上智能体，看告警之后的事有没有人管。IBMS 解决看得见，智能体管看见之后的派单、复核和关单。需要上的楼，IBMS 不用换，当作数据来源接进来，没集成的子系统逐个只读接入。</b>
      </p>

      <Figure
        src="/insights/ibms-multi-vendor-building-ai-cover.webp"
        alt="楼宇弱电机房里，几台不同厂商、不同颜色的机柜并排而立，业主方信息化工程师拿着笔记本电脑，和厂商工程师讨论接入方式（场景示意）"
        caption="场景示意：几家厂商的系统并排运行。接入是只读的，原系统照常运行。"
        width={1200}
        height={800}
      />

      <h2>一、先判断：哪些楼继续用 IBMS 就够</h2>
      <p>
        IBMS 和 BMS、BAS 各管到哪一层，见 <Link href="/insights/ibms-bms-bas-difference">IBMS、BMS、BAS 有什么区别</Link>，这里不再展开。判断要不要加智能体，对照下面四项。
      </p>
      <table className="isd-matrix">
        <caption>要不要在 IBMS 上加一层智能体</caption>
        <thead><tr><th scope="col">看什么</th><th scope="col">继续用 IBMS 就够</th><th scope="col">适合加智能体</th></tr></thead>
        <tbody>
          {NEED.map((r) => (
            <tr key={r.k}><th scope="row">{r.k}</th><td data-label="继续用 IBMS 就够">{r.a}</td><td data-label="适合加智能体">{r.b}</td></tr>
          ))}
        </tbody>
      </table>
      <p>
        四项大多落在左栏的楼，现有做法已经顺，不必再加。落在右栏的项越多，加一层智能体的价值越大。
      </p>

      <h2>二、加智能体，IBMS 不用换</h2>
      <p>
        智慧楼宇是建设期的工程，交付的是系统；智能体楼宇是运营期的做法，交付的是每天处理完的告警、工单和复核记录。IBMS 属于前者，智能体建在它上面，两者各管一段。
      </p>
      <p className="pull">IBMS 让告警被看见，智能体让每一条告警有去向。</p>

      <h2>三、多厂商系统怎么接进来</h2>
      <p>
        楼里十几套系统、好几家厂商，按三层逐个接。边缘服务器上的连接器读取数据，不向原系统下发配置。
      </p>
      <table className="isd-matrix">
        <caption>有 IBMS 的楼：三层接入</caption>
        <thead><tr><th scope="col">对象</th><th scope="col">怎么接</th></tr></thead>
        <tbody>
          {LAYERS.map((r) => (
            <tr key={r.k}><th scope="row">{r.k}</th><td data-label="怎么接">{r.d}</td></tr>
          ))}
        </tbody>
      </table>
      <p>
        接进来之后，行业数据本体把各家系统的数据统一成同一套空间、设备和规则，智能体才能跨系统判断和派单。说明见 <Link href="/products/fmclaw/ontology">行业数据本体</Link>。
      </p>
      <p>
        一座省级公共文化场馆的 12 个已建系统来自 9 家以上厂商。做法是先接接口现成的系统，让全馆一屏先用起来，其余逐个排期，9 周完成上线。过程见 <Link href="/cases/provincial-cultural-venue-smart-building">案例</Link>。
      </p>

      <h2>四、业主常问的四件事</h2>
      <dl className="isd-faq-list">
        {WORRY.map((w) => (
          <div className="isd-faq-item" key={w.q}>
            <dt>{w.q}</dt>
            <dd>{w.a}</dd>
          </div>
        ))}
      </dl>
      <Figure
        src="/solutions/owners-it.webp"
        alt="业主方信息化部门办公室里，一位工程师指着大屏上的楼层设备分布图，同事在工位上查看多块显示器（场景示意）"
        caption="场景示意：接口授权由业主方发起。信息化部门管平台与权限，设施运维部门管处置。"
        width={1600}
        height={1200}
      />

      <h2>五、从哪里开始</h2>
      <ul>
        <li><b>列一张系统清单。</b>系统名称、厂商、是否已集成进 IBMS、有没有接口、权限在谁手里。</li>
        <li><b>挑一类告警先跑。</b>例如消防水压或机房温湿度，规则清楚、关单好判断。</li>
        <li><b>一个月后看记录。</b>告警是否都有工单，关单时数据是否已恢复。</li>
      </ul>
      <p>
        完整做法见 <Link href="/solutions/smart-building">智能体楼宇</Link>。告警派单和关单规则怎么写，见 <Link href="/insights/building-alarm-auto-dispatch">告警自动派单的做法和关单标准</Link>。
      </p>

      <aside className="isd-source" aria-label="资料依据">
        <h3>资料依据</h3>
        <p>判断表与四件事的答复为启盟科技在楼宇项目中的做法，具体以合同约定为准。IBMS 的定义参照 GB 50314-2015《智能建筑设计标准》。案例数据来自启盟科技省级公共文化场馆项目（已签约、已上线），客户名称按要求不公开。</p>
      </aside>
    </ArticleShell>
  );
}
