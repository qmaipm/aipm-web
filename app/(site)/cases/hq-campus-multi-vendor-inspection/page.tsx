// app/(site)/cases/hq-campus-multi-vendor-inspection/page.tsx
// 2026-12-13 新增：头部互联网企业总部基地（集团多楼宇）。与 fmclaw-equipment-inspection 是同一家企业：
// 那一篇是基地里先跑通的一个项目（100 多个机房，有结果数字）；这一篇是推到整个基地之后的做法。
// 用户口径：多栋楼、数百个机房、3 到 4 家物业服务商；只写做法，不写结果数字；
// 标准和记录留在甲方的平台上，不写「数据归属」。
import Link from "next/link";
import CaseShell, { CaseFit, CaseFriction, CaseWins, CaseSection, CaseFlow, CasePoints, CaseNote, CaseShift, CaseFig, CaseCompare } from "../_CaseShell";
import { getCase } from "../cases";
import { pageMetadata } from "@/lib/pageMetadata";

const c = getCase("hq-campus-multi-vendor-inspection");
export const metadata = pageMetadata("/cases/hq-campus-multi-vendor-inspection", { title: `${c.seoTitle} | 启盟科技`, description: c.metaDescription });

export default function Page() {
  return (
    <CaseShell slug="hq-campus-multi-vendor-inspection">
      <CaseSection eyebrow="做法概览" title="一套标准，从一个项目推到整个基地">
        <CaseWins items={[
          "甲方建一套巡检标准库，几家服务商共用",
          "到岗率、执行率按楼、按服务商每月算出",
          "每个读数都记下来，AI 识别并盯趋势",
          "标准和记录留在甲方平台，换服务商接得上",
        ]} />
      </CaseSection>

      <CaseSection eyebrow="客户面临的问题" title="几家服务商，几套标准，几段接不上的记录" mist>
        <p>这家企业的总部基地有多栋楼、数百个机房，由 3 到 4 家物业服务商分别负责。设施部门想用 FMClaw 回答一个简单的问题：这些设备有没有被好好维护。</p>
        <p>问题出在每家服务商都按自己的方式做。</p>
        <CasePoints items={[
          { k: "标准不一样", d: "同型号设备，各家的检查项、频次和巡检单都不同，几栋楼放不到一起比。" },
          { k: "到岗执行算不出来", d: "巡检单交上来了，人去没去、查没查全，按月算不出一个数。" },
          { k: "只写正常、异常", d: "抄表不记读数。系统多在服务商手里，换一家，记录就断一次。" },
          { k: "数据没人看", d: "读数在慢慢变化，没人去比对，坏了才知道。" },
        ]} />
        <p>设施部门担着设备安全的责任，手里却没有一份能横着比、往回查的记录。</p>
      </CaseSection>

      <CaseSection eyebrow="AI 做了什么" title="先在一个项目跑通，再推到整个基地">
        <p>第一步放在基地里的一个项目上，100 多个机房先跑通到场核验和 AI 抄表，过程见 <Link href="/cases/fmclaw-equipment-inspection">这个项目的案例</Link>。跑通之后，同一套做法推到整个基地。</p>
        <CaseShift
          before={{ steps: ["各家一套巡检单", "只写正常异常", "换服务商记录断"] }}
          after={{ steps: ["甲方一套标准库", "各家同一张单", "读数全量记录", "记录留在甲方"] }}
          point="几家服务商能不能放在一起比，取决于标准和记录在谁手里。标准由甲方定、记录留在甲方，换谁都接得上。"
        />
        <CaseFlow steps={[
          { k: "甲方定一套标准", d: "按设备类型建标准库，写清查哪些项、多久一次、读数正常范围。几家服务商用同一张巡检单。" },
          { k: "无感人单合一", d: "人在设备旁，这张巡检单才打得开。点位传感器和智能工牌无感完成，一线不用扫码打卡。" },
          { k: "每个读数都记下来", d: "仪表拍照，AI 识别读数，不再只填正常或异常。标准和记录留在甲方的平台上。" },
          { k: "AI 盯趋势", d: "单台设备读数持续爬升，提前派单检查。同类设备在几栋楼之间差得多，也会提醒出来。" },
        ]} />
        <CaseFig
          src="/cases/scene-hq-campus.webp"
          alt="总部基地地下冷冻机房里，两位来自不同服务商、穿不同颜色工装的工程师站在蓝色冷水机组旁，一起看一台平板"
          caption="场景还原：两家服务商的工程师对着同一张巡检单核对。设备类型一样，查的项和频次也一样，几栋楼的数据才放得到一起。"
          maxWidth={640}
          w={1120}
          h={632}
        />
        <p>新服务商进场，用的还是这套标准和这张巡检单。每台设备过去的读数、保养和维修记录都在，接着做就行。</p>
        <CaseCompare
          label="多服务商巡检"
          rows={[
            { k: "巡检标准", before: "各家一套", after: "甲方一套标准库" },
            { k: "到岗与执行", before: "按月算不出数", after: "按楼、按服务商每月算出" },
            { k: "抄表", before: "只写正常、异常", after: "每个读数都记下" },
            { k: "换服务商", before: "记录断一次", after: "标准和记录留在甲方" },
          ]}
        />
      </CaseSection>

      <CaseFriction
        title="几家服务商的单子怎么对齐"
        expected="把各家现有的巡检单合并一下，取一个最全的版本就能用。"
        actual="合并不了。同型号设备，各家查的项目和频次差得很多，有的只查外观，有的要记全部读数。"
        resolution="按设备类型逐类重写，甲方设施部门确认后发布。服务商照单执行，做到的每一项都有记录可证。"
      />

      <CaseSection eyebrow="数据算清楚之后" title="编制、成本和维修，有了可以对照的数" mist>
        <p>到岗、执行和读数都按楼、按服务商记下来以后，几件原来说不清的事可以拿数据来谈。</p>
        <CasePoints items={[
          { k: "测算编制", d: "每个机房每月巡检多少次、每次停留多久，加起来就是实际工作量，班组配几个人有据可依。" },
          { k: "核对成本", d: "外包合同按实际执行量核对，几家服务商放在同一套标准下比。" },
          { k: "看维修和工单", d: "巡检到位、趋势早发现，小问题在变大之前处理掉。维修和工单量按月跟踪，用来判断巡检做得好不好。" },
        ]} />
        <CaseNote>
          口径说明：本案例只写做法。单个项目的达标率等结果，见同一家企业的项目案例「AI 核验每次巡检，达标率从 35% 到 98%」。
        </CaseNote>
      </CaseSection>

      <CaseFit slug="hq-campus-multi-vendor-inspection"
        fit={[
          "多栋楼、多个机房，分给两家以上物业服务商负责",
          "各家巡检标准不一，想放在一起比却比不了",
          "服务商换过或可能更换，担心设备记录接不上",
        ]}
        unfit={[
          "甲方还不打算自己定巡检标准，只想沿用服务商的做法",
          "只有一栋楼、一家服务商，先看单个项目的做法更合适",
          "只想把纸质单换成电子表单，现有的巡检软件更便宜",
        ]}
        cost={[
          { k: "先跑通一个项目", d: "从一个项目的关键机房开始，标准和流程跑顺再推到其他楼。" },
          { k: "标准由甲方确认", d: "启盟按设备类型起草标准库，设施部门逐类确认后发布。" },
          { k: "一线无额外操作", d: "到场核验无感完成，读数拍照识别，不增加一线的动作。" },
        ]}
      />
    </CaseShell>
  );
}
