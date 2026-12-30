import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/pageMetadata";
import SeoFaq from "@/components/SeoFaq";
import JsonLd from "@/components/JsonLd";
import { SolPage, SolHero, SolDefine, SolSection, SolCompare, SolSteps, SolCols, SolNums, SolCases, SolAside, SolMore, SolEnd } from "../_tpl/Sol";
import "./smart-building.css";

// 智能体楼宇 · Agentic Building（2026-12-07 上线，2026-12-08 改名：「智慧楼宇 AI 改造」让决策者先想到弱电工程）。
// 人看层用「智能体楼宇」；搜索层保留「智慧楼宇」（title 后半、FAQ、研究文章）。网址不变。
// 原注：验收与读者定义见 docs/GEO-1207-SMART-BUILDING-ACCEPTANCE.md。
// 主读者：楼宇业主 / 甲方的信息化部门、设施运维部门、标准化（SOP）部门。集成商请走 /partners/smart-building。
// 渠道口径：不写价格对比与「唯一」；「马上可交付 / 最快」配可核验事实（已运行项目、72 小时带前提、9 周上线）。
export const metadata: Metadata = pageMetadata("/solutions/smart-building", {
  title: "智能体楼宇 · 已建的智慧楼宇交给智能体运营 | 启盟科技",
  description:
    "智能体楼宇（Agentic Building）：智慧楼宇建好的是系统，智能体楼宇管的是每天的运营。已建子系统只读接入，不换设备、不立新工程，智能体派单、复核、关单。省级公共文化场馆 12 个系统 9 周上线。",
});

const layers = [
  {
    t: "应用层", o: "新增 · 楼里每天用的",
    d: "管理者和一线看到的是结果：哪里超标、派给了谁、处理到哪一步。",
    chips: ["全楼设备监控", "报警处置", "巡检与工单", "智能问数", "数据报表", "远程控制"], isNew: true,
  },
  {
    t: "FMClaw™ 平台层", o: "新增 · 启盟提供",
    d: "数据本体把楼里的人、空间、设备和规则统一成一套业务事实；项目大脑做判断，智能体集群按工作流把业务跑完。",
    chips: ["行业模型", "数据本体", "项目大脑", "工作流引擎", "智能体集群"], isNew: true,
  },
  {
    t: "接入层", o: "新增 · 只读接入",
    d: "边缘服务器上的连接器读取各子系统数据，不改原系统配置。没有数据的部位，加装传感器补上。",
    chips: ["边缘服务器", "连接器", "4G 传感器补盲"], add: "4G 传感器补盲", isNew: true,
  },
  {
    t: "已建子系统", o: "已建 · 保持不动",
    d: "原厂商、原系统继续运行，已花的投资继续用。",
    chips: ["楼宇自控", "变配电", "给排水", "空调与恒温恒湿", "消防报警", "视频监控", "门禁一卡通", "停车场", "电梯", "机房动环"],
  },
];

const types = [
  { title: "新建楼宇：招标已写明智能体、大模型", body: "需要一套能写进方案、能现场演示、中标后能按期交付的 AI 部分，而不是一份概念方案。" },
  { title: "存量楼宇：系统建了很多套，各看各的屏", body: "子系统都在运行，数据沉在里面没人用；告警靠人盯，巡检靠人跑。要的是不推翻、把已建的用起来。" },
];

const depts = [
  { title: "信息化 / IT 部门", body: "要建智能体、接大模型：平台、权限、审计和本地化部署一次到位，之后的新场景用自然语言配置工作流。" },
  { title: "设施运维部门", body: "超标自动派单到人，数据恢复才关单；视频告警先由 AI 复核再派人，少跑空趟。" },
  { title: "标准化 / SOP 部门", body: "巡检标准和处置流程写进工作流，每一步谁做、多久做完都有记录，可以直接用来考核。" },
];

const steps = [
  { meta: "第一步", title: "接进来", body: "已建子系统只读接入，不改原系统配置。厂商多也没关系，按接口逐个接。" },
  { meta: "第二步", title: "补盲点", body: "原来靠人工巡检的部位，如消防水压、电气火灾、机房温湿度、水浸，加装 4G 传感器直接上报。" },
  { meta: "第三步", title: "管起来", body: "告警进工作流：派单到人、复核、关单、考核。同一套规则覆盖全楼，处理过程可追溯。" },
];

const SITE_URL = process.env.SITE_URL || "https://www.aipm.cn";
const LD = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "启盟科技", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "智能体解决方案", item: `${SITE_URL}/solutions` },
    { "@type": "ListItem", position: 3, name: "智能体楼宇", item: `${SITE_URL}/solutions/smart-building` },
  ],
};

export default function SmartBuildingPage() {
  return (
    <SolPage>
      <JsonLd data={LD} />
      <SolHero
        crumb="智能体楼宇 · Agentic Building"
        title={["已建的楼，", "交给智能体运营"]}
        lead={<>智慧楼宇建好的是系统，每天的告警、派单、复核还靠人盯。智能体楼宇接手这部分运营：不换系统、不动设备，也不用再立一个工程项目。<b>已在客户项目运行，马上可交付。</b></>}
        cta={{ href: "/contact?intent=demo&from=smart-building", label: "预约智能体楼宇沟通" }}
        secondary={{ href: "#case", label: "看省级公共文化场馆案例" }}
        proof={["不换系统、不动设备", "条件具备后约 72 小时可调用", "整馆 9 周完成上线"]}
        image={{ src: "/solutions/smart-building-hero.jpg", alt: "文化场馆运维办公室里，一位工程师指着大屏上的楼层设备分布图向管理者讲解，窗外是图书馆中庭（场景示意）" }}
      />

      <SolDefine term="智能体楼宇是什么">
        智能体楼宇（Agentic Building），是把已建的楼交给智能体运营。楼宇自控、消防、安防、门禁、停车、变配电等系统只读接入，<b>数据本体和项目大脑统一理解全楼，智能体把告警、派单、复核、考核每天跑完</b>，关键操作由人确认。原系统不替换，也不新立弱电工程。
      </SolDefine>

      <SolSection id="vs" title="智慧楼宇和智能体楼宇，差在哪"
        sub="一个在建设期，一个在运营期。前者是后者的基础，不冲突。">
        <SolCompare labels={["智慧楼宇", "智能体楼宇"]} rows={[
          { k: "阶段", before: "建设期，楼盖好时一起交付", after: "运营期，楼每天开着就在干活" },
          { k: "交付物", before: "楼宇自控、消防、安防、门禁等系统", after: "每天处理完的告警、工单和复核记录" },
          { k: "谁来盯", before: "值班人员看屏，发现了再打电话", after: "智能体先判断、派单、跟进，人只做确认" },
          { k: "怎么立项", before: "弱电工程，设计、招标、施工", after: "运营服务，按接入范围和模块开通" },
          { k: "怎么验收", before: "系统能开、点位能亮", after: "告警有人接、问题有下文、过程能考核" },
        ]} />
        <SolMore>更完整的解释，见 <Link href="/insights/what-is-building-ai">智能体楼宇和智慧楼宇有什么区别</Link>。</SolMore>
      </SolSection>

      <SolSection title="两类楼，来找的是同一件事" img={{ src: "/solutions/smart-building-two.webp", alt: "广场上，业主方负责人和集成商工程师一起走过，左边是新落成的写字楼，右边是已运行多年的办公楼（场景示意）" }} sub="新建的要能交付的 AI，存量的要把已建的用起来。落到楼里，都是告警有人接、问题有下文。">
        <SolCols items={types} />
      </SolSection>

      <SolSection id="arch" title="四层结构，已建的不动，新增 AI 这一层" tone="mist"
        sub={<>现场层是楼里原有的投资，保持不动。启盟提供中间两层，应用层是楼里每天用的界面。产品细节见 <Link href="/products/fmclaw/ontology">行业数据本体</Link> 与 <Link href="/products/fmclaw/connectors/building">楼宇自控连接器</Link>。</>}>
        <ol className="sbx-stack" aria-label="智能体楼宇四层结构，自上而下：应用层、FMClaw 平台层、接入层、已建子系统">
          {layers.map((l) => (
            <li key={l.t} className={`sbx-layer${l.isNew ? " is-new" : ""}`}>
              <div className="h"><span className="t">{l.t}</span><span className="o">{l.o}</span></div>
              <div className="b">
                <p className="d">{l.d}</p>
                <ul className="sbx-chips">{l.chips.map((c) => <li key={c} className={c === l.add ? "is-add" : undefined}>{c}</li>)}</ul>
              </div>
            </li>
          ))}
        </ol>
        <p className="sbx-legend"><span><i className="n" />新增部分</span><span><i />已建，保持不动</span><span><i className="a" />按需加装</span></p>
      </SolSection>

      <SolSection title="一栋楼，三个部门各用各的" img={{ src: "/scene/park-lowvolt.webp", alt: "两位工程师在弱电机房对照系统图纸" }}>
        <SolCols items={depts} />
        <SolMore>按业主方部门看：<Link href="/solutions/owners#it">信息化部</Link> · <Link href="/solutions/owners#fm">物业 / 设施管理部</Link> · <Link href="/solutions/owners#asset">经营与资产管理部</Link>。外包物业怎么考核，见 <Link href="/solutions/property-service-oversight">物业服务监督与考核</Link>。</SolMore>
      </SolSection>

      <SolSection id="steps" title="三步上线，接进来、补盲点、管起来" tone="mist" split
        img={{ src: "/cases/cultural-venue-sensor.jpg", alt: "设备机房里，工程师在消防水压表旁的管道上安装一个小型无线传感器（场景还原）" }}
        sub="快的原因很简单：不重建，只接入和补点。厂商再多，也是逐个只读接入。">
        <SolSteps items={steps} />
      </SolSection>

      <SolSection id="case" title="省级公共文化场馆，12 个系统 9 周上线"
        sub="已签约、已上线。12 个已建系统来自 9 家以上厂商，原来各看各的；现在一屏看全馆，超标自动派单到人。">
        <SolNums cols={3} items={[
          { v: "12 个", l: "已建系统只读接入" },
          { v: "9 家以上", l: "原系统厂商" },
          { v: "9 周", l: "完成上线" },
        ]} />
        <div style={{ marginTop: 40 }}>
          <SolCases items={[{ scene: "省级公共文化场馆 · 智能体楼宇", result: <>超标自动派单，<b>数据恢复才关单</b>；视频告警先由 AI 复核再派人</>, href: "/cases/provincial-cultural-venue-smart-building" }]} />
        </div>
        <SolAside
          meta="怎么采购"
          title="可以直接找启盟，也可以经当地集成伙伴"
          body="楼宇项目通常由集成商或弱电总包实施。启盟与伙伴联合交付，按接入范围和模块报价。"
          href="/partners/smart-building"
          linkText="集成商与设计院，看智能体楼宇伙伴"
        />
        <SolMore>延伸阅读：<Link href="/insights/smart-building-systems-list">智慧楼宇包括哪些系统</Link> · <Link href="/insights/ibms-bms-bas-difference">IBMS、BMS、BAS 有什么区别</Link> · <Link href="/insights/smart-building-ai-retrofit-plan">方案的五个步骤</Link> · <Link href="/insights/how-to-choose-building-ai-vendor">选供应商先看四件事</Link> · <Link href="/insights/building-alarm-auto-dispatch">告警自动派单与关单标准</Link> · <Link href="/insights/smart-building-tender-ai-clauses">招标里的智能体条款</Link> · <Link href="/insights/ibms-multi-vendor-building-ai">已有 IBMS 还要上智能体吗</Link> · <Link href="/insights/smart-building-operations-ai">建好以后按日、周、月怎么用 AI</Link> · <Link href="/insights/public-building-smart-operations">公共建筑智慧运维的三个特殊处</Link> · <Link href="/insights/llm-for-building-operations">楼宇运维能用大模型吗</Link> · <Link href="/insights/why-building-automation-systems-sit-idle">楼宇自控系统为什么常常闲置</Link> · <Link href="/products/iot">AIoT 感知</Link> · <Link href="/solutions/data-governance">物业数据治理：边用边治</Link>。</SolMore>
      </SolSection>

      <SeoFaq
        heading="关于智能体楼宇，你可能想问"
        serviceName="智能体楼宇（Agentic Building）"
        serviceDesc="把已建的智慧楼宇交给智能体运营：只读接入已建系统、加装传感器补盲，由行业数据本体与项目大脑统一治理数据，智能体自动派单、复核、关单与考核。"
        items={[
          { q: "智能体楼宇和智慧楼宇有什么区别？", a: "阶段和交付物不同。智慧楼宇是建设期的工程，交付的是楼宇自控、消防、安防、门禁、停车等系统。智能体楼宇（Agentic Building）是运营期的做法，交付的是每天处理完的告警、工单和复核记录。它建在已建系统之上，不换系统、不动设备，也不用再立一个弱电工程。" },
          { q: "已建的智慧楼宇交给智能体运营，要换掉原来的系统吗？", a: "不用。楼宇自控、消防、安防、门禁、停车、变配电等已建子系统保持原样运行，FMClaw™ 通过边缘服务器上的连接器只读接入，不改原系统配置，原厂商和原维保关系不变。新增的是接入层、平台层和应用层。" },
          { q: "智慧楼宇系统包括哪些子系统，能接哪些？", a: "常见的有楼宇自控、变配电、给排水、空调与恒温恒湿、消防报警、视频监控、门禁一卡通、停车场、访客、电梯、机房动环等。省级公共文化场馆项目接入了 12 个已建系统，来自 9 家以上厂商。具体能接哪些，以现场接口和数据授权为准，评估时逐个确认。" },
          { q: "和 IBMS 集成管理平台有什么区别？", a: "IBMS 把各子系统的数据汇到一个界面，解决的是看得见；智能体楼宇接着解决看见之后的事：超标派给谁、处理完没有、数据恢复了没有、过程能不能考核。已有 IBMS 的楼，可以把它当作一个数据来源接进来，不必替换。" },
          { q: "已建智慧楼宇接入智能体，多久能上线？", a: "能用起来的部分按天算：数据授权、接口与安全条件具备后，原则上 72 小时内完成必要数据接入与可用性验证。整楼上线看系统数量和补点范围，省级公共文化场馆接入 12 个系统并加装传感器补盲，用了 9 周。" },
          { q: "新建楼宇招标要求智能体、大模型，怎么做？", a: "把 FMClaw™ 作为项目的 AI 部分写进方案：四层结构、可演示环境和已运行案例都现成。楼宇项目通常由集成商或弱电总包牵头，启盟作为 AI 部分联合应标和交付；甲方也可以直接与启盟沟通技术要求。" },
          { q: "数据安全怎么保证？", a: "接入是只读的，不向原系统下发配置。平台支持本地化部署，谁能看哪些数据、智能体能做哪些操作，按组织架构设定权限，关键操作先经人批准，全程有记录可查。" },
          { q: "怎么采购，怎么报价？", a: "按接入范围和功能模块报价。可以直接与启盟签约，也可以经当地的集成伙伴采购，由伙伴负责现场工程、启盟负责 AI 部分，双方联合交付。" },
        ]}
      />

      <SolEnd
        title={["带一份楼里的系统清单来，", "看哪些能先用起来"]}
        sub="有哪些子系统、哪家厂商、哪些部位还靠人巡检，列出来就够。"
        cta={{ href: "/contact?intent=demo&from=smart-building", label: "预约智能体楼宇沟通" }}
        alt={<>按系统看：<Link href="/products/fmclaw/connectors/building">楼宇自控与能耗</Link> · <Link href="/products/fmclaw/connectors/access">门禁</Link> · <Link href="/products/fmclaw/connectors/parking">停车</Link> · 集成商与设计院见 <Link href="/partners/smart-building">智能体楼宇伙伴</Link> · 落地案例见 <Link href="/cases/provincial-cultural-venue-smart-building">省级公共文化场馆</Link></>}
      />
    </SolPage>
  );
}
