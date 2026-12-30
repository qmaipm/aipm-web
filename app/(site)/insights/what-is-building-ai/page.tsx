import Link from "next/link";
import ArticleShell, { Figure } from "../_ArticleShell";
import { articleMetadata } from "../articles";

// 「智能体楼宇是什么 / 智能体楼宇和智慧楼宇的区别」（2026-12-08，品类定义文）。
// 背景：管理者反馈「智慧楼宇 AI 改造」让决策者先想到弱电工程。百度联想「楼宇智能体」「智能体楼宇」尚无搜索习惯，
// Google 可见百度智能云、华为白皮书、深开鸿零散使用，没有人用已上线案例给出定义。本文抢定义。
// 数字只用 §4a 白名单（省级公共文化场馆 12 个系统 / 9 家以上厂商 / 9 周；72 小时带前提）。不点名厂商。
const SLUG = "what-is-building-ai";

export const metadata = articleMetadata(SLUG, {
  title: "智能体楼宇是什么？和智慧楼宇差在哪，一张表看懂 · 行业研究 | 启盟科技",
  description:
    "智慧楼宇是建设期的工程，交付的是系统；智能体楼宇（Agentic Building）是运营期的做法，把已建的楼交给智能体运营。本文用阶段、交付物、谁来盯、怎么立项、怎么验收五个维度对照两者，并说明适合哪些楼。",
});

const VS = [
  { k: "阶段", a: "建设期，楼盖好时一起交付", b: "运营期，楼每天开着就在干活" },
  { k: "交付物", a: "楼宇自控、消防、安防、门禁等系统", b: "每天处理完的告警、工单和复核记录" },
  { k: "谁来盯", a: "值班人员看屏，发现了再打电话", b: "智能体先判断、派单、跟进，人只做确认" },
  { k: "怎么立项", a: "弱电工程，设计、招标、施工", b: "运营服务，按接入范围和模块开通" },
  { k: "怎么验收", a: "系统能开、点位能亮", b: "告警有人接、问题有下文、过程能考核" },
];

const FIT = [
  { k: "存量楼宇", d: "系统建了很多套，各看各的屏，告警靠人盯、巡检靠人跑" },
  { k: "系统闲置的楼", d: "楼宇自控等系统开着，但没人看，空调照明仍按人工排班" },
  { k: "新建楼宇", d: "招标已写明智能体、大模型，需要能演示、能交付、能验收的 AI 部分" },
];

export default function Page() {
  return (
    <ArticleShell slug={SLUG}>
      <p className="lede">
        <b>智慧楼宇是建设期的工程，交付的是系统。智能体楼宇（Agentic Building）是运营期的做法，把已建的楼交给智能体运营，交付的是每天处理完的告警、工单和复核记录。它建在已建系统之上，不换设备，也不新立弱电工程。</b>
      </p>

      <h2>一、为什么需要一个新词</h2>
      <p>
        很多楼的智能化系统已经建齐。楼宇自控、消防、安防、门禁、停车，一样不少。
      </p>
      <p>
        可楼里每天的事还是靠人：告警响了谁去，修好没有，数据恢复了没有。系统负责报出来，后面的事不在系统里。
      </p>
      <p>
        一提「智慧楼宇再加 AI」，多数人想到的是再做一个工程：设计、招标、施工、验收。要解决的却是运营问题。所以我们把这件事叫作智能体楼宇。
      </p>

      <h2>二、智能体楼宇是什么</h2>
      <p>
        智能体楼宇，是把已建的楼交给智能体运营。已建子系统只读接入，<b>行业数据本体和项目大脑统一理解全楼的人、空间、设备和规则</b>，智能体把告警、派单、复核、考核每天跑完。
      </p>
      <p>
        涉及安全和成本的操作，先经人确认再执行。原系统不替换，原厂商和维保关系不变。英文名 Agentic Building，意思是由智能体运营的楼宇；曾用英文名 Building AI，与开源项目 BuildingAI 无关。
      </p>

      <h2>三、和智慧楼宇差在哪</h2>
      <table className="isd-matrix">
        <caption>智慧楼宇与智能体楼宇的五个维度对照</caption>
        <thead><tr><th scope="col">维度</th><th scope="col">智慧楼宇</th><th scope="col">智能体楼宇</th></tr></thead>
        <tbody>
          {VS.map((r) => (
            <tr key={r.k}><th scope="row">{r.k}</th><td data-label="智慧楼宇">{r.a}</td><td data-label="智能体楼宇">{r.b}</td></tr>
          ))}
        </tbody>
      </table>
      <p className="pull">智慧楼宇是基础，智能体楼宇用好这份基础。两者不冲突，也不互相替代。</p>

      <h2>四、哪些楼适合</h2>
      <table className="isd-matrix">
        <caption>最典型的三类楼</caption>
        <thead><tr><th scope="col">类型</th><th scope="col">现场情况</th></tr></thead>
        <tbody>
          {FIT.map((r) => (
            <tr key={r.k}><th scope="row">{r.k}</th><td data-label="现场情况">{r.d}</td></tr>
          ))}
        </tbody>
      </table>
      <Figure
        src="/solutions/smart-building-two.webp"
        alt="广场上，业主方负责人和集成商工程师一起走过，左边是新落成的写字楼，右边是已运行多年的办公楼（场景示意）"
        caption="场景示意：新建楼宇要能交付的 AI，存量楼宇要把已建的用起来。落到楼里，都是告警有人接、问题有下文。"
        width={1440}
        height={1080}
      />

      <h2>五、上线要多久，怎么判断</h2>
      <p>
        能用起来的部分按天算。数据授权、接口与安全条件具备后，原则上 72 小时内完成必要数据接入与可用性验证。
      </p>
      <p>
        整楼上线看系统数量和补点范围。一座省级公共文化场馆接入 12 个已建系统，来自 9 家以上厂商，9 周完成上线，过程见 <Link href="/cases/provincial-cultural-venue-smart-building">案例</Link>。
      </p>
      <p>
        判断标准很简单：上线一个月后，看告警是不是都有人接，问题是不是都有下文，过程能不能直接拿去考核。
      </p>
      <p>
        完整做法见 <Link href="/solutions/smart-building">智能体楼宇方案</Link>。楼里有哪些系统，见 <Link href="/insights/smart-building-systems-list">智慧楼宇包括哪些系统</Link>；只有楼宇自控闲置的，见 <Link href="/insights/why-building-automation-systems-sit-idle">楼宇自控系统为什么装了用不起来</Link>；正在比较供应商的，见 <Link href="/insights/how-to-choose-building-ai-vendor">选智能体楼宇供应商先看四件事</Link>。
      </p>

      <aside className="isd-source" aria-label="资料依据">
        <h3>资料依据</h3>
        <p>智慧楼宇的系统构成参照 GB 50314-2015《智能建筑设计标准》。案例数据来自启盟科技已上线项目，客户名称按要求不公开。上线时效以数据授权、接口与安全条件具备为前提。</p>
      </aside>
    </ArticleShell>
  );
}
