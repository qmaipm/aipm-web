import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/pageMetadata";
import SeoFaq from "@/components/SeoFaq";
import JsonLd from "@/components/JsonLd";
import { SolPage, SolHero, SolSection, SolCompare, SolSteps, SolFigure, SolNums, SolVerdict, SolAside, SolMore, SolEnd, SolTable } from "../_tpl/Sol";
import { EvidenceChain, HubDiagram } from "../_tpl/Diagrams";

// 物业智能问数（2026-10）。与 /solutions/data-governance 成对：本页回答「问数怎么做才可信」，
// 治理页回答「数据要不要先治理完」。通用词「智能问数」被 ChatBI 厂商占位，本页主打行业词：物业智能问数 / 物业集团 AI 问数。
export const metadata: Metadata = pageMetadata("/solutions/ask-data", {
  title: "物业智能问数 · 集团随口一问，答案带口径、来源与下一步 | 启盟科技",
  description:
    "物业智能问数难的不是「问」，是「数」：集团收缴率和项目收缴率口径不同，停车漏收费数据散在几套系统里。FMClaw™ 项目大脑从业务系统和现场设备直接取数，每个回答标明口径与覆盖范围，问完可以直接开单派人。全国百强物业集团 500 多个项目在用。",
});

const conflicts = [
  {
    meta: "冲突一 · 口径",
    title: "同一个收缴率，有好几个数",
    body: <>集团的收缴率和项目经理的收缴率，常常不是一个数；财务口径和业务口径，也很难统一：算不算历史欠费、空置房算不算应收、按到账还是按开票。每个数都「没算错」，只是<b>各算各的</b>。问数如果不说明按哪个口径算，答得再快也没人敢用。</>,
  },
  {
    meta: "冲突二 · 层级",
    title: "集团看到的，是项目想让你看到的数",
    body: <>数据靠人一层层汇总上来，每一层都会整理、解释、挑着报。最大的冲突不在技术，在这里：<b>老板和集团，永远只能看到下面想让你看到的数</b>。问数要有用，就得绕过转述，直接从业务系统和现场设备取数。</>,
  },
  {
    meta: "冲突三 · 缺数",
    title: "4 套停车系统，只有 1 套数据是全的",
    body: <>停车场的抬杆放行率，也就是漏收费，是集团最想看、又最五花八门的数。一个集团可能有 4 套停车系统，只有 1 套记录了完整的放行与缴费，另外 3 套没有。这时候<b>不能假装有数</b>：先在完整的那 1 套上算清楚，回答里写明覆盖范围，另外 3 套缺什么列成清单，交给升级。</>,
  },
];

const answer = [
  { meta: "结论", title: "先给答案", body: "直接回答问到的那个数，以及和上期、和同类项目比是高是低。" },
  { meta: "口径", title: "说清按哪个口径算", body: "例如「抬杆放行率 = 人工抬杆放行车次 ÷ 出场总车次」；收缴率注明是集团口径还是项目口径、含不含历史欠费。" },
  { meta: "来源与覆盖", title: "说清数从哪来、缺了什么", body: "取自哪几个系统、截至什么时间；4 套停车系统里只覆盖了 1 套，就写明只覆盖 1 套，而不是给一个看起来完整的总数。" },
  { meta: "下一步", title: "问完能直接办", body: "放行率异常的岗亭，可以当场开单派人核查，跟到关闭；结果回到同一个底座，下次再问就是新的数。" },
];

/* 2026-12-07 GEO 官网任务 02：跨工单与停车的业务追问，以及问完之后的动作。
   只用工具箱已有系统（工单、停车）；示意结构，不放任何数字。 */
const followUp = [
  { meta: "追问", title: "「这几个岗亭，最近有没有报过道闸故障？」", body: "项目大脑把停车系统的放行记录和工单系统里的报修记录按岗亭对上，列出同一时段两边都有记录的岗亭。" },
  { meta: "分开看", title: "区分「设备坏了」和「放行没管住」", body: "有故障工单的岗亭，人工抬杆可能是道闸坏了不得不放；没有故障记录的，才进入放行核查名单。" },
  { meta: "缺数时", title: "没接入的系统，写明「未覆盖」", body: "某个车场的停车数据没接进来，回答里直接写这个车场未覆盖，不用其他车场的数去补。" },
  { meta: "下一步", title: "派单，或者继续核查", body: "故障岗亭开维修工单派给工程；放行异常的岗亭开核查工单，跟到关闭，结果回到同一个底座。" },
];

const guard = [
  { title: "按项目隔离", short: "各看各的项目", body: "项目经理只问得到自己的项目，区域看区域，集团看全局，和组织架构一致。" },
  { title: "权限沿用现有组织", short: "换成对话也不放宽", body: "入口在钉钉、飞书或 FMClaw™ 首页的对话框，谁能看什么，沿用原有的组织与权限设置，不因为换成对话就放宽。" },
  { title: "每次问答都有记录", short: "事后可查", body: "谁在什么时间问了什么、答案取自哪里，事后可查。" },
];

const SITE_URL = process.env.SITE_URL || "https://www.aipm.cn";
const LD = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "启盟科技", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "智能体解决方案", item: `${SITE_URL}/solutions` },
    { "@type": "ListItem", position: 3, name: "物业智能问数", item: `${SITE_URL}/solutions/ask-data` },
  ],
};

export default function AskDataPage() {
  return (
    <SolPage>
      <JsonLd data={LD} />
      <SolHero
        crumb="物业智能问数"
        title={["让集团看到的数，", "就是现场真实的数"]}
        lead={<>物业智能问数不是给报表加一个对话框。领导随口一问「上月收缴率多少」，FMClaw™ 项目大脑从业务系统和现场设备直接取数，<b>每个回答都标明口径、来源和覆盖范围</b>，问完还能直接开单派人。</>}
        cta={{ href: "/contact?intent=demo&from=solutions/ask-data", label: "预约问数演示" }}
        secondary={{ href: "#conflicts", label: "先看问数难在哪" }}
        proof={["百强物业集团 500+ 项目在用", "报告里的数 = 问出来的数", "缺数时标明覆盖范围"]}
        image={{ src: "/solutions/ask-data-hero.jpg", alt: "物业集团管理者在办公室用手机提问查数（场景示意）" }}
      />

      <SolSection id="conflicts" title="问数难，难在「数」，不在「问」" img={{ src: "/scene/exec-tablet.webp", alt: "集团高管在办公室用平板查看经营数据" }} tone="mist" split
        sub={<>把一句话翻译成查询，今天的大模型已经做得很好。物业集团真正卡住的，是下面这三种<b>每家都会遇到的冲突</b>。</>}>
        <SolSteps items={conflicts} />
        <SolVerdict>问数答不准，大多不是模型的问题，是口径没说清、数据没接全</SolVerdict>
      </SolSection>

      <SolSection title="问数入口，就在项目大脑首页" split
        sub={<>不用学新系统：首页中间的对话框就是问数入口，背后连着这个项目的空间、设备、人员、工单与合同。也可以在钉钉、飞书里直接 @ 它。</>}>
        <SolFigure ui src="/products/fmclaw/v2/hero-poster.webp" w={1920} h={1080}
          alt="FMClaw™ 真实产品首页：中间是项目大脑与对话框，下方为服务、设备、数据源、视觉、环境与机器人六个感知面板"
          caption="真实产品首页。中间的对话框是问数入口；下方六个感知面板，是问数能答到现场的原因。" />
      </SolSection>

      <SolSection title="报表加一个对话框，和项目大脑，差在哪" tone="mist">
        <SolCompare
          labels={["报表加一个对话框", "FMClaw™ 项目大脑"]}
          rows={[
            { k: "数从哪来", before: "已经整理进数仓、报表的那部分数", after: "业务系统 + 门禁、停车、能耗等现场设备 + 工单，接入后通常 72 小时内可调用" },
            { k: "口径", before: "问的人自己理解；预制指标之外，往往答不了", after: "口径写在数据本体里，回答时标明按哪个口径算" },
            { k: "数据不全时", before: "容易给出一个看起来完整的数", after: "标明覆盖范围，缺口列成升级清单" },
            { k: "问完之后", before: "拿到一张表，再找人去办", after: "当场开单派人，跟到关闭，结果回到底座" },
            { k: "和报告的关系", before: "问出来的数和月报对不上，是常事", after: "报告和问数来自同一个底座、同一套口径" },
          ]}
        />
      </SolSection>

      <SolSection id="answer" title="一个可信的回答，有四个部分"
        sub={<>示例问题：「上月哪些项目停车漏收费最严重？」以下为回答结构示意，不是真实数据。</>}>
        <EvidenceChain
          label="一个可信的回答有四个部分：结论、口径、来源与覆盖、下一步"
          nodes={answer.map((a, i) => ({ t: a.meta, s: a.title, p: a.body, human: i === 3 ? "派不派单由人定" : undefined }))}
        />
        <SolFigure ui src="/solutions/ask-data-real.webp" w={1024} h={507}
          alt="FMClaw™ 智能问数真实界面：左侧项目大脑图谱，中间是对话与取数路径，右侧是自动生成的保洁服务交付与人员出勤报告（客户名已遮盖）"
          caption="真实界面，客户名已遮盖。中间先给结论，下面列出取数路径；右边是同一次问答生成的报告。" />
      </SolSection>

      <SolSection id="follow-up" title="跨系统追问：工单和停车放在一起看" tone="mist"
        sub={<>接着上面的问题再问一句。工单、停车的数据都在项目大脑里，追问不用换系统、不用重新导数。以下为回答结构示意，不是真实数据。</>}>
        <HubDiagram
          label="跨系统追问：停车放行记录和工单报修记录按岗亭对齐，分成维修、核查和未覆盖三类"
          flow="through"
          left={{ title: "两个系统的记录", items: [
            { t: "停车系统", s: "人工抬杆放行记录" },
            { t: "工单系统", s: "道闸故障报修记录" },
            { t: "未接入的车场", s: "没有数据" },
          ] }}
          hub={{ k: "FMCLAW™ 项目大脑", t: "按岗亭对齐", s: "同一时段两边都有记录的，先分开看", tags: ["岗亭", "时段", "口径"] }}
          right={{ title: "分成三类", items: [
            { t: "有故障工单", s: "开维修工单派给工程" },
            { t: "没有故障记录", s: "进入放行核查名单", human: true },
            { t: "未覆盖", s: "回答里写明，不用别处的数补" },
          ] }}
          caption="以下为回答结构示意，不是真实数据。"
        />
        <SolSteps items={followUp} />
        <SolMore>工单与停车是工具箱里的两个系统：<Link href="/products/fmclaw/connectors/workorder">物业工单系统</Link> · <Link href="/products/fmclaw/connectors/parking">停车场管理</Link>。它们怎么和你在用的系统接在一起，见 <Link href="/products/fmclaw">AI 物业经理 FMClaw™</Link>。</SolMore>
      </SolSection>

      <SolSection title="在一家百强物业集团，问数是报告之后长出来的" img={{ src: "/scene/team-review.webp", alt: "三位物业管理人员一起审阅电脑上的报告" }} split
        sub={<>这家集团最初要的是 500 多个项目每天自动送达的运营报告。数据底座扎实之后，领导开始在对话框里直接问：某个项目上月能耗怎么样、哪些项目工单异常。<b>智能问数成了他们最常用的能力</b>，虽然它当初不在需求里。</>}>
        <SolNums
          items={[
            { v: "500+", l: "在管项目，报告每天自动送达" },
            { v: "3 分钟", l: "每份报告成稿，人工投入为 0" },
            { v: "1 种", l: "同一个指标，全集团只有一种算法" },
          ]}
          note="来源：全国百强物业集团案例（应客户要求脱敏）。"
        />
        <SolFigure ui src="/solutions/ask-data-report.webp" w={868} h={356}
          alt="FMClaw™ 自动生成的运营月会报告：服务计划签到率、保洁达标率、工单数、设备疑点及三条疑点说明（演示项目）"
          caption="自动生成的月会报告（演示项目）。报告里的数和问出来的数永远一致，因为二者来自同一套口径、同一个底座。" />
        <SolMore>完整过程见 <Link href="/cases/property-group-auto-operation-report">百强物业集团：500 多个项目的运营报告每天自动送达</Link>。采购前要问清哪些事，见 <Link href="/insights/how-to-do-property-ask-data">物业智能问数怎么做</Link>。</SolMore>
      </SolSection>

      <SolSection id="owner-report" title="业主方也在用：给上级汇报楼里的情况"
        sub={<>楼宇业主和园区运营方常被问的是能耗、车场和外包服务。系统接进来后，同样一句话问出来，口径与物业公司看到的一致。</>}>
        <SolTable head={["常被问到", "数据来自"]} rows={[
          ["上个月哪栋楼能耗最高，比去年怎样", <><Link href="/products/fmclaw/connectors/building">楼宇自控与设备能耗</Link></>],
          ["车场收入有没有异常放行", <><Link href="/products/fmclaw/connectors/parking">停车场管理系统</Link></>],
          ["外包服务这周完成得怎样", <><Link href="/products/fmclaw/connectors/sensing">服务感知</Link> · <Link href="/solutions/property-service-oversight">监督与考核</Link></>],
          ["告警有没有处理完", <><Link href="/solutions/smart-building">智能体楼宇</Link></>],
        ]} />
        <SolMore>业主方的完整用法，见 <Link href="/solutions/owners">楼宇业主 · 园区运营方</Link>。</SolMore>
      </SolSection>

      <SolSection title="能问，也要管得住" tone="mist">
        <EvidenceChain
          label="问数的三条规矩：按项目隔离、权限沿用现有组织、每次问答都有记录"
          nodes={guard.map((g) => ({ t: g.title, s: g.short, p: g.body }))}
        />
        <SolAside
          meta="下一步"
          title="问数准不准，取决于数据治理；但治理不必先做完"
          body="口径打架、几套系统缺数，这些问题只有用起来才看得见。FMClaw™ 数据本体让治理和使用同时发生，不好用当场调，调整成本低。"
          href="/solutions/data-governance"
          linkText="看物业数据治理：边用边治"
        />
      </SolSection>

      <SeoFaq
        heading="关于物业智能问数，你可能想问"
        serviceName="物业智能问数"
        serviceDesc="FMClaw™ 项目大脑从物业业务系统与现场设备直接取数，回答标明口径、来源与覆盖范围，问完可直接开单派人。"
        items={[
          { q: "楼宇业主能用智能问数给上级汇报吗？", a: "能。楼宇自控、能耗、停车、服务感知这些系统接进项目大脑后，业主方可以直接问能耗同比、车场收入异常、外包服务完成情况、告警处理进度，回答带口径和来源。业主和物业公司看到的是同一份数据，汇报时不用再对数。" },
          { q: "什么是物业智能问数？", a: "物业智能问数，是让物业集团的管理者用一句自然语言直接查经营与运营数据，比如收缴率、能耗、工单异常、停车漏收费，系统从业务系统和现场设备取数作答。可信的回答应包含四部分：结论、按哪个口径算、数据来源与覆盖范围、下一步可以做什么。" },
          { q: "物业智能问数和 ChatBI、问数助手有什么区别？", a: "ChatBI 和多数问数助手是在已经整理好的数仓或预制指标上加一个对话框，预制指标之外往往答不了。FMClaw™ 项目大脑的数来自业务系统和门禁、停车、能耗等现场设备，口径写在数据本体里，回答时标明口径与覆盖范围；问完还能直接开单派人，跟到关闭。" },
          { q: "集团收缴率和项目收缴率口径不一样，问数怎么回答？", a: "不强行合成一个数。不同口径在数据本体里分别命名（如集团口径、项目口径、财务口径），回答时标明按哪个口径算、含不含历史欠费；需要全集团统一的那个口径，由集团层面确认一次，之后所有项目只有一种算法。" },
          { q: "有的系统数据不全，比如 4 套停车系统只有 1 套数据完整，问数还能用吗？", a: "能用，但不假装数据完整。先在数据完整的那套系统上把抬杆放行率算清楚，回答里写明只覆盖了哪些车场；另外几套缺什么字段、在哪些项目，列成升级清单。补齐一套，口径自动覆盖一套，不用重做。" },
          { q: "数据要先治理好，才能上智能问数吗？", a: "不用先治理完。FMClaw™ 采用先接进来用起来、边用边治理的做法，接入后通常 72 小时内可调用。问题会在使用中暴露，当场调整数据本体里的定义即可，一处改、处处生效。权限边界和项目隔离则要在第一天定好。" },
          { q: "工单、停车、设备等系统的数据，能用 AI 一起查吗？", a: "能，前提是这些系统已经接进项目大脑。接进来之后，可以在一个问题里同时用到工单和停车的记录，比如先看哪些岗亭放行异常，再看这些岗亭有没有报过道闸故障。没接入的系统，回答里写明未覆盖，不拿别处的数去补。问完可以直接开工单派人。" },
          { q: "领导问数的权限怎么控制？", a: "按项目隔离、沿用现有组织与权限：项目经理只问得到自己的项目，区域看区域，集团看全局。入口在钉钉、飞书或 FMClaw™ 首页对话框，每次问答都有记录可查。" },
        ]}
      />

      <SolEnd
        title={["带一个你最常被问的指标来，", "当场问一次"]}
        sub="收缴率、漏收费、能耗都可以。看它按哪个口径答、缺了什么、下一步怎么办。"
        cta={{ href: "/contact?intent=demo&from=solutions/ask-data-end", label: "预约问数演示" }}
        alt={<>数据要不要先治理完，见 <Link href="/solutions/data-governance">物业数据治理：边用边治</Link> · 底层能力见 <Link href="/products/fmclaw/ontology">行业数据本体与指标中心</Link> · 钉钉里问能耗的场景，见 <Link href="/scenarios/exec-query">管理层问询</Link></>}
      />
    </SolPage>
  );
}
