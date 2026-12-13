import type { Metadata } from "next";
import Link from "next/link";
import SeoFaq from "@/components/SeoFaq";
import { pageMetadata } from "@/lib/pageMetadata";
import { SolPage, SolHero, SolSection, SolCompare, SolSteps, SolVerdict, SolNums, SolMore, SolEnd } from "../_tpl/Sol";

// 2026-12-13 四改：本页改为按问题写（「物业设备巡检走过场，怎么解决」），接 AI 搜索问答；
// 找系统的词（设备巡检系统、物业设备管理系统、维保管理系统）交给 /products/fmclaw/connectors/equipment，两页互链。
// 2026-12-13 五改：到场核验写「服务感知 · 无感人单合一」，不写扫码；二维码只做设备病历卡（见设备页）。
// 2026-12-13 六改：对照表加「标准一不一样」「记录接不接得上」两行（多楼宇、多服务商场景），数字区加集团案例入口。
export const metadata: Metadata = pageMetadata("/solutions/inspection", {
  title: "物业设备巡检走过场，怎么解决？人到现场才能填单、读数 AI 识别、异常提前预警 · 设备巡检方案 | 启盟科技",
  description:
    "物业设备巡检走过场怎么办：纸质表和扫码只能证明人到过，证明不了真的看过。设备巡检方案用服务感知做无感人单合一，人在核验范围内巡检单才打得开，不靠扫码；巡检由 AI 核验，读数拍照由 AI 识别，超阈值和趋势异常提前预警，把巡检数据做真、做全，支撑预防性维护。已发布案例：运行班组达标率 35% 到 98%，地铁全线 3400 多个机房逐次核验。",
});

const feats = [
  { title: "无感人单合一", body: "服务感知的点位传感器和智能工牌确认人在核验范围内，巡检单才打得开。不靠扫码，一线不用多做动作。", href: "/products/iot", linkText: "IoT 物理世界感知系统" },
  { title: "保障数据完整性", body: "巡检单在线电子化，还能拍照让 AI 自动识别读数，保障数据准确、完整。" },
  { title: "读数超阈值预警", body: "为每个读数配置正常值范围，填写的读数一旦超阈值，立即预警。" },
  { title: "数据分析与预警", body: "基于完整数据做分析，识别趋势陡升陡降，提前发出故障预警。" },
];

export default function Page() {
  return (
    <SolPage>
      <SolHero
        crumb="设备巡检走过场怎么解决"
        title={["巡检到场、数据为真，", "才能预防性维护"]}
        lead={<>巡检走过场，是因为纸质表和扫码只能证明人到过，证明不了真的看过。数据一旦<b>不准、不全</b>，就用不起来，更谈不上预防性维护。</>}
        secondary={{ href: "#caps", label: "看四个能力" }}
        proof={["无感人单合一", "AI 核验每次巡检", "超阈值 + 趋势预警"]}
        image={{ src: "/ai-service/facility-hero.jpg", alt: "工程人员在配电房用手机拍摄仪表读数，由 AI 识别（场景示意）" }}
      />

      <SolSection title="从“巡没巡看不准”，到“数据真、能预防”" img={{ src: "/scene/fc-cabinet.webp", alt: "设备工程师打开配电柜检查断路器" }} tone="mist" split
        sub="过去靠纸质巡检表或扫二维码，现在由服务感知无感核验到场、AI 核验每次巡检。">
        <SolCompare rows={[
          { k: "人到没到", before: "纸质表或扫二维码。码拍进手机，人不在现场也能扫。", after: "服务感知无感核验，人在现场巡检单才打得开。" },
          { k: "数据准不准", before: "数据质量没保障，价值丧失。", after: "巡检单电子化，AI 识别读数。" },
          { k: "能否预防", before: "做不了预防性维护。", after: "超阈值与趋势异常自动预警。" },
          { k: "标准一不一样", before: "几家服务商各一套巡检单，几栋楼没法比。", after: "甲方一套标准库，各家同一张巡检单。" },
          { k: "记录接不接得上", before: "系统在服务商手里，换一家就断。", after: "标准和记录留在甲方平台，换服务商接得上。" },
        ]} />
        <SolMore>想看系统本身：设备台账、巡检、保养和维修怎么管，设备二维码怎么当病历卡用，见 <Link href="/products/fmclaw/connectors/equipment">设施设备管理系统</Link>。已经装了楼宇自控、数据没人看？把现有系统的数据接进来，同比环比、异常直接报单，见 <Link href="/products/fmclaw/connectors/building">楼宇自控与设备能耗管理</Link>。</SolMore>
      </SolSection>

      <SolSection id="caps" title="从确保到场，到提前预警" split
        sub="前两个把数据做真、做全，后两个把数据用起来：一步步走到预防性维护。">
        <SolSteps items={feats} />
        <SolVerdict>数据真、数据全，故障才能提前预警、预防性维护。</SolVerdict>
      </SolSection>

      <SolSection title="已经在运行的巡检线" tone="mist"
        sub={<>以下数字来自已发布案例。同一家企业后来把做法推到整个总部基地，几家服务商用一套标准，见 <Link className="spt-inlink" href="/cases/hq-campus-multi-vendor-inspection">总部基地案例</Link></>}>
        <SolNums
          items={[
            { v: "99%", l: "头部互联网企业总部，整体巡检到岗率" },
            { v: "35% → 98%", l: "同一项目，运行班组达标率" },
            { v: "99%+", l: "AI 拍照识别读数准确率" },
            { v: "3400+", l: "一条地铁线逐次核验的机房数，漏检当天预警" },
          ]}
        />
      </SolSection>

      <SeoFaq
        heading="设备巡检走过场，常被问到的问题"
        serviceName="设备巡检管理"
        serviceDesc="设备巡检方案：服务感知做无感人单合一，人在核验范围内才能填单；AI 核验每次巡检，识别读数，超阈值与趋势异常提前预警。系统见设施设备管理系统。"
        items={[
          { q: "物业设备巡检走过场，怎么解决？", a: "巡检走过场的本质是「只能证明人到过，证明不了事做了」。解决办法不是加人复查，而是让每一次巡检的结果可核：IoT 在场感知核验人是否真的到了设备旁、停留了多久；巡检人员拍摄的设备读数与状态照片由 AI 自动识别比对，读数异常、照片重复或与历史不一致会被系统标出；漏检、迟检当天预警到管理者。已发布案例：一家头部互联网企业总部，整体巡检到岗率 99%，运行班组达标率从 35% 提升到 98%，AI 拍照识别读数准确率 99% 以上；一条地铁线的 3400 多个机房逐次核验，漏检当天预警。" },
          { q: "AI 能核什么、不能核什么？", a: "AI 能核的是可以被数据与影像确认的事实：人是否到位、停留是否足够、读数是多少、状态照片是否真实、是否按周期完成。AI 不能替人判断的：设备异常之后的处置方案、是否停机、要不要报修换件。这些仍由工程主管确认，智能体负责把事实、历史与建议准备好，并把处置跟到关闭。判断一套巡检方案是否靠谱，就看它能不能把「到场」与「做了」分开核。" },
          { q: "设备智能巡检和电子巡更有什么不同？", a: "电子巡更只证明“人到过点”，容易作弊；智能巡检结合 IoT 与 AI，采集真实在岗、巡检到岗率与设备状态，做到“人单合一”，并能预警设备异常。" },
          { q: "AI 巡检能解决重点区域反复投诉吗？", a: "能定位问题。把重点区域（如卫生间、机房）的到岗与达标数据化后，可精准发现薄弱点并持续跟踪改善，而非反复做无效专项整改。" },
          { q: "巡检数据能用于供应商考核吗？", a: "可以。巡检到岗率、服务达标率等可直接作为 OBC 考核指标，把巡检从“成本”变成“管理依据”。" },
          { q: "几家物业公司负责不同的楼，巡检标准不一样怎么办？", a: "由甲方建一套巡检标准库，按设备类型写清检查项、频次和读数正常范围，几家服务商用同一张巡检单。到岗率、执行率按楼、按服务商每月算出，标准和记录留在甲方平台，换服务商也接得上。" },
        ]}
      />

      <SolEnd
        title={["把一条真实的巡检线，", "跑出能预防的真数据"]}
        sub="从你的一个真实业务开始。"
        alt={<>巡检之外还有五类场景值得先上 AI，见 <Link href="/insights/ai-applications-and-solutions-in-property-management">应用与解决方案全览</Link> · 走过场怎么判断，看 <Link href="/insights/how-to-stop-equipment-inspection-going-through-motions">巡检走过场怎么解决</Link> · 国内已落地的 AI 物业产品，见 <Link href="/insights/ai-property-products-in-production">13 个公开案例</Link></>}
      />
    </SolPage>
  );
}
