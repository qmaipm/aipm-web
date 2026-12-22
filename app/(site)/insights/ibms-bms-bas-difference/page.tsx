import Link from "next/link";
import ArticleShell, { Figure } from "../_ArticleShell";
import { articleMetadata } from "../articles";

// 「IBMS 和 BMS / IBMS 系统和 BAS 系统区别 / IBMS 系统是什么」（2026-12-07，智慧楼宇专项 P1）。百度联想原词已核对。
// 外部依据：GB 50314-2015 术语 2.0.4、2.0.6，第 4.3.1、4.5.2 条（原文已核对）。
// 不点名任何厂商；不评价 IBMS 产品，只说清它负责到哪一步。
const SLUG = "ibms-bms-bas-difference";

export const metadata = articleMetadata(SLUG, {
  title: "IBMS、BMS、BAS 有什么区别？三个词各管到哪一层 · 行业研究 | 启盟科技",
  description:
    "BAS 是楼宇自控，管空调、给排水、照明这些机电设备的监控；BMS 在国标里叫建筑设备管理系统，包括设备监控和能效监管；IBMS 是智能化集成系统，把各子系统的信息汇到一个平台。三者是从设备到全楼的三层。IBMS 解决的是看得见，看见之后派给谁、修好没有，需要再往上一层。",
});

const ROWS = [
  { k: "BAS", name: "楼宇自控系统", scope: "空调、新风、冷热源、给排水、照明、电梯等机电设备", job: "采集运行状态，按策略自动启停和调节" },
  { k: "BMS", name: "建筑设备管理系统", scope: "国标：宜包括建筑设备监控、建筑能效监管等", job: "设备运行信息互相关联共享，能耗监测" },
  { k: "IBMS", name: "智能化集成系统", scope: "楼里各类智能化子系统，含消防、安防、门禁、停车", job: "统一平台上信息汇聚、资源共享、协同运行" },
];

const ASK = [
  "告警出来之后，能不能自动派给具体的人",
  "派出去的单，数据恢复了才算关，还是回了单就算关",
  "原来靠人工巡检、没有接入任何系统的部位，怎么补",
  "处理过程能不能直接用于班组考核",
];

export default function Page() {
  return (
    <ArticleShell slug={SLUG}>
      <p className="lede">
        <b>BAS 是楼宇自控，管机电设备。BMS 是建筑设备管理系统，在 BAS 之上加了能效监管。IBMS 是智能化集成系统，把消防、安防、门禁、停车等子系统汇到一个平台。三者从设备到全楼，一层比一层范围大。但它们都停在「看得见」，看见之后谁去处理，是另一层的事。</b>
      </p>

      <h2>一、三个词，一张表</h2>
      <table className="isd-matrix">
        <caption>BAS、BMS、IBMS 的范围与职责</caption>
        <thead><tr><th scope="col">简称</th><th scope="col">管什么</th><th scope="col">做什么</th></tr></thead>
        <tbody>
          {ROWS.map((r) => (
            <tr key={r.k}><th scope="row">{r.k}<small>{r.name}</small></th><td data-label="管什么">{r.scope}</td><td data-label="做什么">{r.job}</td></tr>
          ))}
        </tbody>
      </table>
      <p>
        国标的说法可以作为准绳。GB 50314-2015 把<b>建筑设备管理系统</b>定义为「对建筑设备监控系统和公共安全系统等实施综合管理的系统」。它宜包括建筑设备监控系统、建筑能效监管系统等。<b>智能化集成系统</b>则是「基于统一的信息平台」，具有「信息汇聚、资源共享、协同运行、优化管理等综合应用功能的系统」。
      </p>

      <h2>二、为什么容易混</h2>
      <p>
        一是叫法不统一。不少项目把楼宇自控直接叫 BMS，也有把集成平台叫 BMS 的，招标文件里同一个词可能指不同范围。<b>看范围，不看简称</b>：问清它接了哪些子系统，就知道它是哪一层。
      </p>
      <p>
        二是 BMS 在别的行业另有所指。新能源领域的 BMS 是电池管理系统，搜索时两个意思会混在一起。楼宇语境下，BMS 指建筑设备管理系统。
      </p>
      <Figure
        src="/scene/sc-cctv.webp"
        alt="安防监控室里，值班人员坐在一排监控屏幕前，另一位同事站在旁边"
        caption="很多楼的监控室是这样：每个子系统一块屏，人在屏之间切换。IBMS 把这些屏汇成一个平台。"
        width={1800}
        height={1208}
      />

      <h2>三、有了 IBMS，还缺什么</h2>
      <p>
        IBMS 解决的是看得见：全楼的状态在一个平台上。但楼里每天的工作不是看，是处理。告警响了，派给谁、多久到、修好没有、数据恢复了没有，这一段多数楼仍然靠电话和记忆。
      </p>
      <p className="pull">IBMS 让问题被看见；问题被处理完，需要再往上一层。</p>
      <p>
        评估现有平台时，可以问下面四个问题。答案是「靠人」的越多，说明看见之后那一段越空。
      </p>
      <ul>{ASK.map((s) => <li key={s}>{s}</li>)}</ul>

      <h2>四、往上加一层，不用替换 IBMS</h2>
      <p>
        已有 IBMS 的楼，可以把它当作一个数据来源接进来；没有 IBMS 的楼，各子系统可以直接逐个只读接入。在这之上，数据本体把楼里的空间、设备和规则统一起来，智能体按工作流派单、复核、关单。原有的 BAS、BMS、IBMS 都保持运行。
      </p>
      <p>
        一座省级公共文化场馆的 12 个已建系统来自 9 家以上厂商，就是按这个办法接进一个平台的，见 <Link href="/cases/provincial-cultural-venue-smart-building">案例</Link>。完整做法见 <Link href="/solutions/smart-building">智能体楼宇</Link>；楼里有哪些系统，见 <Link href="/insights/smart-building-systems-list">智慧楼宇包括哪些系统</Link>；已有 IBMS 要不要再上智能体，见 <Link href="/insights/ibms-multi-vendor-building-ai">判断表与多厂商接入</Link>。
      </p>

      <aside className="isd-source" aria-label="资料依据">
        <h3>资料依据</h3>
        <p>GB 50314-2015《智能建筑设计标准》，住房和城乡建设部公告第 778 号，2015 年 11 月 1 日实施。引用条文：第 2.0.4、2.0.6 条术语，第 4.3.1、4.5.2 条。BAS、IBMS 为行业通用简称，各项目范围以设计文件为准。评估四问为启盟科技在项目中的经验总结。</p>
      </aside>
    </ArticleShell>
  );
}
