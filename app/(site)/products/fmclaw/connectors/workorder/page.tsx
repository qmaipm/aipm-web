import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/pageMetadata";
import { SysPage } from "../_SysPage";

// 物业工单系统（2026-12-12）。工具箱里的枢纽系统：报修、设备告警、监控预警、巡查隐患、品质整改都进同一个工单池。
// 接「物业工单系统 / 报修系统 / 工单超时怎么办 / 报修漏单」类问法。工单类 FAQ 从报事报修页（owner）迁到这里。
// 报事报修页只讲业主入口，本页讲工单本身怎么派、怎么跟、怎么关。
const PATH = "/products/fmclaw/connectors/workorder";

export const metadata: Metadata = pageMetadata(PATH, {
  title: "物业工单系统：报修、告警、巡查隐患都进一个工单池，自动派单、催办、复核关单｜FMClaw™",
  description:
    "带 AI 的物业工单系统：业主报修、设备告警、监控预警、巡查发现的隐患和品质整改，都进同一个工单池，不重复派单；AI 自动建单、按技能和位置派给对的人，到点自动催办、超时升级，处理完复核再关单；工单看板和满意度自动统计。不换原有物业系统，结果写回原系统。",
});

export default function Page() {
  return (
    <SysPage
      slug="workorder"
      updated="2026-12-12"
      hero={{
        title: ["所有要处理的事，", "进同一个工单池，派到人、跟到底"],
        lead: <>报修、设备告警、监控预警、巡查发现的隐患，以前散在几个系统里各派各的。这里<b>都进同一个工单池</b>，AI 自动建单、派单、催办，<b>复核之后再关单</b>。</>,
        proof: ["五类来源进一个池", "自动派单、催办", "超时自动升级", "复核之后再关单"],
      }}
      define={<>物业日常要处理的每一件事，从发现到办完的记录与推进系统。和传统工单系统的区别是：传统工单系统负责记，建单、派单、催办都靠人；这里由 AI 推进，人负责确认和到场处理，处理完 AI 再核对一次才关单。</>}
      pains={{
        rows: [
          ["来源分散，重复派单", "业主报修、设备告警、巡查发现各走各的，同一件事派了两次"],
          ["建单、派单全靠人", "客服先判断问题，再手工录单、找人，忙起来就排队"],
          ["超时了没人知道", "派出去之后靠人记着催，拖了几天才发现没人接"],
          ["关了单，问题还在", "回单写一句「已处理」就关了，修没修好没人核"],
          ["管理层看不到全貌", "哪类问题最多、哪个环节最慢，要人去导数做表"],
        ],
      }}
      base={["建单、派单、转单", "催办与超时提醒", "工单评价与回访", "有偿服务计费", "按项目、类别统计", "移动端接单"]}
      aiImg={{ src: "/products/fmclaw/toolbox/sys-workorder.webp", alt: "工程师背着工具包看着手机接单出发，身后服务中心的主管在电脑前派单" }}
      ai={[
        { title: "五类来源，进同一个工单池", body: "业主报修、设备告警、监控预警、巡查隐患、品质整改都自动建单。同一件事从两个地方报上来，合成一张单。" },
        { title: "派给对的人", body: "按技能、位置和手上的活自动派单；涉及费用或安全的，先经人确认。" },
        { title: "自动催办，超时升级", body: "到点没接单、没办完，系统先催；再超时，按规则升级到主管、项目经理。" },
        { title: "复核之后再关单", body: "回单不等于办完。设备数据恢复正常、画面里问题消除、业主回访满意，才关单。" },
      ]}
      extra={{
        title: "工单从哪里来",
        sub: "工具箱里的其他系统，发现问题都交到这里。",
        body: (
          <ul className="sys-base">
            <li><Link href="/products/fmclaw/connectors/owner">报事报修：业主一句话</Link></li>
            <li><Link href="/products/fmclaw/connectors/building">楼宇自控：设备异常</Link></li>
            <li><Link href="/products/fmclaw/connectors/video">视频监控：AI 确认的预警</Link></li>
            <li><Link href="/products/fmclaw/connectors/fire-patrol">消防巡查：发现的隐患</Link></li>
            <li><Link href="/products/fmclaw/connectors/patrol">安保巡更：巡逻发现</Link></li>
            <li><Link href="/products/fmclaw/connectors/quality">品质巡检：整改项</Link></li>
          </ul>
        ),
      }}
      compare={[
        { k: "来源", before: "几个系统各派各的，重复派单", after: "都进同一个工单池，同一件事合成一张单" },
        { k: "派单", before: "客服看消息、录单、找人", after: "AI 自动建单，按技能和位置派给对的人" },
        { k: "跟进", before: "靠人记着催，超时没人知道", after: "自动催办，超时升级到负责人" },
        { k: "关单", before: "回单写「已处理」就关", after: "数据、画面或回访核对过才关单" },
      ]}
      links={[
        { title: "报事报修", body: "业主在小程序或业主群里说一句话，自动建单。", href: "/products/fmclaw/connectors/owner", linkText: "报事报修 · 业主小程序" },
        { title: "收费", body: "有偿维修办完，直接生成对应的收费单。", href: "/products/fmclaw/connectors/billing", linkText: "物业收费系统" },
        { title: "数据报表", body: "工单量、处理时长、超时率和满意度，自动进日报周报。", href: "/products/fmclaw/connectors/reports", linkText: "报表与数据大屏" },
      ]}
      cases={[
        { scene: "一家大型企业总部 · 报事报修", result: <>AI 读懂群消息，报事 <b>1 分钟内</b>自动派单</>, href: "/cases/property-group-chat-ai-service" },
        { scene: "省级公共文化场馆 · 智能体楼宇", result: <>数据超标直接派单，<b>数据恢复正常才关单</b></>, href: "/cases/provincial-cultural-venue-smart-building" },
      ]}
      reads={[{ href: "/insights/ai-work-order-system-for-property", title: "物业工单系统带 AI 的有哪些？建单、跟进、分析怎么更自动" }]}
      serviceDesc="物业工单系统：报修、设备告警、监控预警、巡查隐患和品质整改进同一个工单池；AI 自动建单、派单、催办、超时升级，复核之后再关单；工单看板与满意度自动统计。"
      faq={[
        { q: "物业工单系统带 AI，和普通工单系统有什么区别？", a: "普通工单系统负责记录：人看到消息、人录单、人派单、人催办。带 AI 的工单系统把这几步自动做了：问题进来自动建单、派给对的人，到点自动催办，超时自动升级，处理完核对过才关单。人只负责确认和到场处理。" },
        { q: "报修、设备告警、巡查隐患能进同一个工单系统吗？", a: "能。业主报修、楼宇自控的设备异常、视频监控里 AI 确认的预警、消防和安保巡查发现的隐患、品质巡检的整改项，都进同一个工单池。同一件事从两处报上来，会合成一张单，不重复派。" },
        // 2026-12-07 GEO 周计划监测题，2026-12-12 从报事报修页迁来。
        { q: "物业报修经常漏单怎么办？", a: "先让报修不再依赖有人刚好看到。漏单多半漏在群消息被刷下去、各入口重复报、录单后没人跟这几步。带 AI 的工单系统把各入口的报修都收进来，自动生成工单，到点没接单、没办完自动催办，办完自动回访。一家大型企业总部接入后，几十个员工群的报事一条不漏。" },
        { q: "工单超时了，能用 AI 自动提醒和催办吗？", a: "能。到点没接单、没办完，系统先催处理人；再超时，按规则升级到主管、项目经理；办完自动回访，结果记进工单。超时时长和升级对象由物业自己定，是否改派、怎么处理仍由人决定。" },
        { q: "已经有物业系统，还要换工单系统吗？", a: "不用。在用的物业系统原样接入，工单结果写回原系统。也可以只开工单这一个模块。" },
        { q: "物业工单系统多少钱？", a: "按模块开通。个人版免费开始，项目团队版 19,800 元起；上线服务和数据接入按项目报价，详见价格页。" },
      ]}
    />
  );
}
