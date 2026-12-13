import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import SeoFaq from "@/components/SeoFaq";
import { pageMetadata } from "@/lib/pageMetadata";
import { techArticleLd } from "../_shared";
import { BrainMap, FmFoot, MediaRow } from "../_brain";
import {
  SolPage, SolHero, SolDefine, SolSection, SolSteps, SolCols, SolTable, SolGallery, SolVerdict, SolMore, SolEnd,
} from "../../../solutions/_tpl/Sol";
import { GROUPS, SYSTEMS, sysHref } from "./_systems";
import "./sys.css";

// 2026-10-27 改版：工具箱 = AI 物业管理系统总页（对齐稿 docs/PRODUCT-SYSTEMS.md）。
// 品类词用「AI 物业管理系统」（百度联想：有哪些 / 怎么样 / 怎么用）；不用「智慧物业」作自称
// （已被传统厂家与地方政府平台占住），只在 FAQ 里回答两者区别。
// 2026-10-28 分三组：核心系统 5 / 现场管理 5（共用一套服务感知）/ 经营管理（报表大屏成页，其余链到解决方案页）。docs/MGMT-SYSTEMS-PLAN.md
// 2026-12-12 按一栋楼的三件事重新分组（与 /company「我们做什么」同一讲法）：设施设备运维 / 物业服务 / 用户服务，再加经营管理。
// 人看层 h1 写「一栋楼」；搜索层（title、FAQ、LD）保留「AI 物业管理系统」。分组照片为生成的照片风格图，标「场景示意」。
// 2026-12-12 二改（用户反馈）：楼宇系统和物业系统是两类系统、两类人在用，不能放一张表里比。
// 对照段拆成两张卡：楼宇系统 = 数据打通，楼才真正智能体化；物业系统 = 以前人用系统，现在 AI 用系统。
// 在用软件目录同样拆成楼宇系统 / 物业系统两栏。新增视频监控 AI 预警、工单系统，共 16 个系统。
// 2026-12-13：物业服务加「保洁管理系统」，共 17 个；导航与面包屑名改「工具箱 · 楼宇与物业系统」，title / FAQ / LD 仍用「AI 物业管理系统」。
// 验收：docs/TOOLBOX-1212-ACCEPTANCE.md
// 公开尺度：不列接入协议，不写具体价格（见 /pricing）；不写「智能体的工具」「Credit」等内部说法。
const PATH = "/products/fmclaw/connectors";

export const dynamic = "force-dynamic";

export const metadata: Metadata = pageMetadata(PATH, {
  title: "AI 物业管理系统：工单、楼宇自控、视频监控、消防巡查、门禁、停车、收费全套内置｜FMClaw™ 工具箱",
  description:
    "AI 物业管理系统有哪些功能：FMClaw™ 工具箱按一栋楼的运营分四组，共 17 个系统。设施设备运维：楼宇自控与能耗、视频监控 AI 预警、消防巡查；物业服务：工单系统、保洁管理、服务感知、巡更、品质巡查、考勤工时、空间标准；用户服务：报事报修与业主小程序、门禁访客、停车；经营管理：收费、报表大屏、采购、合同结算。楼宇系统数据打通，物业系统由 AI 来用，按模块开通。",
});

const TECH_LD = techArticleLd({
  path: PATH,
  headline: "AI 物业管理系统：FMClaw™ 工具箱",
  description:
    "FMClaw™ 工具箱内置一栋楼运营要用的系统，分设施设备运维、物业服务、用户服务、经营管理四组，系统之间数据互通，由 AI 主动推进日常工作；已有系统原样接入。",
});

const LIST_LD = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "AI 物业管理系统包含的核心系统",
  itemListElement: SYSTEMS.map((s, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: s.full,
    url: `${process.env.SITE_URL || "https://www.aipm.cn"}${sysHref(s.slug)}`,
  })),
};

/* 两类系统的本质差别（2026-12-12 二改）：楼宇系统管设备，物业系统管服务和人，分开讲。 */
const VS = [
  {
    tag: "楼宇系统",
    who: "工程部、中控室、业主方资产团队在用",
    title: "数据打通，楼才真正智能体化",
    before: { label: "以前", nodes: ["楼宇自控", "视频监控", "消防", "能耗"], note: "各是一套屏，告警要人一块块盯" },
    after: { label: "现在", nodes: ["楼宇自控", "视频监控", "消防", "能耗"], hub: "同一个平台", out: "工单", note: "数据放在一起看，真问题直接派单" },
    rows: [
      ["告警", "堆在各自后台，靠人看", "AI 先看一遍，真问题直接派单"],
      ["视频", "只有预警，还要人一条条看", "AI 帮人看，看得更准"],
      ["跨系统", "漏水要等人把几块屏对起来", "水表、画面、设备数据互相印证"],
    ],
    href: "/products/fmclaw/connectors/building", link: "楼宇自控与设备能耗",
  },
  {
    tag: "物业系统",
    who: "客服、管家、财务、项目经理在用",
    title: "以前人用系统，现在 AI 用系统",
    before: { label: "以前", nodes: ["人"], mid: "录入、派单、催办、做表", sys: "物业系统", note: "系统负责记，活还是人在干" },
    after: { label: "现在", nodes: ["AI"], mid: "建单、派单、催办", sys: "物业系统", human: "人确认、到场", note: "AI 推进，人负责确认和到场处理" },
    rows: [
      ["报修", "客服看消息、手工录单", "AI 自动建单，人确认即派"],
      ["跟进", "靠人记着催", "自动催办，超时升级"],
      ["报表", "人去导数、写日报", "日报自动写好，每天送达"],
    ],
    href: "/products/fmclaw/connectors/workorder", link: "工单系统",
  },
];

/* 在用软件和设备：楼宇系统 / 物业系统两栏 */
const CATALOG = [
  {
    tag: "楼宇系统",
    rows: [
      ["谁在用", "工程部、中控室、业主方资产团队"],
      ["常见系统", "楼宇自控（BA）、IBMS 集成平台、暖通、电梯、给排水、能源仪表、消防报警、视频监控、门禁闸机、停车道闸、清洁与巡检机器人"],
      ["怎么接", "只读接入数据，原有控制逻辑不动；有控制接口的，经人批准后下发指令"],
      ["接进来之后", "各系统的数据放在一起看，告警由 AI 先看一遍，真问题直接变工单"],
    ],
  },
  {
    tag: "物业系统",
    rows: [
      ["谁在用", "客服、管家、财务、人事、项目经理"],
      ["常见系统", "物业 ERP（收费、工单、租赁、合同、客户档案）、财务与人力、钉钉、飞书、企业微信"],
      ["怎么接", "按授权读写，结果写回原系统，不另起一套台账"],
      ["接进来之后", "AI 像人一样用这些系统：在收费系统出账单，在工单系统派工，在协同平台通知人"],
    ],
  },
];

export default function ConnectorsPage() {
  return (
    <SolPage>
      <JsonLd data={[TECH_LD, LIST_LD]} />

      <SolHero
        crumbRoot={{ href: "/products/fmclaw", label: "AI 物业经理 FMClaw™" }}
        crumb="工具箱 · 楼宇与物业系统"
        title={["一栋楼要用的系统，", "都在工具箱里"]}
        lead={<>设施设备、物业服务、用户服务和经营管理，四组 17 个系统，<b>数据是通的</b>。活不再等人去点，<b>AI 主动把它推进完</b>。</>}
        cta={{ href: `/contact?intent=demo&from=${PATH}`, label: "预约演示" }}
        secondary={{ href: "#systems", label: "看有哪些系统" }}
        proof={["17 个系统，分四组", "按模块开通", "已有系统原样接入", "物业服务共用一套感知"]}
        media={{ node: <img className="bm-shot" src="/images/agents/op-workbench.webp" alt="FMClaw™ 工作台真实界面：待办事项、工单进度与智能体运行状态" width={2000} height={989} />, caption: "真实产品界面 · 工作台" }}
      />

      <SolDefine
        term="AI 物业管理系统是什么"
        foot={<>工具箱是这些系统在 FMClaw™ 平台里的名字：客户登录后看到的，就是工具箱。每个系统可以单独开通；<Link href="/solutions">解决方案</Link>是几个系统针对某类客户或某个场景的组合。</>}
      >
        一栋楼运营要用的设备、服务、用户和经营系统，加上一个会干活的 AI。传统系统负责记录，人去录入、派单、催办、做报表。AI 物业管理系统里，这些事由 AI 自动推进，人负责确认和到场处理。
      </SolDefine>

      <SolSection id="vs" title="楼宇系统和物业系统，加了 AI 各变在哪" tone="mist"
        sub="两类系统，两类人在用。楼宇系统管设备，物业系统管服务和人，变化也不一样。">
        <div className="sys-vs">
          {VS.map((v) => (
            <article className="sys-vs__card" key={v.tag}>
              <span className="sys-vs__tag">{v.tag}</span>
              <p className="sys-vs__who">{v.who}</p>
              <h3>{v.title}</h3>
              <div className="sys-vs__fig" aria-hidden="true">
                <div className="sys-vs__row is-before">
                  <span className="lb">{v.before.label}</span>
                  {"sys" in v.before ? (
                    <div className="vs-flow">
                      <span className="n is-person">{v.before.nodes[0]}</span>
                      <span className="ar">{v.before.mid}</span>
                      <span className="n">{v.before.sys}</span>
                    </div>
                  ) : (
                    <div className="vs-silo">{v.before.nodes.map((n) => <span className="n" key={n}>{n}<i>人盯</i></span>)}</div>
                  )}
                  <span className="nt">{v.before.note}</span>
                </div>
                <div className="sys-vs__row is-after">
                  <span className="lb">{v.after.label}</span>
                  {"sys" in v.after ? (
                    <div className="vs-flow">
                      <span className="n is-ai">{v.after.nodes[0]}</span>
                      <span className="ar">{v.after.mid}</span>
                      <span className="n">{v.after.sys}</span>
                      <span className="ar is-short" />
                      <span className="n is-person">{v.after.human}</span>
                    </div>
                  ) : (
                    <div className="vs-join">
                      <div className="vs-srcs">{v.after.nodes.map((n) => <span className="n" key={n}>{n}</span>)}</div>
                      <span className="ar is-short" />
                      <span className="n is-ai">{v.after.hub}</span>
                      <span className="ar is-short" />
                      <span className="n is-out">{v.after.out}</span>
                    </div>
                  )}
                  <span className="nt">{v.after.note}</span>
                </div>
              </div>
              <table className="sys-vs__tbl">
                <thead><tr><th scope="col">看什么</th><th scope="col">以前</th><th scope="col">现在</th></tr></thead>
                <tbody>{v.rows.map((r) => <tr key={r[0]}><th scope="row">{r[0]}</th><td>{r[1]}</td><td>{r[2]}</td></tr>)}</tbody>
              </table>
              <Link className="sys-vs__go" href={v.href}>看{v.link} →</Link>
            </article>
          ))}
        </div>
        <p className="spt-note">楼宇系统和物业系统的数据接在同一个项目大脑上：设备异常、监控预警和业主报修，进的是同一个工单池。</p>
      </SolSection>

      <SolSection id="systems" title="一栋楼的系统，分四组"
        sub="前三组对应一栋楼每天运转的三件事：设备、服务和人。第四组是经营管理，数据从前三组里直接来。">
        <ul className="sys-map" aria-label="四组系统">
          {GROUPS.map((g) => {
            const n = SYSTEMS.filter((s) => s.group === g.id).length;
            return (
              <li key={g.id}>
                <a href={`#g-${g.id}`}>
                  <figure>
                    <img src={g.img} alt={g.alt} loading="lazy" width={1248} height={832} />
                    <span className="ph">场景示意</span>
                  </figure>
                  <span className="tag">{g.tag}</span>
                  <h3>{g.title}</h3>
                  <span className="cnt">{n} 个系统</span>
                </a>
              </li>
            );
          })}
        </ul>
        {GROUPS.map((g) => {
          const list = SYSTEMS.filter((s) => s.group === g.id);
          return (
            <section className="sys-grp" id={`g-${g.id}`} key={g.id} aria-label={g.title}>
              <span className="sys-grp__tag">{g.tag}</span>
              <h3>{g.title}</h3>
              <p>{g.sub}</p>
              <ul className="sys-list">
                {list.map((s, i) => (
                  <li key={s.slug}>
                    <Link href={sysHref(s.slug)}>
                      <img src={s.img} alt={s.alt} loading="lazy" width={1800} height={1207} />
                      <div className="t">
                        <span className="k">{String(i + 1).padStart(2, "0")}</span>
                        <h4 className="h">{s.full}</h4>
                        <p className="l">{s.line}</p>
                        <ul>{s.ai.map((x) => <li key={x}>{x}</li>)}</ul>
                      </div>
                      <span className="go" aria-hidden="true">→</span>
                    </Link>
                  </li>
                ))}
                {g.id === "asset" && (
                  <li className="is-sol">
                    <Link href="/solutions/inspection">
                      <img src="/scene/fc-cabinet.webp" alt="设备工程师打开配电柜检查断路器" loading="lazy" width={1800} height={1207} />
                      <div className="t">
                        <span className="k">解决方案</span>
                        <h4 className="h">设备巡检管理</h4>
                        <p className="l">人到现场才能填单，拍照识别读数，超阈值和趋势异常提前预警</p>
                        <ul><li>用到服务感知和工单</li><li>按项目开通</li></ul>
                      </div>
                      <span className="go" aria-hidden="true">→</span>
                    </Link>
                  </li>
                )}
              </ul>
            </section>
          );
        })}
        <p className="spt-note">模块清单以实际开通为准。整栋楼交给智能体运营，见<Link href="/solutions/smart-building">智能体楼宇（Building AI）</Link>。</p>
      </SolSection>

      <SolSection title="数据通了，一件事能从头办到尾" split img={{ src: "/scene/home-pm.webp", alt: "项目经理在写字楼大堂看平板上的项目情况" }}
        sub="几个系统用同一套数据，不用人在系统之间来回抄。三个例子：">
        <SolSteps items={[
          { meta: "设施设备运维", title: "夜间漏水 → 自动报单 → 写进日报", body: "用水数据异常，系统直接生成工单派给值班工程师。处理结果第二天自动写进项目日报。", href: sysHref("building"), linkText: "楼宇自控与设备能耗" },
          { meta: "设施设备运维", title: "监控预警 → AI 先看 → 确认的派单", body: "充电区冒烟的预警，AI 先看一遍，确认是真问题，直接派给最近的安保人员。", href: sysHref("video"), linkText: "视频监控 AI 预警" },
          { meta: "物业服务 · 经营管理", title: "语音报修 → 自动派单 → 修完出账", body: "住户发一段语音说厨房漏水，AI 认出房号、生成工单派给师傅。有偿维修办完，收费单直接推给住户。", href: sysHref("workorder"), linkText: "工单系统" },
          { meta: "用户服务", title: "邀请访客 → 门禁和道闸一起放行", body: "租户在小程序里邀请客人并登记车牌，访客到了扫码进门，车辆自动放行、按规则计费。", href: sysHref("access"), linkText: "门禁与访客系统" },
        ]} />
      </SolSection>

      <SolSection title="真实界面" tone="mist"
        sub="平台内置模块的真实界面，数据已脱敏。点击可看大图。">
        <SolGallery items={[
          { src: "/images/agents/qa-hazard-order.webp", w: 2000, h: 990, title: "隐患识别与派单", caption: "现场照片识别出隐患后自动生成工单，派给对应负责人。", alt: "隐患识别派单界面：现场照片、隐患类型与工单信息" },
          { src: "/images/agents/rv-vendor-bill.webp", w: 2000, h: 1322, title: "供应商结算", caption: "按编制工时、实际出勤、加班和缺勤逐日核算账单，含税金额自动算出。", alt: "供应商费用结算界面：账单金额、税费、编制人数与每日账单明细" },
          { src: "/images/agents/rv-payroll.webp", w: 2000, h: 987, title: "薪资与 KPI 核算", caption: "薪酬汇总按审批级次逐级确认，明细列出应发、扣款与加班费。", alt: "保洁薪酬汇总审批界面：审批级次与薪酬明细表" },
          { src: "/images/agents/sd-points.webp", w: 2000, h: 989, title: "空间与服务点位", caption: "项目的每一个服务点位、服务标准和频次，都在一张清单里。", alt: "服务点位清单界面：楼层、区域、点位类型与服务频次" },
        ]} />
      </SolSection>

      <SolSection title="有没有系统，都能用"
        sub="没有系统的，不用先花一笔钱买软件；已经有系统的，不用推倒重来。">
        <MediaRow src="/products/fmclaw/brain/toolbox-hero.webp" alt="园区物业服务中心前台，物业人员和项目经理在电脑上处理工作（场景示意）" w={1600} h={1195}>
          <h3>两种情况，都从一个系统开始</h3>
          <ul>
            <li><b>还没有系统</b>直接开通需要的模块，从工单、收费、停车这类最常用的开始，用到再加。</li>
            <li><b>已经有系统</b>在用的物业 ERP、收费、停车、门禁、楼宇自控原样接入，不替换；缺什么补什么，结果写回现有系统。</li>
          </ul>
        </MediaRow>
      </SolSection>

      <SolSection title="在用的软件和设备，原样接进来" img={{ src: "/scene/park-lowvolt.webp", alt: "两位工程师在弱电机房对照系统图纸" }} tone="mist"
        sub="楼宇系统和物业系统分两类接：一类接数据，一类交给 AI 来用。">
        <div className="sys-cat">
          {CATALOG.map((c) => (
            <section key={c.tag} aria-label={c.tag}>
              <h3>{c.tag}</h3>
              <dl>{c.rows.map((r) => <div key={r[0]}><dt>{r[0]}</dt><dd>{r[1]}</dd></div>)}</dl>
            </section>
          ))}
        </div>
        <SolVerdict>你在用的系统和设备，原样接进来就能用，不替换。</SolVerdict>
      </SolSection>

      <SolSection title="已经在用钉钉、飞书、企业微信，正好" img={{ src: "/scene/im-chat.webp", alt: "物业主管在走廊里用手机查看工作群消息" }}
        sub="员工不换工具、不改习惯，账号与组织架构沿用现有体系。">
        <SolCols items={[
          { meta: "群机器人", title: "群里多一个助手", body: "业主在群里发一条报修，助手收进来、建单、派工，进度发回群里。" },
          { meta: "对话问数", title: "对话入口不变", body: "管理层还在原来的对话框里问「本月哪个项目能耗异常」，答案按统一口径算出来。" },
          { meta: "表格互通", title: "两边看到同一份数", body: "与多维表、智能表格双向同步，日报、周报、台账在两边是同一份数。" },
        ]} />
        {/* 2026-12-07 GEO 协同接入任务：回答「用飞书、钉钉或企微，能接入 AI 吗？自带的 AI 够不够？」。
            只对类别说（协同平台自带的办公 AI），不点名任何产品；边界口径取自本页「能做什么，有授权」段。 */}
        <div className="sys-split" id="im-ai">
          <h3>平台自带的 AI 和 AI 物业经理，各做什么</h3>
          <p>只做会议纪要、文档总结和制度问答，协同平台自带的办公 AI 就够用。要把报修写进工单、跨系统查数、跟进超时，需要读写物业业务系统，这一段由 AI 物业经理来做。</p>
          <SolTable head={["要做的事", "平台自带的办公 AI", "AI 物业经理"]} rows={[
            ["会议纪要、文档总结、制度问答", "够用", "不需要另外上"],
            ["群里的报修变成工单", "能读懂消息，工单要另有人录进物业系统", "识别报修、生成工单，人确认后派出，进度发回群里"],
            ["跨工单、停车、收费查数", "需要先把物业业务系统接进来、统一口径", "从接入的业务系统取数，回答标明口径与来源"],
            ["工单超时跟进", "可以提醒，催办和升级要人来做", "按规则自动催办，超时升级到对应负责人"],
          ]} />
          <ul className="sys-split__bounds">
            <li><b>入口不变</b>员工和管理层仍在钉钉、飞书、企业微信里说话、提问，账号与组织架构沿用现有体系。</li>
            <li><b>只用授权的系统</b>查信息直接做；发出去、扣到钱、动到设备的动作，先经人批准。</li>
            <li><b>结果写回原系统</b>工单结果写回在用的工单系统，不另起一套台账。</li>
          </ul>
        </div>
        <SolMore>具体做法见 <Link href={sysHref("workorder")}>工单系统</Link>（群消息成单、超时升级）和 <Link href="/solutions/ask-data">物业智能问数</Link>（跨系统查数）。为什么协同平台和行业系统谁也离不开谁，见 <Link href="/insights/general-platform-vs-industry-agent">这篇行业研究</Link>；和腾讯 WorkBuddy 等产品的区别，见 <Link href="/products/fmclaw/compare">产品对比</Link>。</SolMore>
      </SolSection>

      <SolSection title="能做什么，有授权" img={{ src: "/scene/approve-phone.webp", alt: "区域经理在手机上确认一笔申请" }} tone="mist"
        sub="AI 拿到的不是整个系统，而是明确授权的几个动作。">
        <SolTable head={["动作类型", "怎么执行", "例子"]} rows={[
          ["查信息、算数据、写草稿", "AI 直接做", "查某户缴费记录，汇总本月工单，起草一条群通知"],
          ["发出去、扣到钱、动到设备", "先经人批准再执行", "向业主群发通知，给某户退费，远程开门或停一台设备"],
          ["收回授权", "立即生效", "该动作当场不可用，已有记录保留，可随时复核"],
        ]} />
      </SolSection>

      <SolSection title="怎么开通，怎么收费">
        <SolCols items={[
          { meta: "按模块开通", title: "从一个系统开始", body: "先开最急需的那一个，跑出效果再加别的，不用一次买齐。" },
          { meta: "按用量计费", title: "用多少，付多少", body: "团队版按项目与账号容量一次性启用，之后按实际用量付费；只接收报告的人不计账号。" },
          { meta: "价格", title: "个人版免费开始", body: <>项目团队版 19,800 元起；上线服务、数据接入与硬件按项目报价，见 <Link href="/pricing">价格</Link>。</> },
        ]} />
      </SolSection>

      <SolSection title="它在 FMClaw™ 里的位置" tone="mist"
        sub="项目大脑决定看什么，工作流引擎决定什么时候用哪个系统，控制台保证用得可控。">
        <BrainMap current="toolbox" />
      </SolSection>

      <SeoFaq
        heading="关于 AI 物业管理系统，常被问到的问题"
        serviceName="AI 物业管理系统 · FMClaw™ 工具箱"
        serviceDesc="按一栋楼的运营分四组，共 17 个系统。设施设备运维：楼宇自控与能耗、视频监控 AI 预警、消防巡查。物业服务：工单系统、保洁管理、服务感知、巡更、品质巡查、工时考勤、空间标准。用户服务：报事报修与业主小程序、门禁访客、停车。经营管理：收费、报表大屏、采购、合同结算。系统之间数据互通，由 AI 主动推进日常工作；按模块开通，已有系统原样接入。"
        items={[
          { q: "AI 物业管理系统有哪些功能？", a: "按一栋楼的运营分四组，共 17 个系统。设施设备运维：楼宇自控与设备能耗（异常直接变工单）、视频监控 AI 预警（AI 帮人看预警）、消防巡查（记录自动生成）。物业服务：工单系统（所有要处理的事进同一个工单池）、保洁管理（每次保洁有记录，照片 AI 评分）、服务感知、安保巡更。还有品质巡查与飞行检查、工时管理与考勤排班、空间与服务标准。保洁、安保、工程共用一套点位传感器和智能工牌。用户服务：报事报修与业主小程序（一句话报修，进度随时问）、门禁与访客、停车场管理。门禁故障自动派单，停车日报每天自动发给项目经理。经营管理：物业收费（业务发生自动出账）、报表与数据大屏、采购库存、合同与供应商结算。" },
          { q: "AI 物业管理系统和智能体楼宇是什么关系？", a: "工具箱里的系统是产品，可以单独开通。智能体楼宇（Building AI）是把一栋已建的楼整体交给智能体运营，用到的是同一套系统。楼宇自控、消防、门禁、停车接进来，物业服务和用户服务的工单由智能体跟进。先开一个系统，以后做整栋楼时直接复用。" },
          { q: "巡更、保洁、工程要各装一套感知设备吗？", a: "不用。点位传感器装一次，保洁、工程、安保共用，每人戴一张智能工牌；已经给保洁布了点位的项目，安保加工牌就能做巡更和消防巡查。系统只记录每个服务点位谁来过、停留多久，用来证明服务做了、核算工时。" },
          { q: "AI 物业管理系统和智慧物业系统有什么区别？", a: "一句话：以前人用系统，现在 AI 用系统。智慧物业系统把物业工作搬到线上，录入、派单、催办、做报表仍然靠人在系统里点。AI 物业管理系统里，这些事由 AI 在系统里推进：报修自动建单、派单、催办、超时升级，日报自动写好送到项目经理手上，人负责确认和到场处理。" },
          { q: "和楼宇自控（BA）、IBMS 集成平台有什么区别？", a: "楼宇自控和 IBMS 负责把设备连起来、把数据显示出来，告警和曲线仍要人盯。区别在数据怎么用：这里把楼宇自控、视频监控、消防和能耗的数据接进同一个平台一起看，AI 判断哪些是真问题，直接变成工单派人，处理完再核对。原有系统只读接入、照常运行。数据打通、AI 来跟，楼才真正智能体化。" },
          { q: "AI 物业管理系统和解决方案是什么关系？", a: "系统是产品，解决方案是组合。工单、收费、停车、服务感知等 17 个系统可以单独开通；解决方案把其中几个组合起来，回答某类客户的一个具体问题。例如物业服务监督与考核，用的是服务感知、品质巡查、合同结算和空间标准；智能体楼宇，用的是楼宇自控、视频监控、消防巡查、门禁和停车。所有系统接在同一个项目大脑上，先开一个，以后加方案时直接复用。" },
          { q: "已经有物业管理系统了，还能用吗？", a: "能。在用的物业 ERP、收费、停车、门禁、楼宇自控和钉钉、飞书、企业微信原样接入，不替换；AI 读取现有数据推进工作，结果写回原系统，缺什么模块再补什么。" },
          { q: "物业公司用飞书、钉钉或企业微信，能接入 AI 吗？平台自带的 AI 够不够？", a: "能接入，够不够看要做什么。会议纪要、文档总结、制度问答，平台自带的办公 AI 就够用。要把群里的报修写成工单、跨工单和停车等系统查数、跟进超时，就需要读写物业业务系统，这是 AI 物业经理做的事。入口仍在原平台，只调用企业授权的系统，结果写回在用的工单系统。" },
          { q: "没有任何系统，能直接用吗？", a: "能。直接开通需要的模块，不用先采购一套物业软件；建议从工单、收费、停车这类最常用的开始。" },
          { q: "业主和租户要下载 App 吗？", a: "不用。业主和租户可以用小程序，也可以直接在微信群里说话报修、查账单、查进度。" },
          { q: "门禁的人脸数据怎么处理？", a: "人脸只在本人同意后录入，用于本项目的通行；也可以用刷卡、NFC 或二维码。" },
          { q: "AI 会不会乱操作？", a: "不会。查信息、算数据可以直接做；发出去、扣到钱、动到设备的动作，先经人批准；每一次操作都有记录，收回授权立即生效。" },
          { q: "AI 物业管理系统多少钱？", a: "个人版免费开始；团队版按项目与账号容量一次性启用，之后按实际用量付费，项目团队版 19,800 元起；上线服务、数据接入与硬件按项目报价，详见价格页。" },
        ]}
      />

      <FmFoot updated="2026-12-12" />

      <SolEnd
        title={["从最急需的一个系统开始，", "用你的数据跑一遍"]}
        sub="楼宇自控、工单、停车、巡更或考勤工时，选一个先跑起来。"
        cta={{ href: `/contact?intent=demo&from=${PATH}`, label: "预约演示" }}
        alt={<>继续了解：<Link href="/products/fmclaw/ontology">项目大脑</Link> · <Link href="/products/fmclaw/workflow-engine">工作流引擎</Link> · <Link href="/products/fmclaw/agent-runtime">控制台</Link> · <Link href="/pricing">价格</Link></>}
      />
    </SolPage>
  );
}
