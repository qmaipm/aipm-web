// app/(site)/cases/fmclaw-equipment-inspection/page.tsx
// 2026-12-13 重写：签到率 → 到岗率；口径对齐「服务感知 · 无感人单合一」「巡检 = AI 核验」；
// 单一楼宇视角，集团多楼宇的做法见 hq-campus-multi-vendor-inspection。
import Link from "next/link";
import CaseShell, { CaseFit, CaseFriction, CaseFig, CaseWins, CaseSection, CaseFlow, CasePoints, CaseCompare, CaseNote, CaseQuote, CaseShift } from "../_CaseShell";
import { getCase } from "../cases";
import { pageMetadata } from "@/lib/pageMetadata";

const c = getCase("fmclaw-equipment-inspection");
export const metadata = pageMetadata("/cases/fmclaw-equipment-inspection", { title: `${c.seoTitle} | 启盟科技`, description: c.metaDescription });

export default function Page() {
  return (
    <CaseShell slug="fmclaw-equipment-inspection">
      <CaseSection eyebrow="成果概览" title="半年内四个班组全面达标">
        <CaseWins items={[
          "FMClaw™ 覆盖 100 多个机房、60 多个关键点位",
          "整体巡检到岗率 99%",
          "运行班组服务达标率从 35% 升到 98%",
          "仪表读数 AI 识别，准确率 99% 以上",
        ]} />
      </CaseSection>

      <CaseSection eyebrow="客户面临的问题" title="单子是齐的，没人确定水泵上周被看过" mist>
        <p>设备巡检的风险在漏检漏修。配电房、消防机房、电梯机房，漏一次检可能就是一次隐患。</p>
        <p>这个项目在一家头部互联网企业的总部基地里，包含一栋总部大厦和配套员工公寓，共 100 多个机房。过去巡检靠纸质单，每个机房每月至少一张，重点机房每周一张。</p>
        <CasePoints items={[
          { k: "到没到核实不了", d: "早填、补填、代签都难以核实，主管没法确认人到了那个机房。" },
          { k: "复核成本高", d: "上百个机房、每月几千次巡检，人工复核繁重又低效。" },
          { k: "记录变不成数据", d: "单据物理归档，查找困难，看不出设备读数的变化趋势。" },
        ]} />
        <p>负责设备安全的人担着责任，却拿不出「上周真的看过」的凭据。</p>
      </CaseSection>

      <CaseSection eyebrow="AI 做了什么" title="人到了才打得开单，AI 核验每一次">
        <p>甲方先定下每台设备查什么、多久一次，再交给 FMClaw 核验执行。到场靠服务感知，读数靠 AI 识别，漏没漏由系统每天核对。</p>
        <CaseShift
          before={{ steps: ["纸质巡检单", "事后补填代签", "到没到说不清"] }}
          after={{ steps: ["人到设备旁", "巡检单才打开", "AI 识别读数", "漏检当天列出"] }}
          point="巡检的真实性靠机制保证，不靠自觉。认真到场的人，每一次都有记录可证。"
        />
        <CaseFlow steps={[
          { k: "无感人单合一", d: "人到了设备旁，这台设备的巡检单才打得开，同时记下停留时长，一线不用扫码打卡。" },
          { k: "按计划逐项执行", d: "到场后按这台设备的检查内容和保养计划逐项引导。" },
          { k: "AI 识别读数", d: "对着仪表拍张照，AI 识别读数填进记录，不用手抄。" },
          { k: "每天核对", d: "高压配电每天至少 2 次、消防水泵每天至少 4 次，哪个点位没做到，第二天日报列出。" },
        ]} />
        <CaseFig
          src="/cases/scene-equipment.webp"
          alt="配电房里，工程师佩戴工牌，举起手机拍摄开关柜上的指针仪表，门框边装着一个小型传感器"
          caption="场景还原：工程师到了配电柜前，巡检单才打得开；仪表拍照后读数由 AI 识别。门边的点位传感器和工牌配合，到场不用扫码。"
          maxWidth={640}
          w={1120}
          h={632}
        />
        <p>管理者不用再一张张翻单子，每天看日报就知道哪里有风险。这套做法已经标准化，无需二次开发即可复制到新项目。</p>
      </CaseSection>

      <CaseFriction
        title="标准该由谁定"
        expected="设备巡检有通行做法，把现有巡检内容搬进系统、开始核验就行。"
        actual="搬进去才发现没有可搬的东西：同型号设备，各家外包的巡检内容和频率都不一样。核验上线后外包方很不适应。"
        resolution="先由甲方把巡检标准定下来，再谈核验。标准从乙方带来改成甲方建立，工作量和设备安全才有了统一的衡量基准。"
      />

      <CaseQuote by="该项目设施设备负责人" scope="负责范围：总部大厦与员工公寓 100 多个机房、60 多个关键点位，每月约 5,800 次巡检维保">
        “过去单子是齐的，但哪些是真到场干的、哪些是事后补的，没人能给出确定答案。现在人真到了那个位置，才填得了那张单，这件事总算说得清了。”
      </CaseQuote>

      <CaseSection eyebrow="结果" title="到岗率 99%，四个班组半年内达标">
        <p>效果按月往上走。到岗率先稳定下来，四个班组的服务达标率在半年内全面达标。</p>
        <CaseCompare
          label="班组服务达标率"
          head={["上线初期", "半年后"]}
          rows={[
            { k: "运行班组", before: "35%", after: "98%" },
            { k: "消防班组", before: "52%", after: "98%" },
            { k: "电梯班组", before: "64%", after: "99%" },
            { k: "弱电班组", before: "88%", after: "97%" },
          ]}
        />
        <p>提升幅度最大的是运行班组，半年涨了 63 个百分点。高压配电每天两次、消防水泵每天四次这样的要求，从写在制度里变成每天真实发生，漏了第二天就被列出来。</p>
        <p>每一次巡检、每一次读数都沉淀成设备级数据，读数变化可以提前看出来。管理者的精力从事后核查转到异常处置和预防性维护。</p>
        <p>这个项目是该企业总部基地里先跑通的一个。之后同一套做法推到整个基地，几家物业服务商按一套标准做，见 <Link href="/cases/hq-campus-multi-vendor-inspection">总部基地的案例</Link>。</p>
        <CaseNote>
          口径说明：到岗率 = 实际到场巡检次数 ÷ 计划巡检次数。该项目每月执行巡检维保约 5,800 次；达标率为班组级服务达标率，统计周期为上线后半年。
        </CaseNote>
      </CaseSection>
      <CaseFit slug="fmclaw-equipment-inspection"
        fit={[
          "机房、配电、消防这类点位多，漏一次检就可能是一次隐患",
          "巡检记录还依赖纸质单或事后填报，到没到核实不了",
          "负责设备安全的人，拿不出「上周真的看过」的凭据",
        ]}
        unfit={[
          "巡检计划还没定清楚：哪台设备、什么频次、查什么，没有计划就无从核对",
          "现场团队被告知这是用来抓人的：没讲清楚会先遇到抵触",
          "只想把纸质单换成电子表单，现有的巡检软件更便宜",
        ]}
        cost={[
          { k: "无需二次开发", d: "到场核验、电子巡检单、漏检预警已配置成套，可直接复制到新项目。" },
          { k: "一线无额外操作", d: "到场核验与停留时长记录无感完成，不增加一线的动作。" },
          { k: "按月见效", d: "达标率是逐月往上走的，第一个月不要期待终值。" },
        ]}
      />
    </CaseShell>
  );
}
