import Link from "next/link";
import ArticleShell, { Figure } from "../_ArticleShell";
import { articleMetadata } from "../articles";

// 智能体楼宇第一批 · 02（2026-12-22）。GEO 题 L7「楼宇告警太多，人看不过来，有没有 AI 能自动派单的？」。
// SEO：title 后半带「智慧楼宇运维方案」相关意图（百度联想：智慧楼宇运维方案 / 运维工作内容）。读者：设施运维部门、值班主管。
// 口径：不写「实时」「0 漏」，不写节能百分比；派单三档照 connectors/building 与 video FAQ 原口径。
// 数字：场馆 12 个系统 / 9 周；园区冒烟 3 分钟（各自标明项目）。
const SLUG = "building-alarm-auto-dispatch";

export const metadata = articleMetadata(SLUG, {
  title: "楼宇告警太多人看不过来？告警自动派单的做法和关单标准 · 行业研究 | 启盟科技",
  description:
    "楼宇告警看不过来，办法是让智能体先判断、再派单。本文讲清智慧楼宇运维方案里要先写的一段：告警分三档，派单规则写四个要素，关单看数据恢复。另附一座省级公共文化场馆和一个园区的做法。",
});

const WHY = [
  { k: "来源分散", d: "楼宇自控、消防、视频、动环各报各的，值班人员在几块屏之间来回切" },
  { k: "真假混在一起", d: "误报、重复告警和真问题挤在同一个列表里，真问题被淹没" },
  { k: "派人靠电话", d: "告警响了，打给谁、谁接了、修没修好，只能靠电话和记忆" },
  { k: "回单就算完", d: "维修人员回一句「已处理」就关单，数据有没有恢复没人再看" },
];

const TIERS = [
  { k: "直接派单", d: "数据可靠、判断明确的告警", e: "例：机房温度持续超过设定上限，派给当班工程人员" },
  { k: "先经人确认", d: "拿不准的告警，先提示给值班人员", e: "例：某个点位读数突变，可能是传感器故障" },
  { k: "先经人批准再执行", d: "涉及安全和成本的设备操作", e: "例：远程调整空调温度、关停某路照明" },
];

const RULE = [
  { k: "派给谁", d: "按告警类型和位置派到具体岗位，不派到一个群" },
  { k: "多久到", d: "每类告警写明响应时限，超时自动升级给上一级" },
  { k: "怎么关单", d: "看数据恢复：压力、温度回到正常范围才关单" },
  { k: "怎么复盘", d: "派单、到场、处理、关单每一步有记录，按月汇总用于考核" },
];

export default function Page() {
  return (
    <ArticleShell slug={SLUG}>
      <p className="lede">
        <b>告警看不过来，办法是让智能体先判断、再派单，人只处理派到手上的事。数据可靠的告警直接派到岗位，拿不准的先给值班人员确认。关单看数据恢复，不看回单。</b>
      </p>

      <Figure
        src="/insights/building-alarm-auto-dispatch-cover.webp"
        alt="夜间，一位穿深色工装的维修人员走进消防水泵房，一手看手机上的工单，一手伸向压力表旁的阀门（场景示意）"
        caption="场景示意：告警派给了具体的人，人到了现场。关单要等压力回到正常范围。"
        width={1200}
        height={800}
      />

      <h2>一、告警为什么看不过来</h2>
      <p>多数楼的问题不在告警太少，而在告警之后没有去向。常见的是下面四种情况。</p>
      <table className="isd-matrix">
        <caption>告警处理常见的四个卡点</caption>
        <thead><tr><th scope="col">卡点</th><th scope="col">现场情况</th></tr></thead>
        <tbody>
          {WHY.map((r) => (
            <tr key={r.k}><th scope="row">{r.k}</th><td data-label="现场情况">{r.d}</td></tr>
          ))}
        </tbody>
      </table>
      <p>
        加人看屏解决不了这四个卡点。要先把告警接到一个地方，再给每一类告警定好去向。
      </p>

      <h2>二、告警按三档处理</h2>
      <p>
        智能体先看每一条告警，判断真假和轻重，再按三档处理。哪一类告警归哪一档，由业主方的设施运维部门确认。
      </p>
      <table className="isd-matrix">
        <caption>告警处理的三档</caption>
        <thead><tr><th scope="col">档位</th><th scope="col">适用</th><th scope="col">例子</th></tr></thead>
        <tbody>
          {TIERS.map((r) => (
            <tr key={r.k}><th scope="row">{r.k}</th><td data-label="适用">{r.d}</td><td data-label="例子">{r.e}</td></tr>
          ))}
        </tbody>
      </table>
      <p>
        视频告警多一步：先由 AI 复核画面，确认是真问题再派人，值班人员不用逐条看。做法见 <Link href="/products/fmclaw/connectors/video">视频监控 AI 预警</Link>。
      </p>

      <h2>三、派单规则写清四件事</h2>
      <p>智慧楼宇运维方案里，派单规则要先写清。每类告警都要回答下面四个问题。</p>
      <table className="isd-matrix">
        <caption>每类告警的派单规则</caption>
        <thead><tr><th scope="col">要素</th><th scope="col">怎么写</th></tr></thead>
        <tbody>
          {RULE.map((r) => (
            <tr key={r.k}><th scope="row">{r.k}</th><td data-label="怎么写">{r.d}</td></tr>
          ))}
        </tbody>
      </table>
      <p className="pull">关单看数据恢复，不看回单。这一条写进规则，告警才真正有下文。</p>

      <h2>四、两个已运行项目的做法</h2>
      <p>
        <b>一座省级公共文化场馆。</b>12 个已建系统来自 9 家以上厂商，只读接进一个平台。数据超标，工单直接派到具体的人；回了单不算完，数据恢复正常才关单。项目 9 周完成上线，过程见 <Link href="/cases/provincial-cultural-venue-smart-building">案例</Link>。
      </p>
      <Figure
        src="/cases/cultural-venue-sensor.jpg"
        alt="设备机房里，工程师在消防水压表旁的管道上安装一个小型无线传感器（场景还原）"
        caption="场景还原：消防水压原来靠人定期看表，加装传感器后压力直接上报，超标即派单。"
        width={1440}
        height={966}
      />
      <p>
        <b>华南一个园区。</b>监控预警先由 AI 看一遍，误报滤掉，确认的问题直接派到岗位。一次电动车冒烟，3 分钟内有人到场。原有监控系统和摄像头没有改动，过程见 <Link href="/cases/campus-cctv-photo-ai-review">案例</Link>。
      </p>
      <p>
        两个数字各自只代表对应的项目。到场快慢还取决于岗位离得多远、当班有几个人。
      </p>

      <h2>五、上线前要准备什么</h2>
      <ul>
        <li><b>告警清单。</b>楼里有哪些系统会报告警，各报哪几类，每天大概多少条。</li>
        <li><b>岗位清单。</b>每个区域、每个专业当班是谁，超时升级给谁。</li>
        <li><b>关单条件。</b>每类告警恢复到什么数值算处理完，由设施运维部门确认。</li>
      </ul>
      <p>
        三份清单齐了，派单规则就能写进工作流。已建系统只读接入，不改原系统配置。完整做法见 <Link href="/solutions/smart-building">智能体楼宇</Link>，楼宇自控的接法见 <Link href="/products/fmclaw/connectors/building">楼宇自控与设备能耗</Link>。
      </p>

      <aside className="isd-source" aria-label="资料依据">
        <h3>资料依据</h3>
        <p>三档处理与派单规则为启盟科技在项目中的做法，与 FMClaw™ 楼宇自控、视频预警产品页口径一致。场馆数据来自启盟科技省级公共文化场馆项目（已签约、已上线）；3 分钟到场来自华南一个园区项目，均为单个项目结果。客户名称按要求不公开。</p>
      </aside>
    </ArticleShell>
  );
}
