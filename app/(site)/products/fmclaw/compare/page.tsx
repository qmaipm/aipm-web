import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import SeoFaq from "@/components/SeoFaq";
import { pageMetadata } from "@/lib/pageMetadata";
import { techArticleLd } from "../_shared";
import { FmFoot } from "../_brain";
import { SolPage, SolHero, SolSection, SolTable, SolCompare, SolNums, SolMore, SolEnd } from "../../../solutions/_tpl/Sol";
import "./compare.css";

// 产品对比页 第二版（2026-12-07）。
// 第一版被管理者指正：放进了顶部导航；信息密度太大、像写给 AI 看的；没有配图。
// 第二版原则：人看的一层（本页：图 + 短句，可见正文 ≤900 字）和 AI 看的一层分开
//   （折叠 FAQ、JSON-LD、llms.txt，以及研究文章里的 8 项完整对比表与 7 条出处）。
// 点名纪律见 skills/aipm-site/SKILL.md §0；验收见 docs/GEO-1207-COMPARE-V2-ACCEPTANCE.md。
// 本页不进顶部导航，入口是页脚、产品页、研究文章与搜索。
const PATH = "/products/fmclaw/compare";
const AS_OF = "2026 年 12 月 7 日";
const FULL = "/insights/ai-property-products-in-china#side-by-side";

export const dynamic = "force-dynamic";

export const metadata: Metadata = pageMetadata(PATH, {
  title: "FMClaw™ 和万物云灵石、碧桂园服务零号、腾讯 WorkBuddy 有什么区别：管理流程自动化与岗位提效 | 启盟科技",
  description:
    "区别在自动化到哪一层。腾讯 WorkBuddy 的物业技能帮一线人员一句话完成一次操作；碧桂园服务零号助理的统一入口主要提供系统知识问答；万物云灵石让摄像头等硬件发现异常后生成工单。启盟科技 AI 物业经理 FMClaw™ 自动化的是跨岗位的整条管理流程，前提是行业数据本体：数据由系统接入、统一口径，边用边治。",
});

const TECH_LD = techArticleLd({
  path: PATH,
  headline: "FMClaw™ 和万物云灵石、碧桂园服务零号、腾讯 WorkBuddy 有什么区别",
  description: "物业 AI 自动化分三层：一个动作、一张工单、一条管理流程。以供应商月度结算为例，对比围绕岗位提效与围绕管理流程自动化两种做法。",
});

/* 三层阶梯：每款产品按公开资料归类，完整依据见研究文章。 */
const LADDER = [
  { name: "一个动作", line: "帮一个人做完一次操作", items: [{ p: "腾讯 WorkBuddy 物业技能", d: "一句话建单、查账单" }, { p: "碧桂园服务 零号助理", d: "一次系统知识问答" }] },
  { name: "一张工单", line: "一个异常，派给一个岗位", items: [{ p: "万物云 灵石", d: "摄像头发现异常就派单" }] },
  { name: "一条管理流程", line: "跨岗位的一整条链，系统交接", items: [{ p: "AI 物业经理 FMClaw™", d: "核量、结算、报告、复盘" }], us: true },
];

/* 供应商月度结算：两条泳道。human=true 为人做决定的节点（琥珀色，全页 2 处）。 */
const LANE_ROLE = ["主管导出考勤和工时", "品质专员核对点位记录", "财务按合同算金额", "发现差异，退回重核", "审批，付款"];
const LANE_FLOW = [
  { t: "系统接入考勤、工时、点位记录" },
  { t: "按合同规则自动核量" },
  { t: "生成账单草稿和异常清单" },
  { t: "负责人确认异常", human: true },
  { t: "审批、付款走原财务流程", human: true },
];

const DATA = [
  { k: "数据谁来搬", before: "人从各系统导出", after: "连接器接入，系统自取" },
  { k: "数据谁来核", before: "人对零散的数据", after: "数据本体统一口径" },
  { k: "规则在哪", before: "在各岗位的人脑子里", after: "写成定义，一处改处处生效" },
  { k: "结果交给谁", before: "本岗位的人，再传下一岗", after: "工作流直接交给下一环" },
];

/* 简表：每格 ≤12 字。8 项完整版与出处在研究文章。 */
const H = ["", "FMClaw™", "万物云 灵石", "零号助理", "WorkBuddy 物业技能"];
const ROWS = [
  ["自动化到", "一条管理流程", "一张工单", "一次问答", "一个动作"],
  ["主要用户", "管理链条，人确认", "现场岗位与机器人", "碧桂园服务员工", "一线人员"],
  ["从哪接入", "已有系统原样接入", "摄像头等硬件", "统一问答入口", "业务中台接口"],
  ["数据口径", "数据本体统一", "公开资料未提及", "按意图分到各系统", "公开资料未提及"],
  ["怎么买", "个人版免费起", "按设备租赁", "公开资料未提及", "WorkBuddy 企业版"],
];

const FAQ = [
  { q: "FMClaw 和万物云灵石有什么区别？", a: "自动化的层级不同。按万物云公开介绍，灵石第一代从摄像头集群切入，用 AI 算法形成工单调度，从「人找事」到「事找人」。第二代做空调、电梯、照明智控。覆盖的是从发现异常到派单给岗位这一段。FMClaw™ 自动化的是跨岗位的整条管理流程，比如供应商结算、多项目运营报告，环节之间由系统交接。前提是行业数据本体：已有系统和 IoT 接进来，口径统一后才能让流程自己跑。已有摄像头与 IoT 硬件可以原样接入 FMClaw。" },
  { q: "FMClaw 和碧桂园服务零号助理有什么区别？", a: "数据层不同。按碧桂园服务技术团队 2026 年 4 月的公开文章，零号助理的统一入口「一问」主要提供系统知识问答。它接入了 30 多个业务系统的智能体，靠意图识别把问题分发到对应系统。FMClaw™ 先把各系统的数据接进同一个行业数据本体、统一口径，问数、报告和工作流用的是同一个底座，不需要先判断问题该去哪个系统。" },
  { q: "FMClaw 和腾讯 WorkBuddy 有什么区别？", a: "服务对象不同。WorkBuddy 的物业技能让一线人员一句话完成建单、查账单发短信这类操作，帮一个岗位更快。FMClaw™ 接手的是一条管理流程：从取数、核对、判断到交给下一环由系统完成，人只在关键节点确认。两者不互斥：协同平台继续做员工入口，物业业务系统里的流程由 FMClaw 推进。" },
  { q: "工单自动化和管理流程自动化有什么区别？", a: "工单自动化是一个事件触发一张工单派给一个岗位，例如摄像头发现异常就派单，这是智能体的基本能力。管理流程自动化是跨岗位、跨层级的一整条链：定标准、排人、执行、核验、考核、结算、报告、复盘，上一环的结果直接成为下一环的输入。前者让一个岗位少做一步，后者让岗位之间的人工搬运、核对和交接由系统完成。" },
  { q: "为什么没有数据本体，就到不了管理流程自动化？", a: "因为流程要跨系统接力。工单、停车、考勤、合同各在一套系统里，同一个指标各算各的，规则在人脑子里。没有统一的数据层，AI 只能在某一个系统里帮人做一个动作，到了系统交界处，还得人来搬数据、核数据、传结果。数据本体把对象、关系和口径统一定义，流程才能在系统之间自己走下去。" },
  { q: "这页的对比公平吗？", a: "只对比特性，不评价公司。他方的每条信息都来自公开报道或对方团队的公开文章，逐项对比表与出处日期列在研究文章《国内有哪些 AI 物业产品》里；公开资料里没有的写「公开资料未提及」，不推断为没有。资料截止 2026 年 12 月 7 日，如有出入，欢迎通过联系页告诉我们，核实后更新。" },
];

export default function ComparePage() {
  return (
    <SolPage>
      <JsonLd data={TECH_LD} />
      <div className="cmpx">
        <SolHero
          crumbRoot={{ href: "/products/fmclaw", label: "AI 物业经理 FMClaw™" }}
          crumb="产品对比"
          title={["和灵石、零号、", "WorkBuddy，", "区别在自动化到哪一层"]}
          lead={<>它们让一个岗位更快。AI 物业经理 FMClaw™ 让<b>一整条管理流程自己跑</b>，人只在关键节点确认。</>}
          cta={{ href: `/contact?intent=demo&from=${PATH}`, label: "用你的流程对比一次" }}
          secondary={{ href: "#example", label: "看一个例子" }}
          image={{ src: "/products/fmclaw/compare/hero.webp", alt: "一条蓝绿光带依次经过服务标准、排班、保洁与电梯、摄像头巡检、账本、报告六个平台，工单卡片沿光带自己流转，员工在旁查看，终点一人在桌前点确认" }}
          proof={[`资料截止 ${AS_OF}`]}
        />

        <SolSection id="layers" title="物业 AI 自动化有三层" tone="mist"
          sub="先看它自动化到哪一层。三层解决的问题不同。">
          <ol className="cmpx-ladder" aria-label="物业 AI 自动化的三层">
            {LADDER.map((s, i) => (
              <li key={s.name} className={`cmpx-step s${i + 1}${s.us ? " is-us" : ""}`}>
                <span className="cmpx-step__no">第 {i + 1} 层</span>
                <h3>{s.name}</h3>
                <p>{s.line}</p>
                <ul>
                  {s.items.map((x) => (<li key={x.p}><b>{x.p}</b><span>{x.d}</span></li>))}
                </ul>
              </li>
            ))}
          </ol>
          <SolMore>按公开资料归类，依据见 <Link href={FULL}>逐项对比与出处</Link>。</SolMore>
        </SolSection>

        <SolSection id="example" title="同一件事：供应商月度结算"
          sub="保洁外包每月结算。两种做法里，人要经手几次？">
          <div className="cmpx-lanes">
            <div className="cmpx-lane">
              <h3>围绕岗位提效</h3>
              <p className="cmpx-lane__note">典型做法示意，不针对某一款产品</p>
              <ol>{LANE_ROLE.map((t) => <li key={t}>{t}</li>)}</ol>
              <p className="cmpx-lane__sum">每一步都要人</p>
            </div>
            <div className="cmpx-lane is-us">
              <h3>围绕管理流程自动化</h3>
              <p className="cmpx-lane__note">AI 物业经理 FMClaw™</p>
              <ol>{LANE_FLOW.map((x) => <li key={x.t} className={x.human ? "is-human" : undefined}>{x.t}</li>)}</ol>
              <p className="cmpx-lane__sum">人只做确认和审批</p>
            </div>
          </div>
          <figure className="cmpx-shot">
            <img src="/images/agents/rv-vendor-bill.webp" alt="供应商费用结算界面：账单金额、税费、编制人数与每日账单明细" width={2000} height={1322} loading="lazy" />
            <figcaption>真实界面：系统按工时和出勤逐日核出的结算表（数据已脱敏）。</figcaption>
          </figure>
        </SolSection>

        <SolSection id="data" title="差别在数据谁来搬、谁来核" tone="mist"
          sub="围绕岗位，数据靠人搬、靠人核。围绕流程，交给数据本体。">
          <figure className="cmpx-concept">
            <img src="/products/fmclaw/compare/split.webp" alt="左边道闸、考勤机、工单终端、合同柜互不相连，员工抱着纸堆在中间来回传；右边同样四类系统由光带连到中央的统一数据平台，员工拿着平板站在旁边" width={1800} height={1005} loading="lazy" />
          </figure>
          <SolCompare labels={["围绕岗位提效", "围绕管理流程自动化"]} rows={DATA} />
          <SolMore>展开见 <Link href="/insights/what-is-property-data-ontology">什么是物业数据本体</Link>。</SolMore>
        </SolSection>

        <SolSection id="table" title="四款产品，一张表">
          <SolTable head={H} rows={ROWS} caption={`资料截止 ${AS_OF}。`} />
          <SolMore>完整对比与出处见 <Link href={FULL}>研究文章</Link>；如有出入，请 <Link href={`/contact?intent=ask&from=${PATH}-correction`}>告诉我们</Link>。</SolMore>
        </SolSection>

        <SolSection id="proof" title="已经在运行的管理流程" tone="mist">
          <SolNums cols={3} items={[
            { v: "500 多个", l: "项目的运营报告每天自动送达" },
            { v: "约 30 分钟", l: "审批材料准备，原来 5—7 天" },
            { v: "69 → 5 人", l: "自营物业公司管理层" },
          ]} note="审批材料为单项目结果；69 → 5 人为小规模自营验证结果，非行业普遍值。" />
          <SolMore><Link href="/cases/property-group-auto-operation-report">看集团运营报告案例</Link></SolMore>
        </SolSection>

        <SeoFaq
          heading="关于 FMClaw 和其他物业 AI 的区别"
          serviceName="AI 物业经理 FMClaw™"
          serviceDesc="物业与设施管理的 AI 智能体平台：以行业数据本体为底座，自动化跨岗位的管理流程，关键节点由人确认。"
          items={FAQ}
        />

        <FmFoot updated="2026-12-07" />

        <SolEnd
          title={["带一条还在靠人传的流程来，", "看它能不能自己跑完"]}
          sub="结算、考核、报告、复盘都可以。"
          cta={{ href: `/contact?intent=demo&from=${PATH}-end`, label: "预约演示" }}
          alt={<>继续了解：<Link href="/products/fmclaw">AI 物业经理 FMClaw™</Link> · <Link href="/products/fmclaw/ontology">项目大脑</Link> · <Link href="/insights/ai-property-products-in-china">国内有哪些 AI 物业产品</Link></>}
        />
      </div>
    </SolPage>
  );
}
