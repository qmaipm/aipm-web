// app/(site)/cases/property-group-auto-operation-report/page.tsx
import CaseShell, { CaseFit, CaseFriction, CaseWins, CaseSection, CaseFlow, CasePoints, CaseCompare, CaseNote, CaseQuote, CaseShift, CaseFig } from "../_CaseShell";
import Link from "next/link";
import { getCase } from "../cases";
import { pageMetadata } from "@/lib/pageMetadata";

const c = getCase("property-group-auto-operation-report");
export const metadata = pageMetadata("/cases/property-group-auto-operation-report", { title: `${c.seoTitle} | 启盟科技`, description: c.metaDescription });

export default function Page() {
  return (
    <CaseShell slug="property-group-auto-operation-report">
      <CaseSection eyebrow="成果概览" title="500 多个项目的运营报告，每天自动送达">
        <CaseWins items={[
          "FMClaw™ 自动生成日报、周报、月报",
          "500 多个项目每天早 8 点送达，人工投入为 0",
          "同一个指标在所有项目只有一种算法",
          "报告按组织架构分层送达，各看各的那一层",
        ]} />
      </CaseSection>

      <CaseSection eyebrow="客户面临的问题" title="500 个项目分开看不全，合起来更看不清" mist>
        <p>这家集团要的是一张能做决策的完整画面。它是一家全国百强物业集团（应客户要求脱敏），总部位于华南，在管项目超过 500 个。项目、区域、总部三级管理者都需要及时看清每个项目在发生什么。</p>
        <p>难处卡在三个地方。</p>
        <CasePoints items={[
          { k: "现场不可知", d: "保洁做没做、巡检走没走、设备有没有按时维护，依赖人力监管，而人力覆盖不到每个角落。" },
          { k: "数据是孤岛", d: "门禁、停车场、能耗、工单各是各的，做一份单项目报告都得有人逐个系统导数、汇总。" },
          { k: "口径不统一", d: "同一个「工单及时率」，不同项目可能有不同统计口径，汇总到集团数字对不上。" },
        ]} />
        <p>单个项目的全貌报告都做得异常痛苦，几百个项目的趋势分析与异常预警更无从谈起。集团 COE 负责人的说法是，他们不缺数据，缺的是把散在各处的东西及时拼成一张完整画面的能力。</p>
      </CaseSection>

      <CaseSection eyebrow="AI 做了什么" title="取数、读懂、成稿、分发，交给 AI">
        <p>集团很清楚，再买一个报表工具解决不了问题。报表工具能把整理好的数据画得更好看，替代不了耗人的那一段：把十几个系统里的数据取出来、读懂、拼成有分析的报告。</p>
        <CaseShift
          before={{ steps: ["各系统逐个导数", "人工汇总拼表", "口径对不上"] }}
          after={{ steps: ["系统自动取数", "统一口径计算", "AI 写分析", "早 8 点送达"] }}
          point="集团看不清现场，问题不在报表工具，在数据散在各处、口径各算各的。先把底座统一，报告和问数才对得上。"
        />
        <CaseFlow steps={[
          { k: "现场变得可证", d: "每一次现场基础服务的人、时间、点位、次数与完成程度都被记录，补上报告最缺的底座。" },
          { k: "数据接进来就能用", d: "数据智能体自动识别、整理、归类门禁、停车、能耗等系统的数据，汇入统一数据集市，接入后通常 72 小时内可调用。" },
          { k: "口径沉淀在底座", d: "指标定义与算法统一沉淀，同一个指标在所有项目只有一种算法，汇总到集团的数字可以直接用。" },
          { k: "自动成稿与分发", d: "AI 完成多源汇总、同比环比分析、异常识别，生成日报周报月报，按组织架构每天早 8 点送达邮箱或办公平台。" },
        ]} />
        <p>启盟不要求客户先把数据治理干净再用，而是先接进来用起来、边用边理。这一步的真正产出是把数据治理到智能体能上生产的程度。</p>
        <CaseFig
          src="/cases/scene-auto-report.webp"
          alt="清晨的区域办公室里，一位经理端着咖啡在窗边的笔记本电脑上看报告，窗外是城市楼群"
          caption="场景还原：早上 8 点，区域经理打开已经送达的运营报告，异常项已经标好，不用再等各项目报数。"
          maxWidth={640}
          w={1120}
          h={632}
        />
        <p>整条链路里，取数、读懂、成稿、分发都由系统完成。人留在需要判断的位置：看着这份报告做决策。</p>
      </CaseSection>

      <CaseFriction
        title="先对齐怎么算落地"
        expected="需求清楚，接上数据源、把报告自动生成出来就完成了。"
        actual="真正的拉扯在双方对 AI 落地的理解不一样：先做哪个场景、用什么标准判断做成了，一开始没有共识。放开让客户自行设想落地方式，方向容易发散。"
        resolution="不空谈方案，用已经跑通的最佳实践带着走。客户现在跟着我们的 FDE 与 demo day 流程推进，节奏和判断标准都变得明确。"
      />

      <CaseQuote by="该集团 COE 负责人" scope="负责范围：全国 500 多个在管项目的运营数据与三级管理者的报告口径">
        “以前每天早上我们花大量精力去搞清楚昨天发生了什么，现在每天 8 点，这份东西已经在那儿了。变的不只是快，是我们终于能把精力放在「怎么办」上。”
      </CaseQuote>

      <CaseSection eyebrow="结果" title="每天 8 点看得清，还长出了智能问数">
        <p>接入后，全国 500 多个项目的运营报告每天早 8 点自动送达，人工投入为 0。管理者不用再催报告、等报告、核报告，打开的是一份已经算好、标好异常的报告。</p>
        <CaseCompare
          label="每天早上这件事"
          rows={[
            { k: "报告怎么来", before: "人工逐系统导数汇总", after: "AI 自动成稿" },
            { k: "什么时候到手", before: "等各项目报上来", after: "每天早 8 点" },
            { k: "指标口径", before: "各项目各一套", after: "全集团只有一种算法" },
            { k: "管理者的起点", before: "先把情况搞清楚", after: "直接做决定" },
          ]}
        />
        <p>项目全貌每天更新，三级管理者各看各的那一层。</p>
        <p>数据底座扎实之后，还长出了一个当初没写进需求、却成了领导最常用的能力：智能问数。领导在熟悉的对话框里用自然语言提问，比如某个项目上月能耗、哪些项目工单异常，系统直接从同一个底座取数作答。</p>
        <CaseNote>
          口径说明：报告里的数和问出来的数永远一致，因为二者来自同一套指标口径与同一个数据底座。
        </CaseNote>
        <p>这套做法拆成了两个解决方案。<Link href="/solutions/ask-data">物业智能问数</Link>讲回答怎样带上口径与来源。<Link href="/solutions/data-governance">物业数据治理</Link>讲为什么不必先治理完。</p>
      </CaseSection>
      <CaseFit slug="property-group-auto-operation-report"
        fit={[
          "在管项目多，项目、区域、总部三级都要看清现场在发生什么",
          "数据散在门禁、停车、能耗、工单十几个系统里，做一份报告要人逐个导数",
          "同一个指标在不同项目口径不一，汇总到集团数字对不上",
        ]}
        unfit={[
          "现场基础服务本身还没有数据：报告缺的是底座，不是画图工具",
          "各业务系统不开放接口、也不允许导出，取数这一步走不通",
          "指望它替管理者做决策：它把画面拼完整，判断还是人来做",
        ]}
        cost={[
          { k: "不必先治理数据", d: "先接进来用起来、边用边理，不要求数据干净了再开始。" },
          { k: "不换现有系统", d: "十几个业务系统继续用，数据汇入统一集市。" },
          { k: "口径要对一次", d: "指标定义需要集团层面统一确认，这一步绕不过去。" },
        ]}
      />
    </CaseShell>
  );
}
