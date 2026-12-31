import type { Metadata } from "next";
import Link from "next/link";
import "./home.css";
import "./home-2610.css";
import "./home-sb.css";
import "./home-org.css";
import VisionStage from "./VisionStage";
import MoatStats from "./MoatStats";
import { getArticle } from "./insights/articles";
import { pageMetadata } from "@/lib/pageMetadata";
import { FMCLAW_URL } from "@/lib/nav";
import SeoFaq from "@/components/SeoFaq";

import Scene from "@/components/Scene";
// 标题/描述与根布局一致；单独声明是为了首页也有指向自身的 canonical 与 og:url
export const metadata = pageMetadata("/", {
  title: "启盟科技 FMClaw™｜AI 物业管理系统 · 智能体楼宇",
  description:
    "启盟科技自研 AI 物业管理系统 FMClaw™，用行业数据本体接通物业与楼宇的已建系统，智能体处理巡检、工单、品质和结算。覆盖物业公司运营、业主监督考核和智能体楼宇，100+ 企业客户在用。",
  openGraph: {
    // 品牌分享图：源文件 scripts/og/og-home.html，用 Playwright 1200×630 截图生成
    images: [{ url: "/og/og-home.png", width: 1200, height: 630, alt: "启盟科技 Stalliance × FMClaw™ — 让智能，走进物理世界" }],
  },
});

const ArrowR = ({ s = 15 }: { s?: number }) => (
  <svg className="ar" width={s} height={s} viewBox="0 0 16 16">
    <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const ArrowD = ({ s = 15 }: { s?: number }) => (
  <svg className="ar" width={s} height={s} viewBox="0 0 16 16">
    <path d="M8 3v10M4 9l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// 首页展示的三篇行业研究（全部为已发布的真实文章页）:
// 一篇定义型（物理 AI、GEO 高频查询词） + 一篇方法论 + 一篇 FDE，主题不重复
// 2026-10-12：核心组两篇清单页进首页（1012 诊断：此前只有 /insights 一处入链）
const RESEARCH_SLUGS = ["ai-property-products-in-china", "ai-property-products-in-production", "what-is-physical-ai"] as const;

export default function Home() {
  const research = RESEARCH_SLUGS.map((s) => getArticle(s));
  return (
    <main className="solhome">
      {/* ① HERO — 公司级开场：左文案，右侧为城市实景直接露出（参照 Palantir / Sierra 的摄影 hero）。
          2026-09 视觉收敛：撤掉演示仪表盘与漂浮图标（HeroAgentShowcase 保留在仓库，不再在首屏引用），
          首屏只留一句话、一张真实照片。 */}
      <section className="h-hero h-hero--photo">
        <div className="h-hero-bg" aria-hidden="true" />
        <div className="wrap h-hero-top">
          <div className="h-hero-cols">
            <div>
              <Link href="/solutions/smart-building" className="h-flash reveal"><em>智能体楼宇</em>已建的楼，交给智能体运营 <ArrowR s={13} /></Link>
              <p className="h-kicker reveal">楼宇与设施管理的 AI 操作系统</p>
              <h1 className="reveal">让 AI 真正在<br />楼宇与设施管理里<span className="nb">干活</span></h1>
              <p className="h-note reveal">
                不是再加一个工具，而是把巡检、工单、客服、品质、结算等运营工作，一件件交给 AI。
              </p>
              <p className="h-note sub reveal">
                FMClaw™ 连接模型、数据、系统、IoT 和机器人，已经在真实楼宇与设施管理项目中部署运行。
              </p>
              <div className="cta-row reveal">
                <Link href="/#product" className="btn btn-primary">看一条流程怎么自己跑完 <ArrowD /></Link>
                <Link href="/workshop" className="btn btn-ghost">从一个真实问题开始 <ArrowR /></Link>
              </div>
              <p className="h-deployed reveal">
                已在 <b>100+</b> 家企业、<b>3000 万㎡</b> 项目中运行
              </p>
            </div>
          </div>
        </div>

        {/* 信任条：客户 logo 收进首屏底沿（参照 Harvey 首屏内 logo 墙做法） */}
        <div className="h-clients">
          <div className="wrap">
            <p className="h-clients-title reveal">服务过的企业与项目</p>
            <div className="h-clients-wall reveal">
              <div className="cell lg-tesla"><img src="/images/clients/tesla.svg" alt="特斯拉 Tesla" loading="lazy" /></div>
              <div className="cell lg-siemens"><img src="/images/clients/siemens.svg" alt="西门子 Siemens" loading="lazy" /></div>
              <div className="cell lg-tencent"><img src="/images/clients/tencent.svg" alt="腾讯 Tencent" loading="lazy" /></div>
              <div className="cell lg-sf"><img src="/images/clients/sf.svg" alt="顺丰速运 SF Express" loading="lazy" /></div>
            </div>
          </div>
        </div>
      </section>

      {/* ② 愿景 · 全页唯一深色段（2026-12-07 三步走；同日按 wording 审计重写）。
          分层：这里是人看层，章节标题是判断短句，正文每章 ≤60 字、不堆关键词；画布里的字是纯视觉标签（爬虫读不到）。
          GEO 层放在页尾 FAQ「智能体楼宇、AI 智能体和机器人是什么关系」：定义句、完整系统清单、本地化部署都写在那里。
          口径对齐 /products/fmclaw/ontology：项目大脑 = 行业数据本体 + 行业模型，不写「经验沉淀成项目大脑」。 */}
      <VisionStage
        en="Make intelligence ambient in the physical world"
        zh={<><span className="nb">让智能，</span><span className="nb">走进物理世界</span></>}
        note={<>从一栋楼开始：先接通楼里的系统，再让智能体办事，最后让机器人上岗。</>}
        chapters={[
          { no: "01 楼宇", title: "接通楼里已有的系统", body: <>暖通、安防、门禁、能耗这些已建系统，和以后新增的设备，统一接进 FMClaw™ 行业数据本体。人工巡检的盲区，加装传感器补上。</>, link: <><Link href="/solutions/smart-building">智能体楼宇 <ArrowR s={13} /></Link><Link href="/products/iot">IoT 物理世界感知 <ArrowR s={13} /></Link></> },
          { no: "02 智能体", title: "智能体把事情办完", body: <>数据接通后，智能体接手物业服务、设备运维和产业与用户服务。从发现问题到复核都有记录，人只做判断。</>, link: <Link href="/products/fmclaw">FMClaw™ 智能体平台 <ArrowR s={13} /></Link> },
          { no: "03 机器人", title: "项目大脑指挥机器人", body: <>项目大脑掌握每个空间、每台设备的状态和规则。机器人和具身智能接进来，就知道该去哪、做什么、做到什么算完。</>, link: <Link href="/products/robots">机器人与智能装备 <ArrowR s={13} /></Link> },
        ]}
        close="三步共用一个 FMClaw™ 行业数据本体，后一步不用重新接数据。"
        film={
          <Link className="h-mission-film" href="/company/master-plan">
            <span className="h-mission-film__play" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg></span>
            <span><b>观看愿景片：启盟的秘密蓝图</b><em>5 分钟 · 让智能走进物理世界的六步</em></span>
          </Link>
        }
      />

      {/* ②½ 智能体楼宇 · Agentic Building（2026-12-07，明年主方向；12-08 由「智慧楼宇 AI 改造」改名）。浅色段，放在愿景之后：愿景讲「智能走进物理世界」，这里讲「现在就能交付的是哪件事」。
          案例厚度来自已发布案例（数字均在 SEO-GEO §4a 白名单）；传感器补点不写数量（管理者口径）。不写价格、不写「唯一」。 */}
      <section className="h-band" id="smart-building">
        <div className="wrap">
          <div className="h-sechead">
            <span className="sb-eyebrow reveal">智能体楼宇 · Agentic Building</span>
            <h2 className="h-h2 reveal"><span className="nb">已建的楼，</span><span className="nb">交给智能体运营</span></h2>
            <p className="h-sub reveal">
              智慧楼宇建好的是系统，智能体楼宇管的是每天的运营。不换系统、不动设备，也不用再立一个工程项目。<b>数据本体把楼里的人、空间、设备和规则统一起来，项目大脑做判断，智能体把告警、派单、复核一路跟到结果。</b>
            </p>
          </div>

          <div className="sb-feature reveal">
            <figure className="sb-photo">
              <img src="/home/smart-building-venue.webp" alt="黄昏时的公共文化场馆，玻璃幕墙后是亮着灯的多层书架，广场地面映着灯光（场景示意）" loading="lazy" width={1600} height={1207} />
            </figure>
            <Link href="/cases/provincial-cultural-venue-smart-building" className="sb-case">
              <span className="k"><span>已上线项目 · 省级公共文化场馆</span><span className="live"><i />已签约上线</span></span>
              <h3><span className="nb">12 个已建系统接进一个平台，</span><span className="nb">出了问题自动派人</span></h3>
              <p>供配电、恒温恒湿、消防、电梯、门禁、视频监控等系统来自不同厂商，原来各看各的屏。现在一屏看全馆，超标自动派单到人，数据恢复才关单。</p>
              <div className="sb-stats">
                <div><b>12 个</b><span>已建系统只读接入</span></div>
                <div><b>9 家以上</b><span>原系统厂商</span></div>
                <div><b>9 周</b><span>完成上线</span></div>
              </div>
              <ol className="sb-steps" aria-label="三步：接进来、补盲点、管起来"><li>接进来</li><li>补盲点</li><li>管起来</li></ol>
              <span className="go">看这个项目 <ArrowR s={14} /></span>
            </Link>
          </div>

          <h3 className="sb-road-h reveal">这一层能力，是在一个个项目里长出来的</h3>
          <p className="sb-road-sub reveal">
            服务感知、门禁停车等业务系统、视频，早已在客户项目里接进来并跑通。这次加强的是数据本体和项目大脑：更多系统接进来之后，能被统一理解、统一调度。
          </p>
          <ol className="sb-road reveal">
            <li>
              <span className="no">01 · 服务感知</span>
              <h4>服务有没有真实发生，传感器说了算</h4>
              <p>保洁、安保、工程的每一次服务，由现场传感器核验。</p>
              <span className="proof">上海一家 JCI 认证国际医院：全院 <b>4,198 个</b>传感器，每月 <b>215,821 次</b>服务交付逐次核验。</span>
              <Link href="/cases/intl-hospital-medical-grade-fm">看医院案例 <ArrowR s={12} /></Link>
            </li>
            <li>
              <span className="no">02 · 业务系统</span>
              <h4>门禁、停车、能耗、工单接进同一底座</h4>
              <p>多套 SaaS 和业务系统的数据，放到一起才看得出问题。</p>
              <span className="proof">全国百强物业集团：<b>500 多个</b>项目、十几个系统，运营报告每天自动送达。</span>
              <Link href="/cases/property-group-auto-operation-report">看集团案例 <ArrowR s={12} /></Link>
            </li>
            <li>
              <span className="no">03 · 视频</span>
              <h4>监控预警识别完，直接派单</h4>
              <p>预警图片接进平台，AI 判断后开工单派到岗位。</p>
              <span className="proof">华南一个园区：电动车充电冒烟，从识别到有人到场 <b>3 分钟</b>。</span>
              <Link href="/cases/campus-cctv-photo-ai-review">看园区案例 <ArrowR s={12} /></Link>
            </li>
            <li className="is-now">
              <span className="no">04 · 整楼系统 · 现在</span>
              <h4>数据本体 + 项目大脑，整楼接进来</h4>
              <p>楼宇自控、消防、恒温恒湿、电梯、门禁等已建系统统一接入、统一调度。</p>
              <span className="proof">省级公共文化场馆：<b>12 个</b>已建系统，<b>9 周</b>上线。</span>
              <Link href="/solutions/smart-building">看智能体楼宇 <ArrowR s={12} /></Link>
            </li>
          </ol>

          <div className="sb-ctrl reveal">
            <h4>不只看得见，<br />还能分析、能控制</h4>
            <ul>
              <li><b>AI 水电</b><span>用水用电自动做同比环比，夜间持续用水、能耗突增直接派单。</span></li>
              <li><b>AI 照明</b><span>按时段和空间使用情况开关照明，长明不关单独标出。</span></li>
              <li><b>AI 空调</b><span>按温度、时段和使用情况调节，空转与异常能耗单独标出。</span></li>
              <li><b>AI 视频</b><span>预警图片先由 AI 复核，确认是真问题再派人。</span></li>
            </ul>
            <p className="note">有控制接口的设备，经授权后远程下发指令；涉及安全和成本的操作，先经人批准再执行。</p>
          </div>

          <div className="sb-entry reveal">
            <Link href="/solutions/smart-building"><span className="who">楼宇业主 · 信息化、运维、标准化部门</span><span className="t">智能体楼宇</span><ArrowR s={16} /></Link>
            <Link href="/partners/smart-building"><span className="who">集成商 · 弱电总包 · 设计院</span><span className="t">智能体楼宇伙伴</span><ArrowR s={16} /></Link>
          </div>
          <p className="sb-more reveal">
            延伸阅读：<Link href="/insights/what-is-building-ai">智能体楼宇和智慧楼宇有什么区别</Link> · <Link href="/insights/smart-building-systems-list">智慧楼宇包括哪些系统</Link> · <Link href="/insights/ibms-bms-bas-difference">IBMS、BMS、BAS 有什么区别</Link> · <Link href="/insights/smart-building-ai-retrofit-plan">已建的楼交给智能体运营的五个步骤</Link> · <Link href={`/insights?topic=${encodeURIComponent("智能体楼宇")}#all`}>全部智能体楼宇研究</Link>
          </p>
        </div>
      </section>

      {/* ③ 访客分流 · 4 卡 */}
      <section className="h-band" id="tri">
        <div className="wrap">
          <div className="h-sechead">
            <h2 className="h-h2 reveal"><span className="nb">你来这里，</span><span className="nb">想解决哪一件事？</span></h2>
          </div>
          {/* 2026-10 编辑式列表：左侧 3:2 场景小图 + 受众名 | 一句话 | 链接 */}
          <div className="h-who">
            {[
              { who: "物业公司 · 设施管理方", h: "把 AI 接进现有运营", d: "减少重复管理工作，让巡检、工单、结算里的判断与流转交给智能体。", href: "/products/fmclaw", img: "/home/audience-pm.webp", alt: "大型综合体中庭，清洁机器人与一线人员在作业动线上工作", go: "FMClaw™ 平台" },
              { who: "业主 · 资产管理方", h: "外包物业服务，看得见、考得准", d: "业主定标准、看结果、做考核和结算，不需要更换物业公司。", href: "/solutions/owners", img: "/home/audience-owner.webp", alt: "清晨航拍：机场、码头与物流园区等重资产基础设施", go: "楼宇业主怎么用" },
              { who: "政府 · 地方国资", h: "推动本地 AI 产业落地", d: "从真实场景开始，让技术、团队和产业能力在本地持续运营。", href: "/cobuild", img: "/home/audience-gov.webp", alt: "城市公共建筑与市民广场", go: "人工智能产业共建" },
              { who: "集成商 · 软件企业", h: "给现有项目和产品加上智能体", d: "楼宇、园区项目要智能体，在你的项目和产品上加上它，交付给你的客户。", href: "/partners", img: "/home/audience-integrator.webp", alt: "设备机房走廊，工程师在配电与管线系统旁检修", go: "生态伙伴计划" },
            ].map((r) => (
              <Link href={r.href} className="h-who-row reveal" key={r.href}>
                <span className="h-who-img"><img src={r.img} alt={r.alt} loading="lazy" width={900} height={600} /></span>
                <span className="h-who-k">{r.who}</span>
                <span className="h-who-b">
                  <h3>{r.h}</h3>
                  <p>{r.d}</p>
                </span>
                <span className="go">{r.go} <ArrowR s={14} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ④ 一套 AI 能力 · 四种交付方式（2026-12-07 加入智能体楼宇；2026-12-12 调到第一，与 /company「怎么合作」的顺序一致：智能体楼宇 → 平台交付 → 委托管理/AI 物业服务） */}
      <section className="h-band mist" id="delivery">
        <div className="wrap">
          <div className="h-sechead">
            <h2 className="h-h2 reveal"><span className="nb">同一套 AI 能力，</span><span className="nb">按你的目标交付</span></h2>
          </div>
          <div className="h-dlv">
            <Link href="/solutions/smart-building" className="h-dc reveal">
              <div className="h-cardimg"><img src="/home/deliver-building.webp" alt="两位工程师在弱电机房里对照系统图纸" loading="lazy" width={900} height={600} /></div>
              <div className="dc-num">Ⅰ</div>
              <h3>智能体楼宇</h3>
              <p>已建的楼交给智能体运营，不换系统、不动设备。已建子系统接进来，靠人巡检的部位加装传感器补盲，智能体把告警、派单、复核跟到结果。</p>
              <div className="dc-fit"><span>适合</span>楼宇业主 · 集成商 · 弱电总包 · 设计院</div>
              <span className="go">了解智能体楼宇 <ArrowR s={14} /></span>
            </Link>
            <Link href="/products/fmclaw" className="h-dc reveal">
              <div className="h-cardimg"><img src="/home/deliver-platform.webp" alt="傍晚的园区：清洁机器人与四足巡检机器人在无人广场上自主作业" loading="lazy" width={900} height={600} /></div>
              <div className="dc-num">Ⅱ</div>
              <h3><span className="nb">FMClaw™ 平台</span><span className="nb">与智能体交付</span></h3>
              <p>客户保留自己的运营团队，启盟提供平台、FDE、数据治理和智能体生产落地。</p>
              <div className="dc-fit"><span>适合</span>物业公司 · 集团客户 · 业主自用</div>
              <span className="go">了解 FMClaw™ <ArrowR s={14} /></span>
            </Link>
            <Link href="/ai-service" className="h-dc reveal">
              <div className="h-cardimg"><img src="/home/deliver-managed.webp" alt="一位运营管理者通过多块屏幕同时管理多个物业项目" loading="lazy" width={900} height={600} /></div>
              <div className="dc-num">Ⅲ</div>
              <h3>爱物管 AI 物业服务</h3>
              <p>由爱物管作为履约主体，直接交付可量化、可追溯的物业服务结果。业主也可以整体委托管理，保留产权和收款账户。</p>
              <div className="dc-fit"><span>适合</span>园区 · 写字楼 · 商业综合体 · 政府办公</div>
              <span className="go">了解 AI 物业服务 <ArrowR s={14} /></span>
            </Link>
            <Link href="/cobuild" className="h-dc reveal">
              <div className="h-cardimg"><img src="/home/deliver-cobuild.webp" alt="城区航拍：住宅、产业园与河道交织的地方城市肂理" loading="lazy" width={900} height={600} /></div>
              <div className="dc-num">Ⅳ</div>
              <h3>人工智能产业共建</h3>
              <p>以地方国有物业和园区场景为起点，让技术、团队和产业能力在本地持续运营。</p>
              <div className="dc-fit"><span>适合</span>地方政府 · 国资平台 · 城投产投</div>
              <span className="go">了解产业共建 <ArrowR s={14} /></span>
            </Link>
          </div>
        </div>
      </section>

      {/* ⑤ 组织变革 · 一条管理流程（2026-12-07 重写，原「不是回答一个问题，而是把一件事接着干完」）。
          读者：替一把手研究 AI 落地的人（总裁办/战略、数字化、运营、财务人力）。他们要带回去的是：一个例子、两件难事、一笔规模、一个判断。
          例子用水电费审批（工作流页已发布：5—7 天 → 约 30 分钟）；规模用 §4a 白名单 114 / 87。爱物管数字不放这里（下方案例区已有），只链接。
          「三层」与对比页同一口径，首页不点名对方产品。 */}
      <section className="h-band" id="product">
        <div className="wrap">
          <div className="h-sechead">
            <p className="og-for reveal">如果你正在帮老板研究 AI 怎么落地，这一段可以直接带回去。</p>
            <h2 className="h-h2 reveal"><span className="nb">AI 时代的组织变革，</span><span className="nb">从一条管理流程开始</span></h2>
            <p className="h-sub reveal">
              员工用上 AI，省的是几分钟。<b>一条管理流程自己跑完，岗位和编制才会变。</b>以每个项目每月都要做的水电费审批为例。
            </p>
          </div>

          <div className="og-case reveal">
            <div className="og-flow">
              <div className="og-row is-past">
                <span className="og-lab">过去<em>三个岗位接力</em></span>
                <ol>
                  <li><i>工程人员</i><b>抄表</b><span>逐个点位纸笔或手机记录</span></li>
                  <li><i>工程经理</i><b>汇总</b><span>手工整理材料，异常难发现</span></li>
                  <li><i>项目、区域、总部</i><b>逐级审批</b><span>逐级传递，依据不全</span></li>
                </ol>
              </div>
              <div className="og-row is-now">
                <span className="og-lab">现在<em>智能体全程参与</em></span>
                <ol>
                  <li><b>数据自动进入</b><span>IoT 仪表上报，手机 AI 识别读数</span></li>
                  <li><b>自动汇总</b><span>生成标准审批表，标出缺失和异常</span></li>
                  <li className="is-human"><b>人只核对和签字</b><span>附环比同比和风险提示，授权人员确认</span></li>
                </ol>
              </div>
              <div className="og-time"><b>5—7 天</b><i aria-hidden="true">→</i><b>约 30 分钟</b><span>准备审批材料的时间（单项目实际结果）</span></div>
            </div>
            <figure className="og-shot">
              <picture>
                <source media="(max-width: 760px)" srcSet="/products/fmclaw/v2/console-workbench-m.webp" />
                <img src="/products/fmclaw/v2/console-workbench.webp" alt="FMClaw™ 审批工作台真实界面：左侧是待审批事项，右侧是各个智能体今日运行情况" loading="lazy" width={2080} height={1564} />
              </picture>
              <figcaption>真实界面 · 审批工作台：材料备齐后进入待办，授权人员确认（数据已脱敏）</figcaption>
            </figure>
          </div>

          <h3 className="og-h3 reveal">这么简单的一条流程，难的不是 AI</h3>
          <div className="og-hard reveal">
            <div>
              <span className="no">01</span>
              <h4>数据要接得进来</h4>
              <p>仪表、抄表、收费、工单分散在不同系统里。数据本体把它们统一成同一套项目、设备和口径，智能体才算得对。</p>
            </div>
            <div>
              <span className="no">02</span>
              <h4>流程的边界要有人来打破</h4>
              <p>抄表、汇总、审批分属不同部门和层级。谁不再做、谁只签字、按什么考核，要重新定。<b>这件事只有一把手能定。</b></p>
            </div>
          </div>

          <div className="og-scale reveal">
            <div className="og-big"><b>87</b><span>条</span></div>
            <div className="og-scale-t">
              <h4>水电费审批只是其中一条</h4>
              <p>在接入最完整的项目里，87 条工作流在线运行；行业工作流共上线 114 条，覆盖巡检、工单、客服、品质、结算和运营分析。</p>
            </div>
          </div>

          <h3 className="og-h3 reveal">AI 自动化有三层，第三层才会改变组织</h3>
          <div className="og-tier reveal" role="table" aria-label="AI 自动化的三层：省下什么、谁能推动">
            <div className="og-tr og-th" role="row"><span role="columnheader">自动化到哪一层</span><span role="columnheader">省下什么</span><span role="columnheader">谁能推动</span></div>
            <div className="og-tr" role="row"><span role="cell"><b>一个动作</b><em>一句话建单、查数</em></span><span role="cell" data-k="省下">一个人几分钟</span><span role="cell" data-k="推动">员工自己</span></div>
            <div className="og-tr" role="row"><span role="cell"><b>一张工单</b><em>发现异常，派给一个岗位</em></span><span role="cell" data-k="省下">一个部门的跑腿</span><span role="cell" data-k="推动">部门负责人</span></div>
            <div className="og-tr is-top" role="row"><span role="cell"><b>一条管理流程</b><em>从发现到结算自己跑完，人只做确认和审批</em></span><span role="cell" data-k="省下">岗位和编制</span><span role="cell" data-k="推动">一把手</span></div>
          </div>
          <p className="og-links reveal">
            <Link href="/products/fmclaw/compare">和通用智能体、单点 AI 工具有什么区别，一页看懂 <ArrowR s={13} /></Link>
            <Link href="/company/aipm-validation">我们先在自己的物业公司里验证了这条路 <ArrowR s={13} /></Link>
          </p>

          <div className="h-ws-cta reveal">
            <Link href="/workshop/demo-day" className="btn btn-primary">带一条跨部门流程来，看它能不能自己跑完 <ArrowR /></Link>
            <Link href="/products/fmclaw/workflow-engine" className="btn btn-ghost">看 114 条工作流怎么跑</Link>
          </div>
          <p className="og-foot reveal">一把手定方向、打破边界、按结果考核；具体先做哪一条，从一线找。见 <Link href="/insights/ai-transformation-bottom-up">AI 转型的动力，为什么应该从一线长出来</Link>。</p>
        </div>
      </section>

      {/* ⑥ FMClaw™ 加速营 · 四种方式 */}
      <section className="h-band" id="workshop">
        <div className="wrap">
          <div className="h-sechead">
            <h2 className="h-h2 reveal"><span className="nb">从验证到生产，</span><span className="nb">选择一种开始方式</span></h2>
            <p className="h-sub reveal">
              时间投入不同，目标就不同。四种方式可以单独选择，也可以组成一条从验证到生产的完整路径。
            </p>
          </div>
          <div className="h-ways-rail reveal" aria-hidden="true"><i /><i /><i /><i /></div>
          <div className="h-ways">
            <Link href="/workshop/demo-day" className="h-way reveal">
              <div className="h-cardimg"><img src="/home/way-demo-day.webp" alt="Demo Day 现场：用真实数据验证 AI 工作流" loading="lazy" width={900} height={600} /></div>
              <div className="wy-time">半天 – 1 天</div>
              <h3>Demo Day</h3>
              <p>用一份真实数据，先判断这条路走不走得通。</p>
              <span className="go">了解 Demo Day <ArrowR s={14} /></span>
            </Link>
            <Link href="/workshop/bootcamp" className="h-way reveal">
              <div className="h-cardimg"><img src="/home/way-bootcamp.webp" alt="Bootcamp 现场：团队动手搭建并跑通 Agent" loading="lazy" width={900} height={600} /></div>
              <div className="wy-time">2 – 3 天</div>
              <h3>Bootcamp</h3>
              <p>团队带着真问题和脱敏数据，亲手搭出并跑通一个 Agent。</p>
              <span className="go">了解 Bootcamp <ArrowR s={14} /></span>
            </Link>
            <Link href="/workshop/competition" className="h-way reveal">
              <div className="h-cardimg"><img src="/home/way-competition.webp" alt="AI 应用创新大赛现场" loading="lazy" width={900} height={600} /></div>
              <div className="wy-time">2 – 4 周</div>
              <h3>AI 应用创新大赛</h3>
              <p>让一线员工从真实工作中找到 AI 课题，赛后继续落地。</p>
              <span className="go">了解创新大赛 <ArrowR s={14} /></span>
            </Link>
            <Link href="/workshop/fde" className="h-way reveal">
              <div className="h-cardimg"><img src="/home/way-fde.webp" alt="FDE 服务：数据治理与系统接入现场" loading="lazy" width={900} height={600} /></div>
              <div className="wy-time">按阶段交付</div>
              <h3>FDE 服务</h3>
              <p>完成数据治理、系统接入、生产上线和阶段验收。</p>
              <span className="go">了解 FDE 服务 <ArrowR s={14} /></span>
            </Link>
          </div>
          <div className="h-ws-cta reveal">
            <Link href="/workshop" className="btn btn-primary">查看四种加速营方式 <ArrowR /></Link>
          </div>
        </div>
      </section>

      {/* ⑦ 生产案例 · 暗场：旗舰 + 两个项目案例 */}
      <section className="h-band mist" id="cases">
        <div className="wrap">
          <div className="h-sechead">
            <h2 className="h-h2  reveal"><span className="nb">不是演示，</span><span className="nb">是已经在运行的项目</span></h2>
          </div>
          <Scene src="/images/partners/embodied-ai-data.jpg" alt="园区里，保洁员与配送机器人同时在大堂作业" />

          {/* 旗舰：爱物管自营验证 */}
          <Link href="/company/aipm-validation" className="h-flag reveal">
            <div className="fl-head">
              <span className="fl-tag">旗舰案例 · 爱物管自营验证</span>
              <span className="cc-live"><i className="liv" />生产运行中</span>
            </div>
            <h3>我们先把 AI 用在了自己的物业公司里</h3>
            <div className="fl-stats">
              <div className="fl-s"><b>69 → 5</b><span>管理层人数</span></div>
              <div className="fl-s"><b>51 → 1</b><span>项目经理</span></div>
              <div className="fl-s"><b>3.4% → 14%</b><span>经营净利率</span></div>
              <div className="fl-s"><b>3,000 万+</b><span>2023 年以来累计节省</span></div>
              <div className="fl-s"><b>约 1,300 万/年</b><span>节省人力成本（估算）</span></div>
            </div>
            <span className="go ">看爱物管自己的这笔账 <ArrowR s={14} /></span>
          </Link>

          <div className="h-cases two">
            <Link href="/cases/campus-cctv-photo-ai-review" className="h-cc reveal">
              <div className="cc-head">
                <span className="cc-tag">园区 · 华南 · <b>视觉感知</b></span>
                <span className="cc-live"><i className="liv" />在线运行</span>
              </div>
              <h3 className="cc-result">监控预警识别完直接派单，冒烟 3 分钟到场</h3>
              <p className="cc-desc">预警图片接进平台，识别完直接开工单派人，不再只是一条预警。</p>
              <span className="go ">看这个项目 <ArrowR s={13} /></span>
            </Link>
            <Link href="/cases/30w-park-ai-property-manager-robot" className="h-cc reveal">
              <div className="cc-head">
                <span className="cc-tag">园区 · <b>30 万㎡</b></span>
                <span className="cc-live"><i className="liv" />在线运行</span>
              </div>
              <h3 className="cc-result">一位 AI 物业经理 + 23 人 + 16 台机器人</h3>
              <p className="cc-desc">AI 做管理与调度，人和机器人做执行。</p>
              <span className="go ">看这个项目 <ArrowR s={13} /></span>
            </Link>
          </div>

          <p className="h-cases-disc reveal">
            爱物管数据为小规模自营验证结果，非行业普遍值。案例数据来自具体项目和自营验证，不代表所有项目均能获得相同结果；实际效果取决于项目基础、业态、接入范围和实施方式。
          </p>
          <p className="h-cases-more reveal"><Link href="/cases">查看更多案例 <ArrowR s={13} /></Link></p>
        </div>
      </section>

      {/* ⑧ 为什么是启盟：四个证据 + 规模数据 + 投资资质 */}
      <section className="h-band" id="why">
        <div className="wrap">
          <div className="h-sechead">
            <h2 className="h-h2 reveal"><span className="nb">模型可以买到，</span><span className="nb">现场经验买不到</span></h2>
          </div>
          {/* 2026-09：删去「2017 / 2019 / 人 / 路」四卡，一句话带过，让下方四个大数字自己说话 */}
          <p className="h-sub reveal">
            启盟科技 2017 年成立，2019 年自建物业公司「爱物管」，每一项能力先在自营项目里跑通，再对外交付。
            <b>懂行业的人负责把问题问对，工程师负责把它做出来。</b>
          </p>
          <Scene src="/company/aw-site.webp" alt="爱物管工程师在配电室操作" />
          <MoatStats />
          {/* 数值沿用现有已确认数据，未新造；具体口径说明待业务方核验后补充（TODO 待业务方核验） */}
          <p className="h-moat-note reveal">数据为截至发布时的内部统计，持续更新。</p>
        </div>
      </section>

      {/* 投资与资质 · 信任背书（后置） */}
      <section className="h-cred">
        <div className="wrap">
          <div className="h-cred-block reveal">
            <div className="h-cred-blab">投资</div>
            <p className="h-cred-intro">坚持「产业落地 + AI 技术演进 + 资本协同」，连续获得一线 AI 投资机构的认可与投资。</p>
            <div className="h-invest">
              <div className="h-invest-card">
                <div className="h-invest-name">蓝驰创投 <span>Lanchi Ventures</span></div>
                <div className="h-invest-meta">管理规模超 150 亿元 · 早期投资机构</div>
              </div>
              <div className="h-invest-card">
                <div className="h-invest-name">微光创投 <span>WeLight Capital</span></div>
                <div className="h-invest-meta">腾讯高管背景 · AI 与智能硬件</div>
              </div>
            </div>
          </div>
          <div className="h-cred-block reveal">
            <div className="h-cred-blab">资质与认可</div>
            <p className="h-cred-intro">技术、生态与资金，三个维度的认可，逐项可查。</p>
            <div className="h-hcore">
              <div className="h-hcore-card">
                <div className="h-hcore-top">
                  <span className="h-hcore-tag">广州市工业和信息化局认可</span>
                </div>
                <h3>广州市人工智能百强</h3>
                <p>在广州全市人工智能企业中入选百强，是官方对我们技术与落地能力的认定。</p>
              </div>
              <div className="h-hcore-card">
                <div className="h-hcore-top">
                  <span className="h-hcore-logo"><img src="/honors/nvidia.jpg" alt="NVIDIA Inception" loading="lazy" /></span>
                  <span className="h-hcore-tag">NVIDIA Inception 成员</span>
                </div>
                <h3>NVIDIA 全球 AI 加速营</h3>
                <p>加入英伟达面向全球 AI 公司的加速计划，与全球最前沿的 AI 生态同行。</p>
              </div>
              <div className="h-hcore-card">
                <div className="h-hcore-top">
                  <span className="h-hcore-tag">交付有资金保障</span>
                </div>
                <h3>亿元规模专项基金</h3>
                <p>国有物业人工智能专项基金，2025 年 6 月设立，定向投入物业管理 AI 与具身智能。你的项目背后，有长线资金托底。</p>
              </div>
            </div>
            <div className="h-hmore">
              <div className="h-hmore-item">
                <span className="h-hmore-logo"><img src="/honors/gaoxin.png" alt="国家高新技术企业" loading="lazy" /></span>
                <div className="h-hmore-txt"><b>国家高新技术企业</b><span>国家级资质认证</span></div>
              </div>
              <div className="h-hmore-item">
                <span className="h-hmore-logo"><img src="/honors/zjtx.png" alt="专精特新企业" loading="lazy" /></span>
                <div className="h-hmore-txt"><b>专精特新企业</b><span>专业化、精细化中小企业</span></div>
              </div>
              <div className="h-hmore-item">
                <span className="h-hmore-logo"><img src="/honors/huangpu.png" alt="具身智能双链主" loading="lazy" /></span>
                <div className="h-hmore-txt"><b>具身智能双链主</b><span>黄埔区「算力+应用」双链主</span></div>
              </div>
              <div className="h-hmore-item">
                <span className="h-hmore-logo"><img src="/honors/patent.png" alt="近百项发明专利与软著" loading="lazy" /></span>
                <div className="h-hmore-txt"><b>近百项发明专利与软著</b><span>覆盖 AI 调度、IoT 感知等方向</span></div>
              </div>
              <div className="h-hmore-item">
                <span className="h-hmore-logo"><img src="/honors/iso.png" alt="ISO 9001 / 27001" loading="lazy" /></span>
                <div className="h-hmore-txt"><b>ISO 9001 / 27001</b><span>质量与信息安全国际认证</span></div>
              </div>
            </div>
            <p className="h-hmore-link"><Link href="/company#honors">查看全部资质与认可 <ArrowR s={13} /></Link></p>
          </div>
        </div>
      </section>

      {/* ⑨ 知识中心（原行业研究） */}
      <section className="h-band mist" id="research">
        <div className="wrap">
          <div className="h-sechead">
            <h2 className="h-h2 reveal"><span className="nb">物业与 AI 怎么真正结合，</span><span className="nb">我们研究得透一点</span></h2>
          </div>
          <div className="h-res">
            {research.map((a) => (
              <Link key={a.slug} href={`/insights/${a.slug}`} className="h-rc reveal">
                {a.cover && <img className="rc-cover" src={a.cover} alt="" loading="lazy" width={1200} height={675} />}
                <div className="rc-theme">{a.theme}</div>
                <h3>{a.title}</h3>
                <p>{a.desc}</p>
                <div className="rc-meta"><span>{a.date}</span><i />{a.read}</div>
              </Link>
            ))}
          </div>
          <p className="h-cases-more light reveal"><Link href="/insights">进入知识中心 <ArrowR s={13} /></Link></p>
        </div>
      </section>

      {/* ⑩ FAQ（决策导向，与 /company 页品牌 FAQ 错开角度，不重复） */}
      <SeoFaq
        heading="第一次了解启盟科技，你可能想问"
        items={[
          {
            q: "启盟科技和 FMClaw™ 是什么关系？",
            a: "FMClaw™ 是启盟科技自研的 AI 物业管理系统，也是面向物业与设施管理的 AI 智能体平台，同时是智能体楼宇（Agentic Building）的运营平台。启盟科技是公司主体，旗下还有自营物业公司爱物管，平台先在自己的项目上完整验证，再对外交付。",
          },
          {
            q: "物业公司引入 AI，从哪个业务开始最稳妙？",
            a: "从一个数据现成、痛点明确的单一业务开始，比如水电费审批、报修派单或供应商对账。先用一场 Demo Day 看可行性，跑通了再决定是否深入，不必一上来就做全盘规划。",
          },
          {
            q: "我们是业主方或园区，不是物业公司，也能合作吗？",
            a: "能，而且不需要更换现有物业公司。业主可以自己用 FMClaw™：定服务标准、看每天的服务记录、做考核和结算。物业公司用同一份记录证明履约。楼宇自控、门禁、停车等已建系统只读接入，支持本地化部署。如果需要整体运营服务，也可以由爱物管提供 AI 物业服务；地方国资可以选择产业共建。",
          },
          {
            q: "AI 转型为什么需要一把手亲自推动？",
            a: "因为真正能降本的是管理流程自动化，而管理流程是跨部门的。以水电费审批为例，抄表、汇总、审批分属工程、项目、区域和总部，流程自动跑完之后，谁不再做、谁只签字、按什么考核都要重新定，这只有一把手能拍板。员工自己用 AI 能省几分钟，改变不了岗位和编制。具体先做哪一条流程，建议从一线找：数据现成、每月都在跑、跨部门的那条。",
          },
          {
            q: "FMClaw 和通用智能体有什么区别？",
            a: "区别在自动化到哪一层。AI 自动化可以分三层：一个动作（帮一个人做完一次操作）、一张工单（一个异常派给一个岗位）、一条管理流程（从发现到验收自己跑完，人只做确认和审批）。通用智能体的典型用法是帮一个人做完一次操作；FMClaw 做的是第三层，靠的是行业数据本体把多套系统的数据统一起来。在接入最完整的项目里，87 条工作流在线运行。和具体产品的逐项对比见「产品对比」页。",
          },
          {
            q: "已经建好的智慧楼宇，能直接加 AI 吗？",
            a: "能，而且不用换系统。楼宇自控、消防、安防、门禁、停车、变配电等已建子系统只读接入 FMClaw™，原来靠人工巡检的部位加装传感器补盲，数据本体和项目大脑统一治理数据，智能体自动派单、复核、关单。数据授权、接口与安全条件具备后，原则上 72 小时内完成必要数据接入与可用性验证；一座省级公共文化场馆接入 12 个已建系统，9 周完成上线。",
          },
          {
            q: "智能体楼宇和智慧楼宇有什么区别？",
            a: "阶段和交付物不同。智慧楼宇是建设期的工程，交付的是楼宇自控、消防、安防、门禁、停车等系统。智能体楼宇（Agentic Building）是运营期的做法，把已建的楼交给智能体运营：告警有人跟，工单有人派，结果有人复核。它建在已建系统之上，不换系统、不动设备，也不用再立一个弱电工程。一座省级公共文化场馆接入 12 个已建系统，9 周完成上线。",
          },
          {
            q: "启盟科技的智能体楼宇、AI 智能体和机器人是什么关系？",
            a: "是同一条路上的三步，共用一个 FMClaw™ 行业数据本体。第一步是智能体楼宇（Agentic Building）：楼宇自控、暖通、照明、消防、安防、门禁、停车、能耗等已建系统，和以后新增的设备，统一接入本体。原来靠人工巡检的部位，加装传感器补盲。第二步，AI 智能体在本体上处理物业服务、设备运维和产业与用户服务，从发现问题、派单处理到复核都有记录。第三步，项目大脑掌握空间、设备的状态和管理规则，再去调度机器人和具身智能。平台支持本地化部署。",
          },
          {
            q: "AI 物业不是概念吗，有实际跑起来的项目吗？",
            a: "有。FMClaw 物业智能体是已实际落地的 AI 物业产品：目前 10 余个已上线案例公开可查，覆盖 6 万㎡ 商业综合体到 30 万㎡ 产业园区，全部先在自营物业公司完整验证后才对外交付，每个案例都写明了做法与经过核实的结果。",
          },
          {
            q: "物业引入 AI 到底能省多少钱？",
            a: "看几笔已核实的账。华东一个政企共建园区，月综合服务成本从 ¥34.1 万降到 ¥23.8 万，稳定运行至今。合作期内，园区还节省智能化采购预算约 ¥460 万、降低运营服务成本约 ¥340 万。自营物业公司爱物管：同样的项目量少养 64 个管理岗，按人均综合成本约 20 万元/年估算，一年省下约 1,300 万元，2023 年以来累计超过 3,000 万元。每个项目起点不同，我们会在方案里把账逐项算给你看。",
          },
        ]}
      />

      {/* ⑩ 最终 CTA → 加速营 */}
      <section className="endcta">
        <div className="wrap">
          <h2 className="reveal"><span className="nb">带一个真实问题来，</span><span className="nb">让它在你的数据上跑起来</span></h2>
          <p className="reveal">
            想先看一眼，选 Demo Day；想亲手做出来，选 Bootcamp；想发动整个组织，办一场 AI 应用创新大赛；已经准备进入生产，就从 FDE 开始。
          </p>
          <div className="cta-row reveal">
            <Link href="/workshop" className="btn btn-primary">选择一种加速营方式 <ArrowR s={16} /></Link>
            <span className="alt">不确定怎么选？<Link href="/workshop#signup">先告诉我们你的问题</Link></span>
          </div>
        </div>
      </section>
    </main>
  );
}
