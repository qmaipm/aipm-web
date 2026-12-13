// app/(site)/cases/coworking-supplier-reconciliation/page.tsx
import CaseShell, { CaseFit, CaseFriction, CaseWins, CaseSection, CaseFlow, CaseCompare, CaseNote, CaseQuote, CaseShift, CaseFig } from "../_CaseShell";
import { getCase } from "../cases";
import { pageMetadata } from "@/lib/pageMetadata";

const c = getCase("coworking-supplier-reconciliation");
export const metadata = pageMetadata("/cases/coworking-supplier-reconciliation", { title: `${c.seoTitle} | 启盟科技`, description: c.metaDescription });

export default function Page() {
  return (
    <CaseShell slug="coworking-supplier-reconciliation">
      <CaseSection eyebrow="成果概览" title="服务标准从纸面落到每一天的执行里">
        <CaseWins items={[
          "服务计划与服务次数全部量化",
          "FMClaw™ 替代人盯人巡场，人只去有问题的地方",
          "供应商考核转向真实执行与质检数据",
          "10 多家供应商的账单来自同一份执行数据",
        ]} />
      </CaseSection>

      <CaseSection eyebrow="客户面临的问题" title="标准写得再好，落不了地就只是文件" mist>
        <p>这家企业要回答的第一个问题不是成本，而是标准。它是一家全球化共享办公巨头，从全球总部独立运营后，运营成本的压力直接落到 FM 部门头上。要判断成本定得合不合理，得先知道花大力气制定的服务标准在全国近 90 个社区执行得怎么样。</p>
        <p>传统 FM 管理答不上这个问题。标准写在文件里，到了不同城市、不同供应商手里各人有各人的理解。执行了没有、执行得怎么样，没有持续的数据可依。标准跟实际成本、实际质量之间的关系，没有一个人说得清楚。</p>
        <p>第二个问题是编制在收缩，而原来的现场管理方式是人盯人。管理者一个社区一个社区地巡场，一天最多跑两三个。在北京、上海这样的城市，单次巡检的人力成本相当可观，覆盖面却很有限。</p>
      </CaseSection>

      <CaseSection eyebrow="AI 做了什么" title="先把标准变成数据，管理才能不靠腿">
        <p>启盟不改标准，改的是标准的存在方式。顺序是三步：先把标准量化，再替代人盯人巡场，最后才是供应商考核。</p>
        <CaseShift
          before={{ steps: ["标准写在文件里", "管理者逐个巡场", "考核靠数人头"] }}
          after={{ steps: ["标准拆成计划和次数", "执行每天进系统", "人只去有问题的地方", "按执行数据考核"] }}
          point="服务标准能不能落地，取决于它能不能被核对。先把标准变成数据，成本和考核才有讨论的基础。"
        />
        <CaseFlow steps={[
          { k: "服务标准量化", d: "在每个社区部署对应的 IoT 产品，把服务标准拆成系统里可核对的服务计划与服务次数：哪个点位、什么频次、做什么动作。" },
          { k: "替代人盯人巡场", d: "各社区执行情况每天进入系统，管理者坐在办公室看全国数据，人只去数据显示有问题的地方。" },
          { k: "供应商过程考核", d: "考核从数人头转向看真实的服务执行与质检数据：做没做、做了几次、做得怎么样。" },
          { k: "账单同源生成", d: "结算依据直接来自同一份服务执行数据，账单生成、审批与请款函回填 OA 交给系统。" },
        ]} />
        <p>标准不再依赖每个人的理解，所有社区执行的是同一套数字化标准。执行到什么程度，系统每天都在记录。</p>
        <CaseFig
          src="/cases/scene-coworking.webp"
          alt="清晨还没有会员到达的共享办公空间，保洁员在长条木桌前擦拭桌面，入口立柱上装着一个小型传感器"
          caption="场景还原：开门前，保洁员按服务计划清洁共享工位，立柱上的传感器记下这一次服务，这条记录就是后面考核和账单的依据。"
          maxWidth={640}
          w={1120}
          h={632}
        />
        <p>管理覆盖面从一天两三个社区变成了全部社区，编制收缩没有让管理失守。</p>
      </CaseSection>

      <CaseFriction
        title="标准不是平台定的"
        expected="客户希望我们直接给出一套服务标准，把平台当成标准的来源。"
        actual="这一点前期反复讨论了很多次。客户方的顾虑很实在：我才是服务专家，凭什么说你的标准比我高。认知上的分歧比执行层面的阻力大得多。"
        resolution="把话说清楚：标准由客户定，AI 只提供由数据沉淀出的建议、由客户决策。等双方对齐服务标准就是服务计划、频次、SOP 的组合，落地反而很顺。"
      />

      <CaseQuote by="该企业总部运营总监" scope="负责范围：全国近 90 个社区的 FM 服务标准、成本与 10 多家供应商">
        “以前标准是我们写的，执行是别人理解的，中间发生了什么没人说得清。现在标准执行得怎么样，数据每天都在回答，成本合不合理，我们第一次有了讨论的依据。”
      </CaseQuote>

      <CaseSection eyebrow="结果" title="标准可核验之后，成本才谈得上合理">
        <p>变化在于次序被摆正了：先看清标准执行得怎么样，再谈成本定得合不合理。服务计划与服务次数量化后，这家企业能把服务标准和实际成本、实际质量放在同一张桌子上讨论。</p>
        <CaseCompare
          label="标准与成本"
          rows={[
            { k: "服务标准", before: "写在文件里", after: "系统里可核对的计划与次数" },
            { k: "执行情况", before: "各城市各自理解", after: "全部社区同一套，每天记录" },
            { k: "现场管理", before: "人盯人，一天两三个社区", after: "看数据，只去有问题的地方" },
            { k: "供应商考核", before: "数人头加印象", after: "真实执行与质检数据" },
          ]}
        />
        <p>哪些标准执行到位、哪些定得过高或过低，有据可依。应对成本压力不再是拍脑袋砍预算。</p>
        <p>管理方式的变化同样留了下来。FM 团队用更少的人管住了全国近 90 个社区的现场，10 多家供应商按同一把尺子被衡量。对认真干活的供应商，这同样是件好事，服务做了就是做了，不再靠印象分高低。</p>
        <CaseNote>
          口径说明：本页数字为该项目的部署与运行规模统计，不含结算周期类指标。
        </CaseNote>
      </CaseSection>
      <CaseFit slug="coworking-supplier-reconciliation"
        fit={[
          "同一套服务标准要在很多个分散站点执行，各城市、各供应商理解不一",
          "管理编制在收缩，而现场管理方式还是人盯人巡场",
          "需要先看清标准执行得怎么样，才能判断成本定得合不合理",
        ]}
        unfit={[
          "服务标准本身还在频繁变动，量化的对象不稳定，系统会跟着反复改",
          "供应商结算口径由总部或第三方锁定，账单同源生成落不了地",
          "只想压价：它给出的是标准与成本的对应关系，不是一把砍预算的刀",
        ]}
        cost={[
          { k: "标准不改", d: "改的不是标准本身，是标准的存在方式。" },
          { k: "按站点分批", d: "先在几个成本压力最大的城市跑通，再铺开。" },
        ]}
      />
    </CaseShell>
  );
}
