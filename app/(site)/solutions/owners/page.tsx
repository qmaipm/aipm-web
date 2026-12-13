import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/pageMetadata";
import JsonLd from "@/components/JsonLd";
import SeoFaq from "@/components/SeoFaq";
import { SolPage, SolHero, SolSection, SolSteps, SolCases, SolMore, SolEnd, Arrow } from "../_tpl/Sol";
import { HubDiagram } from "../_tpl/Diagrams";
import "./owners.css";

// 楼宇业主 · 园区运营方（2026-12-08 重做）。管理者口径：
// - 现有用户约 95% 是业主；业主与物业公司都会用：业主定标准、看结果、做考核与结算，物业公司用系统证明履约。
// - 读者是「觉得物业公司不好管」的业主：已经外包、不想多操心，又要体现标准化管理。页面落点：促进履约、降低管理成本。
// - 不写任何业主组织名称，统称「业主」；不站在物业公司的对立面写。数字只用 SEO-GEO §4a 白名单。
const SITE_URL = process.env.SITE_URL || "https://www.aipm.cn";
const PATH = "/solutions/owners";
const C = "/products/fmclaw/connectors";

export const metadata: Metadata = pageMetadata(PATH, {
  title: "楼宇业主与园区 AI 解决方案 · 外包物业按记录考核，已建系统接进来 | 启盟科技",
  description:
    "给楼宇业主和园区运营方：外包物业的每次服务都有记录，业主定标准、看结果、做考核和结算；楼宇自控、消防、门禁、停车等已建系统只读接入 FMClaw™，支持本地化部署。",
});

const PAINS = [
  { q: "外包出去了，服务做没做，说不清", p: "每月抽查几次，平时靠物业公司自己报。扣分时双方各执一词。", fix: "服务点位自动记录谁来过、做了多久" },
  { q: "系统建了很多套，没人天天看", p: "多数已投入运行的楼宇智控系统不能正常发挥作用，很多建成后被闲置（来源：格力公开材料，中国智能化网 2026-09-24）。", fix: "已建系统接进来，异常直接派单" },
  { q: "经营的数，要等物业公司报", p: "能耗、车场收入、维修费用，月底汇总才看到，口径还常对不上。", fix: "数据每天自己到，业主和物业看同一份" },
  { q: "领导要标准化，团队没人手", p: "业主方管物业的往往就一两个人，标准写得再细，也没精力逐条盯。", fix: "标准写进系统，日报月报自动送达" },
];

const TYPES = [
  {
    href: "/cases/gigafactory-4-vendor-cleaning", img: "/cases/guide-enterprise.jpg", alt: "企业总部大堂，行政负责人拿着平板走过开放办公区",
    t: "企业自用", who: "总部、研发中心、工厂", start: "从保洁和设备巡检的服务记录开始，多家供应商用同一把尺子。",
    res: <>超级工厂 <strong>4 家</strong>保洁供应商交付同尺衡量</>,
  },
  {
    href: "/cases/coworking-supplier-reconciliation", img: "/cases/guide-park.jpg", alt: "产业园区里两栋办公楼之间的步道，一台配送机器人在路上行驶",
    t: "产业园 · 写字楼", who: "园区运营方、写字楼业主、国资平台", start: "从已建系统接入和外包服务考核开始，再看能耗与车场。",
    res: <>共享办公 <strong>近 90 个社区</strong>用同一套标准考核</>,
  },
  {
    href: "/cases/provincial-cultural-venue-smart-building", img: "/cases/cover-cultural-venue.jpg", alt: "公共文化场馆中庭，高处是玻璃穹顶，两侧是书架",
    t: "公共场馆 · 医院 · 高校", who: "后勤保障、信息中心", start: "从已建楼宇系统接入和人工巡检部位补盲开始。",
    res: <>省级公共文化场馆 <strong>12 个</strong>已建系统、<strong>9 周</strong>上线</>,
  },
];

const SYSTEMS = [
  { t: "楼宇自控", s: "暖通、给排水、照明" },
  { t: "变配电与能耗", s: "电表、水表" },
  { t: "消防报警", s: "水压、电气火灾" },
  { t: "安防与视频", s: "告警图片" },
  { t: "门禁与访客", s: "通行记录" },
  { t: "停车场", s: "进出与收费" },
];

type Dept = { id: string; no: string; t: string; alias: string; img: string; alt: string; lede: string; gets: string[]; links: { href: string; label: string }[] };
const DEPTS: Dept[] = [
  {
    id: "fm", no: "01", t: "物业 / 设施管理部", alias: "也叫行政后勤、后勤管理处、行政部", img: "/solutions/owners-fm.webp",
    alt: "月度服务评审会上，业主方后勤负责人看着打印出来的报告，物业项目经理在对面讲解",
    lede: "定标准、看结果、做考核和结算。不用天天盯现场。",
    gets: ["每个点位的服务频次和时长，物业公司做没做够一目了然", "几家服务商分管几栋楼，设备巡检用甲方一套标准，换服务商记录接得上", "月度考核直接用记录算，结算依据双方都认"],
    links: [{ href: "/solutions/property-service-oversight", label: "物业服务监督与考核" }, { href: `${C}/space`, label: "服务标准与点位" }, { href: `${C}/equipment`, label: "设施设备管理" }],
  },
  {
    id: "it", no: "02", t: "信息化部", alias: "也叫信息中心、网络中心、智慧园区部", img: "/solutions/owners-it.webp",
    alt: "业主方信息中心的中控台前，工程师看着大屏上的楼层平面和设备系统图，同事在旁边指着其中一块屏",
    lede: "已建系统只读接入，不换设备，数据留在自己的环境里。",
    gets: ["楼宇自控、消防、门禁、停车等子系统按接口逐个接入", "原来靠人工巡检的部位，加装传感器补盲", "权限按岗位和项目分开，每次访问和操作有记录"],
    links: [{ href: "/solutions/smart-building", label: "智能体楼宇" }, { href: `${C}/building`, label: "楼宇自控与设备能耗" }, { href: "/solutions/data-governance", label: "数据治理" }],
  },
  {
    id: "asset", no: "03", t: "经营与资产管理部", alias: "也叫资产运营部、园区运营部", img: "/solutions/owners-asset.webp",
    alt: "园区运营负责人站在高层落地窗前看平板，窗外是园区的办公楼、道路和停车场",
    lede: "能耗、车场收入、运营成本每天有数，汇报不用再对数。",
    gets: ["能耗按楼栋、设备、时段做同比环比，夜间空转单独标出", "车场收入和异常放行每天列出", "一句话问数，回答带口径和来源，可直接拿去汇报"],
    links: [{ href: `${C}/parking`, label: "停车场管理系统" }, { href: `${C}/building`, label: "设备能耗" }, { href: "/solutions/ask-data", label: "智能问数" }],
  },
  {
    id: "purchase", no: "04", t: "采购与供应链部", alias: "也叫招标采购中心、采购部", img: "/solutions/owners-purchase.webp",
    alt: "采购负责人和财务同事并排核对服务合同与供应商结算单",
    lede: "按合同核量，供应商履约有记录，续约和招标有依据。",
    gets: ["合同条款变成核算规则，按服务记录自动核量", "多家供应商放在同一套标准下比较", "履约记录可以直接用于续约评估和下一轮招标"],
    links: [{ href: `${C}/contracts`, label: "合同与供应商结算" }, { href: "/solutions/vendor", label: "供应商对账" }, { href: "/solutions/subcontract", label: "供应商与分包管理" }],
  },
];

const FAQ = [
  { q: "物业已经全部外包了，业主还需要上系统吗？", a: "需要的是结果，不是多一份工作。外包之后，业主仍要定标准、做考核和结算。系统把服务记录、评分和报告自动做好，业主方一两个人就能看清物业公司做没做够，扣分和结算有依据，管理成本反而下降。" },
  { q: "业主方（甲方）怎么监督和考核外包物业公司？", a: "把监督从抽查改成看记录。服务点位有传感器，保洁、巡检、巡更做没做、谁做的、做了多久都有记录；照片由 AI 按同一标准评分并划分责任；日报、月报自动送到业主方。评分表的写法见物业服务监督与考核页。" },
  { q: "几家物业公司分管几栋楼，设备巡检怎么统一？", a: "甲方建一套巡检标准库，几家服务商用同一张巡检单，到岗率、执行率按楼、按服务商每月算出，标准和记录留在甲方平台。一家头部互联网企业的总部基地，数百个机房由 3 到 4 家物业服务商负责，就是这样做的，见客户案例。" },
  { q: "物业公司会配合吗？要不要换物业公司？", a: "不用换。物业公司用同一套系统派单、核验和整改，并用记录证明自己履约。服务做到位的物业公司，扣分和结算的争议会少很多。" },
  { q: "已经建好的智慧楼宇，能直接加 AI 吗？", a: "能，而且不用换系统。楼宇自控、消防、安防、门禁、停车、变配电等已建子系统只读接入 FMClaw™。原来靠人工巡检的部位加装传感器补盲。一座省级公共文化场馆接入 12 个已建系统，9 周完成上线。" },
  { q: "楼宇自控、能耗系统是不同厂家的，能接到一起吗？", a: "能。边缘服务器上的连接器按接口逐个读取各子系统数据，不改原系统配置。上面提到的省级公共文化场馆，12 个已建系统来自 9 家以上厂商。" },
  { q: "数据存在哪里，会不会外传？", a: "支持本地化部署，数据留在业主方指定的环境里。按岗位和项目授权，物业公司、业主各部门各看各的范围；每次访问和操作都有记录。" },
  { q: "业主方要投入多少人力？", a: "上线时主要是信息化部门开放接口、配合数据授权和安全评审，接入与调试由启盟的工程师完成。数据授权、接口与安全条件具备后，原则上 72 小时内完成必要数据接入与可用性验证。日常使用时，业主方主要看日报月报和确认考核。" },
  { q: "业主怎么采购，多少钱？", a: "软件按模块开通，个人版免费开始，项目团队版 19,800 元起；数据接入、IoT 硬件和上线服务按项目报价，详见价格页。新建楼宇或改造项目，也可以由智慧楼宇集成商带着 FMClaw™ 一起投标。" },
  { q: "不想买软件，只想把物业服务外包，可以吗？", a: "可以。启盟另有 AI 物业服务，保洁、设施设备、安保、客服按工种外包，也可以整体委托管理。详见 AI 物业服务页。" },
];

const LD = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "启盟科技", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "智能体解决方案", item: `${SITE_URL}/solutions` },
    { "@type": "ListItem", position: 3, name: "楼宇业主 · 园区运营方", item: `${SITE_URL}${PATH}` },
  ],
};

export default function Page() {
  return (
    <SolPage>
      <JsonLd data={LD} />
      <SolHero
        crumb="楼宇业主 · 园区运营方"
        title={["物业外包出去，", "服务做得怎样自己看得见"]}
        lead={<>外包服务每次都有记录，楼里已建的系统也接进 FMClaw™。<b>业主定标准、看结果、做考核和结算，物业公司用同一份记录证明履约。</b></>}
        cta={{ href: "/contact?intent=demo&from=owners", label: "预约方案沟通" }}
        secondary={{ href: "#depts", label: "按部门看" }}
        proof={["外包服务按记录考核", "已建系统只读接入", "支持本地化部署"]}
        image={{ src: "/solutions/owners-hero.webp", alt: "写字楼中控机房外，两位业主方管理人员一起看平板上的楼宇数据（场景示意）" }}
      />

      <SolSection id="pains" title="业主常说的四句话"
        img={{ src: "/solutions/owners-pains.webp", alt: "业主方行政后勤负责人独自坐在窗边，面前是一摞月度服务报告和检查表，手里拿着手机（场景示意）" }}
        sub="物业外包了，系统也建了，事情还是落在业主方那一两个人身上。">
        <ul className="ow-pains">
          {PAINS.map((x) => (
            <li key={x.q}><q>{x.q}</q><p>{x.p}</p><span className="fix">{x.fix}</span></li>
          ))}
        </ul>
      </SolSection>

      <SolSection id="types" title="三类业主，常见的起点" tone="mist"
        sub="楼的用途不同，先做的事也不同。三类都已有在用的项目。">
        <ul className="ow-types">
          {TYPES.map((x) => (
            <li key={x.t}>
              <a href={x.href}>
                <span className="m"><img src={x.img} alt={x.alt} loading="lazy" width={1024} height={640} /></span>
                <span className="b">
                  <b>{x.t}</b>
                  <span className="who">{x.who}</span>
                  <span className="start"><em>常见起点</em>{x.start}</span>
                  <span className="res">{x.res}</span>
                  <span className="go">看案例 <Arrow s={12} /></span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </SolSection>

      <SolSection id="systems" title="已建系统接进来，不换设备"
        sub={<>原厂商、原系统继续运行。数据接进行业数据本体后，按部门分别使用。完整做法见 <Link href="/solutions/smart-building">智能体楼宇</Link>。</>}>
        <HubDiagram
          flow="through"
          label="楼宇已建系统接入 FMClaw 行业数据本体，再分给业主方四个部门使用"
          left={{ title: "已建系统 · 只读接入", items: SYSTEMS }}
          right={{ title: "业主方部门", items: DEPTS.map((d) => ({ t: d.t, s: d.lede.split("，")[0], href: `#${d.id}` })) }}
          hub={{ k: "FMCLAW™", t: "行业数据本体", s: "设备、空间、服务与合同统一成一套业务事实", tags: ["告警", "能耗", "通行", "服务记录"] }}
          caption="示意：左侧为常见已建系统，按项目实际接入；没有数据的部位加装传感器补盲。"
        />
      </SolSection>

      <SolSection id="depts" title="四个部门，各拿到什么" tone="mist"
        sub="不同单位叫法不同，每段下面注明了常见别名。">
        <div className="ow-depts">
          {DEPTS.map((d) => (
            <article className="ow-dept" id={d.id} key={d.id}>
              <figure className="ow-dept__img">
                <img src={d.img} alt={d.alt} loading="lazy" width={1600} height={1200} />
                <figcaption>场景示意</figcaption>
              </figure>
              <div>
                <span className="ow-dept__no">{d.no}</span>
                <h3>{d.t}</h3>
                <p className="alias">{d.alias}</p>
                <p className="lede">{d.lede}</p>
                <ul>{d.gets.map((g) => <li key={g}>{g}</li>)}</ul>
                <p className="links">{d.links.map((l) => <Link key={l.href + l.label} href={l.href}>{l.label} <Arrow s={11} /></Link>)}</p>
              </div>
            </article>
          ))}
        </div>
      </SolSection>

      <SolSection id="together" title="业主和物业公司，用的是同一份记录"
        sub="业主不用多操心，物业公司也不用另外做材料。琥珀色是业主做决定的地方。">
        <HubDiagram
          label="业主与物业公司共用同一份服务记录：业主定标准、看结果、做考核和结算，物业公司按标准干活并用记录证明履约"
          left={{ title: "业主", items: [
            { t: "定标准", s: "点位、频次、验收口径", human: true },
            { t: "看结果", s: "日报、月报自动送达" },
            { t: "做考核", s: "扣分有照片和时长", human: true },
            { t: "结算", s: "按合同和记录核量", human: true },
          ] }}
          right={{ title: "物业公司", items: [
            { t: "按标准派单", s: "漏做自动提醒" },
            { t: "每次服务有记录", s: "谁、何时、做了多久" },
            { t: "问题按时整改", s: "整改结果回到记录" },
            { t: "用记录证明履约", s: "不用另做汇报材料" },
          ] }}
          hub={{ k: "FMCLAW™", t: "同一份服务记录", s: "来自点位传感器、智能工牌和现场照片，修改有记录", tags: ["服务频次", "停留时长", "照片评分", "整改"] }}
          caption={<>考核的具体做法见 <Link href="/solutions/property-service-oversight">物业服务监督与考核</Link>；物业公司的用法见 <Link href="/solutions/property-companies">物业公司 · 设施服务商</Link>。</>}
        />
      </SolSection>

      <SolSection id="start" title="从接入到每天用上" tone="mist" split
        img={{ src: "/solutions/owners-start.webp", alt: "弱电机房里，部署工程师在机柜上接入边缘服务器，业主方信息化同事拿着笔记本查看接入状态（场景示意）" }}
        sub="不重建，只接入和补点。省级公共文化场馆整馆 9 周完成上线。">
        <SolSteps items={[
          { meta: "第一步", title: "盘点现状", body: "列出楼里已建的系统、外包合同和现在的考核表。" },
          { meta: "第二步", title: "只读接入", body: "条件具备后，原则上 72 小时内完成必要数据接入与可用性验证。" },
          { meta: "第三步", title: "补上盲点", body: "靠人工巡检的部位加装传感器，服务点位部署感知。" },
          { meta: "第四步", title: "写进标准与考核", body: "服务标准、告警规则、考核项写进系统，业主确认。" },
          { meta: "第五步", title: "每天自己到", body: "日报、月报自动送达，异常直接派到物业公司。" },
        ]} />
      </SolSection>

      <SolSection id="security" title="数据与安全"
        sub="信息化部门最常问的四件事。数据只读进来，按岗位分给各方看。">
        <HubDiagram
          label="数据与安全：已建系统只读接入本地部署的 FMClaw，业主各部门和物业公司按岗位授权查看，每次操作有记录"
          flow="through"
          left={{ title: "已建系统 · 只读", items: [
            { t: "楼宇自控与能耗", s: "不改控制逻辑" },
            { t: "消防、安防、门禁", s: "原厂商继续运行" },
            { t: "停车与访客", s: "不下发配置" },
          ] }}
          hub={{ k: "FMCLAW™ · 本地化部署", t: "数据留在业主环境", s: "每次访问、修改和人工接管都有记录", tags: ["只读", "按岗位授权", "可审计"] }}
          right={{ title: "按岗位授权", items: [
            { t: "业主信息化部", s: "管接入与权限", human: true },
            { t: "业主后勤与经营", s: "看结果、做考核" },
            { t: "物业公司", s: "只看自己的服务范围" },
          ] }}
        />
        <dl className="ow-assure">
          <div><dt>本地化部署</dt><dd>数据留在业主方指定的环境里。</dd></div>
          <div><dt>只读接入</dt><dd>读取已建系统数据，不改原系统配置。</dd></div>
          <div><dt>按岗位授权</dt><dd>业主各部门、物业公司各看各的范围。</dd></div>
          <div><dt>操作有记录</dt><dd>每次访问、修改和人工接管都能查到。</dd></div>
        </dl>
      </SolSection>

      <SolSection id="case" title="在用的项目" tone="mist">
        <article className="ow-feature">
          <figure className="ow-feature__img"><img src="/cases/cover-cultural-venue.jpg" alt="省级公共文化场馆的中庭与书架" loading="lazy" width={1264} height={711} /></figure>
          <div className="ow-feature__b">
            <span className="k">公共场馆 · 信息化部与后勤保障</span>
            <h3>省级公共文化场馆：不换系统，出了问题自动派人</h3>
            <p>已建系统来自多家厂商，原来各看各的屏。现在只读接入一个平台，人工巡检部位加装传感器补盲，超标自动派单，数据恢复才关单。</p>
            <dl className="ow-feature__nums">
              <div><dt>12 个</dt><dd>已建系统只读接入</dd></div>
              <div><dt>9 家以上</dt><dd>系统厂商</dd></div>
              <div><dt>9 周</dt><dd>整馆完成上线</dd></div>
            </dl>
            <Link className="go" href="/cases/provincial-cultural-venue-smart-building">看完整案例 <Arrow s={13} /></Link>
          </div>
        </article>
        <SolCases items={[
          { scene: "华东某城市园区 · 政企共建", result: <>月综合服务成本 <b>¥34.1 万 → ¥23.8 万</b>，稳定运行至今</>, href: "/cobuild", img: "/cobuild/park.jpg" },
          { scene: "全球化共享办公企业 · 设施管理部", result: <><b>近 90 个社区</b>、10 多家供应商用同一套标准考核</>, href: "/cases/coworking-supplier-reconciliation" },
          { scene: "上海某新能源汽车超级工厂 · 行政后勤", result: <><b>4 家</b>保洁供应商交付同尺衡量</>, href: "/cases/gigafactory-4-vendor-cleaning" },
        ]} />
        <SolMore>只想把物业服务交出去？看 <Link href="/ai-service">AI 物业服务</Link>。行政后勤圈的交流见 <Link href="/news/admin-summit-2025">第八届行政峰会</Link>。</SolMore>
      </SolSection>

      <SeoFaq heading="楼宇业主用 AI，常被问到的问题" serviceName="楼宇业主与园区 AI 解决方案"
        serviceDesc="面向楼宇业主与园区运营方：外包物业服务按记录考核，业主定标准、看结果、做考核和结算；已建楼宇系统只读接入 FMClaw 行业数据本体，支持本地化部署。"
        items={FAQ} />

      <SolEnd
        title={["带上现在的考核表和系统清单，", "先看一个项目"]}
        sub="从一类外包服务或一个已建系统开始。"
        cta={{ href: "/contact?intent=demo&from=owners", label: "预约方案沟通" }}
        alt={<>怎么考核外包物业，见 <Link href="/solutions/property-service-oversight">物业服务监督与考核</Link> · 带着 FMClaw™ 投标的集成商，见 <Link href="/partners/smart-building">智能体楼宇伙伴</Link></>}
      />
    </SolPage>
  );
}
