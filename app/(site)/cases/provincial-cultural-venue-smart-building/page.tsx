// app/(site)/cases/provincial-cultural-venue-smart-building/page.tsx
// 智慧楼宇 AI 改造案例（2026-12-07）。数字来源：Building AI 伙伴彩页 + 用户 2026-12-07 确认（已签约、已上线，省级公共文化场馆）。
// 已登记 docs/SEO-GEO-STRATEGY.md §4a。不写价格，不写「唯一」。
import Link from "next/link";
import CaseShell, { CaseFit, CaseFriction, CaseFig, CaseWins, CaseSection, CaseFlow, CasePoints, CaseCompare, CaseShift } from "../_CaseShell";
import { getCase } from "../cases";
import { pageMetadata } from "@/lib/pageMetadata";

const c = getCase("provincial-cultural-venue-smart-building");
export const metadata = pageMetadata("/cases/provincial-cultural-venue-smart-building", { title: `${c.seoTitle} | 启盟科技`, description: c.metaDescription });

export default function Page() {
  return (
    <CaseShell slug="provincial-cultural-venue-smart-building">
      <CaseSection eyebrow="成果概览" title="系统不动，告警有人接">
        <CaseWins items={[
          "12 个已建系统接进一个 AI 平台",
          "超标自动派单到人，数据恢复才关单",
          "视频告警先由 AI 复核，再派人",
          "不换系统、不动设备，9 周上线",
        ]} />
      </CaseSection>

      <CaseSection eyebrow="客户面临的问题" title="系统建了很多套，各看各的屏" mist>
        <p>这是一座省级公共文化场馆。楼宇系统一样不少：供配电、给排水、空调、恒温恒湿、网络机房、消防、电梯、门禁、电子围栏、清洁机器人、视频监控、人流分析。</p>
        <p>问题是它们来自 9 家以上厂商，各有各的平台。值班人员要在几块屏之间来回看，告警响了，派给谁、修好没有，只能靠电话和记忆。</p>
        <CasePoints items={[
          { k: "数据有，但没人用", d: "每套系统都在记录，数据沉在各自平台里，没有一处能看全馆。" },
          { k: "盲点靠人跑", d: "消防水压、配电柜温度这些部位没有接入，全靠人工巡检抄表。" },
        ]} />
      </CaseSection>

      <CaseSection eyebrow="AI 做了什么" title="接进来、补盲点、管起来">
        <p>客户提的前提很明确：原系统不换，设备不动。FMClaw 按这个前提分三步做。</p>
        <CaseShift
          before={{ steps: ["12 套系统各看各的屏", "盲点靠人抄表", "告警靠电话找人"] }}
          after={{ steps: ["只读接进一个平台", "传感器补盲", "超标派单到人", "数据恢复才关单"] }}
          point="智慧楼宇系统建了用不起来，缺的往往是告警之后的去向。不换系统，也能让每一条告警有人接、有结果。"
        />
        <CaseFlow steps={[
          { k: "接进来", d: "12 个已建系统由边缘服务器上的连接器逐个只读接入，不改原系统配置。" },
          { k: "补盲点", d: "原来靠人工巡检的部位加装 4G 传感器：消防水压、电气火灾、机房温湿度、水浸。" },
          { k: "管起来", d: "数据本体把全馆的空间、设备和规则统一起来，智能体按工作流派单、复核、关单。" },
        ]} />
        <CaseFig
          src="/cases/cultural-venue-sensor.jpg"
          alt="设备机房里，工程师在消防水压表旁的管道上安装一个小型无线传感器"
          caption="场景还原：消防水压原来靠人定期去看表。加装 4G 传感器之后，压力直接上报，超标即派单。用 4G 不走楼内网络，原有弱电线路一根不动。"
          maxWidth={640}
          w={1440}
          h={966}
        />
        <p>关键在派单之后的规则。数据超标，工单直接派到具体的人；回了单不算完，数据恢复正常才关单。视频告警先由 AI 复核，确认是真问题再派人，值班人员不用逐条看。</p>
      </CaseSection>

      <CaseFriction
        title="9 家厂商，接口不是一次就能拿齐"
        expected="系统都在运行，开个只读账号，数据就能接进来。"
        actual="每家厂商的接口方式和授权流程不同，有的要原厂配合，有的要客户内部审批。"
        resolution="先接接口现成的系统，让全馆一屏先用起来；其余逐个排期，不让一家拖住整体进度。"
      />

      <CaseSection eyebrow="结果" title="9 周上线，一屏看全馆">
        <p>项目 9 周完成上线，已签约并运行。变化不在多了一块大屏，而在每一条告警都有去向：派给了谁、多久处理、数据有没有恢复。</p>
        <CaseCompare
          label="上线前后"
          rows={[
            { k: "看全馆", before: "几套平台来回切换", after: "一屏看全馆" },
            { k: "盲点部位", before: "人工巡检抄表", after: "传感器直接上报" },
            { k: "告警之后", before: "电话找人，靠记忆跟进", after: "自动派单到人" },
            { k: "关单标准", before: "回了单就算完", after: "数据恢复才关单" },
          ]}
        />
        <p>处理过程有记录，可追溯，也能直接用于考核。这套做法已整理为 <Link href="/solutions/smart-building">智能体楼宇</Link> 方案。</p>
      </CaseSection>

      <CaseFit slug="provincial-cultural-venue-smart-building"
        fit={[
          "已建多套智慧楼宇子系统，数据沉在各自平台里没用起来",
          "告警靠人盯、盲点靠人跑，值班和巡检人手吃紧",
          "新建楼宇招标写明了智能体、大模型，需要能按期交付的 AI 部分",
        ]}
        unfit={[
          "楼里几乎没有已建系统，需要先做基础的弱电与设备建设",
          "原系统不允许任何形式的数据读取，授权问题需要先解决",
          "告警出来后没有可派的岗位：派单能自动，到场处置仍然要人",
        ]}
        cost={[
          { k: "原系统不动", d: "已建系统继续运行，原厂商和维保关系不变，已花的投资继续用。" },
          { k: "接口要协调", d: "各厂商的接口授权需要客户侧牵头协调，这是进度的主要变量。" },
          { k: "补点按需", d: "只在原来靠人巡检的部位加装传感器，数量按现场定。" },
        ]}
      />
    </CaseShell>
  );
}
