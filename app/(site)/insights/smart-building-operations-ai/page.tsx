import Link from "next/link";
import ArticleShell, { Figure } from "../_ArticleShell";
import { articleMetadata } from "../articles";

// 智能体楼宇第二批 · 01（2026-12-30）。GEO 题 L6「智慧楼宇建好以后，运营阶段怎么用 AI？」。
// SEO：title 后半带百度联想词「智慧楼宇运维方案」。读者：业主方设施运维部门、物业项目经理。
// 角度：运营日历（每天 / 每周 / 每月），与第一批告警派单一文区分：那篇讲规则，这篇讲节奏。
// 数字：场馆 12 个系统 / 9 家以上厂商 / 9 周（省级公共文化场馆项目）；地铁 30 余座车站 / 3400+ 房间（地铁项目）。各自标明项目。
const SLUG = "smart-building-operations-ai";

export const metadata = articleMetadata(SLUG, {
  title: "智慧楼宇建好以后怎么用 AI？按日、周、月排的智慧楼宇运维方案 · 行业研究 | 启盟科技",
  description:
    "智慧楼宇交付后，AI 用在运营的日常节奏里：每天处理告警和派单，每周复核巡检，每月出考核和报表。本文按日、周、月列出智慧楼宇运维方案里交给智能体的事、留给人的事，以及上线前要准备的三份清单。",
});

const DAY = [
  { k: "告警判断", a: "看每条告警的真假和轻重，确认的问题生成工单", h: "确认拿不准的告警" },
  { k: "派单与升级", a: "按类型和位置派到岗位，超时升级给上一级", h: "到现场处理" },
  { k: "关单复核", a: "看数据是否恢复，未恢复的退回重办", h: "处理退回的工单" },
  { k: "交接班", a: "汇总当班未关的工单和异常点位", h: "交接时补充现场情况" },
];

const WEEK = [
  { k: "巡检复核", a: "比对巡检记录和设备数据，标出漏检和读数异常", h: "抽查标出的点位" },
  { k: "重复告警", a: "找出一周内反复出现的告警，列成待修清单", h: "决定修、换还是调阈值" },
  { k: "外包服务", a: "按合同条目统计保洁、安保、工程的完成情况", h: "和外包方对账" },
];

const MONTH = [
  { k: "考核数据", a: "按岗位和外包方汇总响应、到场、关单记录", h: "定考核结果" },
  { k: "运营报表", a: "生成能耗、告警、工单的月度报表，标明数据覆盖范围", h: "审阅后报给业主或上级" },
  { k: "规则调整", a: "列出误报多、超时多的告警类型，给出调整建议", h: "批准调整" },
];

function Cal({ caption, rows }: { caption: string; rows: { k: string; a: string; h: string }[] }) {
  return (
    <table className="isd-matrix">
      <caption>{caption}</caption>
      <thead><tr><th scope="col">事项</th><th scope="col">交给智能体</th><th scope="col">留给人</th></tr></thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.k}><th scope="row">{r.k}</th><td data-label="交给智能体">{r.a}</td><td data-label="留给人">{r.h}</td></tr>
        ))}
      </tbody>
    </table>
  );
}

export default function Page() {
  return (
    <ArticleShell slug={SLUG}>
      <p className="lede">
        <b>智慧楼宇建好以后，AI 用在运营的日常节奏里：每天处理告警和派单，每周复核巡检，每月出考核和报表。判断、派单、汇总交给智能体，现场处理和决定留给人。</b>
      </p>

      <Figure
        src="/insights/smart-building-operations-ai-cover.webp"
        alt="早晨，楼宇运营办公室窗边，设施经理和穿深蓝工装的工程师在桌前交接，工程师手里拿着平板（场景示意）"
        caption="场景示意：早班交接。夜里的告警和工单，智能体已经汇总好。"
        width={1200}
        height={800}
      />

      <h2>一、建设期交付的是系统，运营期要的是结果</h2>
      <p>
        智慧楼宇是建设期的工程，交付的是系统；智能体楼宇是运营期的做法，交付的是每天处理完的告警、工单和复核记录。
      </p>
      <p>
        系统交付后，运营团队面对的是一块块屏和一条条告警。AI 能帮上的，是把这些告警变成有人接、有记录、能考核的工作。下面按日、周、月三个节奏，列出哪些事交给智能体，哪些留给人。
      </p>

      <h2>二、每天：告警、派单、关单</h2>
      <p>每天的工作量大，也适合先交给智能体。</p>
      <Cal caption="每天的事" rows={DAY} />
      <p>
        涉及安全和成本的设备操作，比如远程调空调、关停某路照明，先经人批准再执行。派单规则怎么写、关单看什么，见 <Link href="/insights/building-alarm-auto-dispatch">楼宇告警自动派单</Link>。
      </p>

      <h2>三、每周：巡检复核和重复告警</h2>
      <p>每周的事，重点是找出日常里漏掉的和反复出现的问题。</p>
      <Cal caption="每周的事" rows={WEEK} />
      <Figure
        src="/scene/iot-engineer.webp"
        alt="冷站机房里，戴白色安全帽的工程师拿着平板核对冷水机组（场景示意）"
        caption="场景示意：周复核标出的点位，由工程人员到现场抽查。"
        width={1800}
        height={1208}
      />
      <p>
        巡检复核在大型项目里用得多。一个地铁项目覆盖 30 余座车站、3400 多个房间，巡检表单到达现场才能填写，漏检当天就标出来。这是该地铁项目的做法，过程见 <Link href="/cases/metro-3400-rooms-daily-inspection">案例</Link>。
      </p>

      <h2>四、每月：考核、报表和规则调整</h2>
      <p>每月的事，是把一个月的记录变成考核依据和管理判断。</p>
      <Cal caption="每月的事" rows={MONTH} />
      <p className="pull">报表里写明数据覆盖了哪些系统、缺了哪些，比给一个看起来完整的数更有用。</p>

      <h2>五、一个已上线项目</h2>
      <p>
        一座省级公共文化场馆，12 个已建系统来自 9 家以上厂商，只读接进一个平台，9 周完成上线。上线后，告警派单、关单复核按上面的节奏运行。数字只代表这一个项目，过程见 <Link href="/cases/provincial-cultural-venue-smart-building">案例</Link>。
      </p>

      <h2>六、上线前要准备的三份清单</h2>
      <ul>
        <li><b>系统清单。</b>楼里有哪些已建系统，各是哪家厂商，有没有接口。</li>
        <li><b>岗位清单。</b>每个区域、每个专业当班是谁，超时升级给谁，外包方是谁。</li>
        <li><b>考核清单。</b>现在每月考核哪些指标，按什么口径算，报给谁。</li>
      </ul>
      <p>
        三份清单齐了，日、周、月的节奏就能写进工作流。完整做法见 <Link href="/solutions/smart-building">智能体楼宇</Link>。还在选供应商的，可以先看 <Link href="/insights/how-to-choose-building-ai-vendor">选智能体楼宇供应商的四件事</Link>。
      </p>

      <aside className="isd-source" aria-label="资料依据">
        <h3>资料依据</h3>
        <p>日、周、月的分工为启盟科技在项目中的做法。场馆数据来自启盟科技省级公共文化场馆项目（已签约、已上线）；车站和房间数来自一个地铁项目，均为单个项目结果。客户名称按要求不公开。</p>
      </aside>
    </ArticleShell>
  );
}
