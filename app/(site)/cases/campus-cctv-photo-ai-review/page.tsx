// app/(site)/cases/campus-cctv-photo-ai-review/page.tsx
// 2026-12-13 重写：口径对齐视频「传统只有预警，预警还要人看；现在 AI 帮人看」。
// 不写品牌名、不写接入技术细节、不写「实时」。
import CaseShell, { CaseFit, CaseFriction, CaseFig, CaseWins, CaseSection, CaseFlow, CasePoints, CaseCompare, CaseNote, CaseShift } from "../_CaseShell";
import { getCase } from "../cases";
import { pageMetadata } from "@/lib/pageMetadata";

const c = getCase("campus-cctv-photo-ai-review");
export const metadata = pageMetadata("/cases/campus-cctv-photo-ai-review", { title: `${c.seoTitle} | 启盟科技`, description: c.metaDescription });

export default function Page() {
  return (
    <CaseShell slug="campus-cctv-photo-ai-review">
      <CaseSection eyebrow="成果概览" title="预警有人看，看完有人去">
        <CaseWins items={[
          "AI 先看一遍预警，误报滤掉",
          "确认的直接派单到岗位，不再只是一条提醒",
          "一次电动车冒烟，3 分钟内有人到场",
          "原有监控系统和摄像头不用改",
        ]} />
      </CaseSection>

      <CaseSection eyebrow="客户面临的问题" title="摄像头不缺，缺的是有人看完" mist>
        <p>这个园区的摄像头装得很齐。传统监控只有预警，预警还要人看。值班室每天面对成百上千条，人不可能逐条看完，看不完的部分就没有下文。</p>
        <p>客户评估过只做识别的方案，结论是不够。认出来之后仍然只是一条提醒，还要值班人员自己判断、自己找人、自己跟进。</p>
        <CasePoints items={[
          { k: "看不完就当没看见", d: "预警量远超值守人力，实际处置的只是很小一部分。" },
          { k: "多一条提醒不解决问题", d: "识别准不准是一回事，看完谁去、多久到、做完没有是另一回事。" },
        ]} />
      </CaseSection>

      <CaseSection eyebrow="AI 做了什么" title="AI 帮人看，看完直接派单">
        <p>现在由 AI 帮人看。预警先过一遍 AI，没问题的滤掉，疑似有问题的标出疑点、定位到点位，再直接开工单派到对应岗位。</p>
        <CaseShift
          before={{ steps: ["摄像头报预警", "值班人员逐条看", "看不完的没人管"] }}
          after={{ steps: ["摄像头报预警", "AI 先看一遍", "确认的派单到岗", "到场处置有记录"] }}
          point="监控的难处不在识别，在识别之后有没有人去。让 AI 承担看的部分，人只处理派到手上的事。"
        />
        <CaseFlow steps={[
          { k: "预警进来", d: "原有监控系统照常报预警，接入哪些点位由客户决定。" },
          { k: "AI 先看一遍", d: "逐条判断现场状态，没问题的滤掉，疑似有问题的说明疑点。" },
          { k: "直接派单", d: "确认的问题开成工单，派给对应岗位并通知值班。" },
          { k: "人到场处置", d: "核实、处置、要不要升级由人决定，过程留在工单里。" },
        ]} />
        <CaseFig
          src="/cases/vision-ebike-smoke.jpg"
          alt="园区电动车集中充电区，一排电动车停在充电桩前，其中一辆车座下方有淡淡白烟正在冒出"
          caption="场景还原：电动车充电区一辆车开始冒烟。停放和充电都合规，人工翻监控时最容易划过去。AI 标出后工单直接派出，值班人员 3 分钟内到场。"
          maxWidth={640}
          w={1440}
          h={966}
        />
        <p>做下来发现，能看的不止安保。只要那个位置有摄像头，下面四类都能先由 AI 看一遍。</p>
        <CasePoints items={[
          { k: "消防点位", d: "通道被占、器材移位，不必等到月度检查。" },
          { k: "电动车充电区", d: "违规充电、飞线，以及冒烟这类刚开始出问题的迹象。" },
          { k: "设备间", d: "渗漏、堆放遮挡、指示灯状态，原来要人一间间走。" },
          { k: "重点区域", d: "卫生与陈设是否到位，评估依据从印象换成画面。" },
        ]} />
        <CaseFig
          src="/cases/vision-equipment-room.jpg"
          alt="建筑设备间内部，配电柜成排靠墙，柜前地面有一片积水渗漏，柜门前堆着几个纸箱挡住了检修通道"
          caption="场景还原：同一个设备间里有两件事，柜脚渗水，检修通道被纸箱堵住。原来要人走过去才知道，现在 AI 先看，人按工单去。"
          maxWidth={640}
          w={1440}
          h={966}
        />
        <CaseNote>
          识别只看场景状态，不做人脸识别、不建人像库、不做身份比对。
        </CaseNote>
      </CaseSection>

      <CaseFriction
        title="接哪些点位，客户内部要商量"
        expected="不换摄像头、不改监控系统，接进来应该很快。"
        actual="哪些点位的预警可以交给 AI 看、谁来批准、保留多久，客户内部要走一遍确认。"
        resolution="先只接消防通道、充电区和几个关键设备间，范围小、边界清楚。跑通之后再谈要不要扩大。"
      />

      <CaseSection eyebrow="结果" title="从看不完，到每一条都有下文">
        <p>变化在看完之后。原来看不完的部分默认没人管，现在每一条预警都有去向：滤掉，或者变成一张派出去的工单。</p>
        <CaseCompare
          label="做法与结果"
          rows={[
            { k: "谁来看预警", before: "值班人员逐条看", after: "AI 先看一遍" },
            { k: "看完之后", before: "还要人自己找人", after: "直接派单到岗位" },
            { k: "看不完的部分", before: "没有下文", after: "逐条有结果" },
            { k: "能看的范围", before: "安保", after: "消防、电动车、设备间、重点区域" },
          ]}
        />
        <p>客户也没有被某一家设备锁住。摄像头以后换不换，都不影响 AI 继续帮人看。</p>
      </CaseSection>
      <CaseFit slug="campus-cctv-photo-ai-review"
        fit={[
          "摄像头已经装齐，预警量远超值守人力",
          "识别做过了，卡在识别之后没人跟进",
          "消防点位、设备间、重点区域也想有人定期看一眼",
        ]}
        unfit={[
          "需要毫秒级拦截：发现时间取决于预警的频率",
          "客户内部不允许任何预警离开监控系统",
          "没有可派的岗位：工单能开出来，到场处置仍然要人",
        ]}
        cost={[
          { k: "不动原有系统", d: "监控系统不改造、摄像头不换，已花的设备钱不用再投。" },
          { k: "先重点后全量", d: "从几个重点点位起步，跑通再决定扩不扩。" },
          { k: "夜间要复核", d: "逆光、夜间、镜头脏污的点位，仍需要人复核。" },
        ]}
      />
    </CaseShell>
  );
}
