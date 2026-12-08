import Link from "next/link";
import BeforeAfter from "../BeforeAfter";
import "../scenarios.css";
import { pageMetadata } from "@/lib/pageMetadata";
import SeoFaq from "@/components/SeoFaq";

export const metadata = pageMetadata("/scenarios/dispatch", {
  title: "物业智能派单 · 自动定级按负载派单｜FMClaw™ 加速营场景",
  description:
    "物业智能派单场景：报修工单进来自动定位、定级，按技能与负载派给合适的人，超时自动升级，人只需确认或改派。适用于住宅、写字楼和园区的客服与工程部门。",
});

export default function Page() {
  return (
    <main className="scenario-page scx">
      {/* HERO */}
      <section className="phero">
        <div className="hero-mesh"></div>
        <div className="wrap">
          <div className="crumb reveal"><Link href="/workshop">FMClaw™ 加速营</Link> / 适用场景 / 智能派单</div>
          <span className="eyebrow reveal">适用场景</span>
          <h1 className="reveal">智能派单</h1>
          <p className="lead reveal">工单进来自动定位、定级，按技能与负载派给合适的人，超时自动升级，人只需确认或改派。</p>
        </div>
      </section>

      {/* 使用前 / 使用后 */}
      <BeforeAfter
        metricBefore="凭经验派 · 电话催"
        metricAfter="规则自动派 · 超时升级"
        steps={[
          { name: "分派", before: "接单先在脑子里想派给谁，凭经验。", after: "自动定位、定级，按技能与负载派给合适的人。", tag: "即时 · 均衡" },
          { name: "通知", before: "打电话分活，忙闲不均、容易漏派。", after: "工具自动派单并给双方通知。", tag: "到位" },
          { name: "跟踪", before: "靠人催，超时了才发现，没反馈。", after: "超时自动升级，办完有回执。", tag: "跟到关闭" },
        ]}
        gains={[
          { k: "更快", b: "找人、打电话，慢", a: "工单进来即定级派出" },
          { k: "更均衡", b: "凭经验，忙闲不均", a: "按技能与负载分配" },
          { k: "跟到关闭", b: "超时才发现，没反馈", a: "双向通知，超时自动升级" },
        ]}
        note={`AI 接了派给谁、为什么是他、超时怎么办；人保留确认与改派的权力。它把散在各人脑子里的调度判断，收拢成一处看得见、可追溯的派单。`}
        solutionHref="/solutions/operations"
      />

      <SeoFaq
        heading="关于智能派单，你可能想问"
        items={[
          { q: "智能派单会不会派错人？", a: "会有派错的情况，所以人保留确认与改派的权力。AI 按技能与负载给出分派建议并说明理由，主管觉得不合适可以直接改派，改派同样有记录可查。" },
          { q: "上智能派单，要先换掉现在的工单系统吗？", a: "不用。派单能力接在现有的钉钉／飞书／企微协作流程上，工单从哪里来还从哪里来，变化只发生在「派给谁」这一步。" },
          { q: "派单规则是固定的，还是可以按项目调？", a: "可以按项目调。技能标签、负载上限、超时升级时限都是项目可配置的规则，先按现状跑一版，再按实际结果微调。" },
        ]}
      />

      {/* 收口 CTA */}
      <section className="endcta">
        <div className="wrap">
          <h2 className="reveal">想在你自己的数据上，跑通这个场景？</h2>
          <p className="reveal">带上你的真实数据，来一次 FMClaw™ 加速营，当场把它跑通。</p>
          <div className="cta-row reveal"><Link href="/workshop" className="btn btn-primary">预约 FMClaw™ 加速营 →</Link><Link href="/agents" className="btn btn-ghost">查看四个行业智能体</Link></div>
        </div>
      </section>
    </main>
  );
}
