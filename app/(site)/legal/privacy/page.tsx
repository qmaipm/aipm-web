import Link from "next/link";
import "./page.css";
import { pageMetadata } from "@/lib/pageMetadata";

export const metadata = pageMetadata("/legal/privacy", {
  title: "隐私政策 | 启盟科技",
  description:
    "启盟科技 · FMClaw™ 隐私政策。我们如何收集、使用、共享与保护你的信息，以及你享有的权利。本页为占位文本，最终以正式版本为准。",
});

export default function Page() {
  return (
    <main className="legalx">
      {/* HERO */}
      <section className="phero">
        <div className="hero-mesh" />
        <div className="wrap">
          <div className="crumb reveal">
            <Link href="/">首页</Link> / 法务 / 隐私政策
          </div>
          <span className="eyebrow reveal">法务</span>
          <h1 className="reveal" style={{ marginTop: "20px" }}>隐私政策</h1>
          <p className="lead reveal">
            我们重视并保护您的个人信息。本隐私政策说明启盟科技及其关联方(以下简称"我们")在您使用 FMClaw™ 平台及相关服务时，如何收集、使用、共享、存储与保护您的信息，以及您可以行使的权利。
          </p>
        </div>
      </section>

      {/* BODY */}
      <section className="band lg-body">
        <div className="wrap">
          <article className="prose reveal">
            <p className="lg-updated reveal">最近更新：本页为占位说明，以正式版本为准</p>

            <p>本页内容为占位文本，仅供原型展示，最终以正式发布的版本为准。我们处理个人信息将遵循《中华人民共和国个人信息保护法》(PIPL)及其他适用的法律法规。</p>

            <h2 id="project-intake">物业委托管理项目评级专用说明</h2>
            <p>项目评级由广州启盟科技有限公司受理。为评估、联系和确认合作，我们处理您主动提交的联系人、联系电话、项目名称、位置及评级选项，并通过邮件发送给受理人员。选了评级项但未提交就离开页面时，已选的评级项和所在城市也会发送给受理人员，不含项目名称、详细地址和联系方式。选择位置时使用高德地图服务，您输入的搜索词和点选的坐标会发送给高德用于查询地址。</p>
            <p>请仅提交有权提供的必要信息。首轮不上传完整合同、身份证或无关客户资料。提交前请阅读<Link href="/partners/delegated-operation/project#data-notice">评级页内的资料使用说明</Link>。如需查询、更正、删除或撤回同意，请联系 liuziwen@aipm.cn 或 020-8985 3580，核验身份后按适用要求处理。</p>

            <h2>一、信息收集</h2>
            <p>我们仅在为您提供服务所必需的范围内收集信息，包括您主动提供的信息（如联系方式、单位与职务、咨询内容）以及在使用过程中产生的信息（如设备信息、日志信息）。我们不会收集与服务无关的信息。</p>

            <h2>二、信息使用</h2>
            <p>我们使用所收集的信息用于提供和改进服务、响应您的咨询与请求、保障服务安全以及履行法定义务。在将信息用于本政策未载明的其他目的前，我们会另行取得您的同意。</p>

            <h2>三、信息共享</h2>
            <p>除取得您的同意、履行法定义务或为提供服务所必需的情形外，我们不会向第三方共享您的个人信息。在涉及委托处理时，我们会与受托方约定保密与安全义务，并对其处理活动进行监督。</p>

            <h2>四、存储与安全</h2>
            <p>我们采取合理且必要的技术与管理措施保护您的信息安全，防止信息的未经授权访问、泄露、篡改或丢失。个人信息的存储期限不超过实现处理目的所必需的时间，法律法规另有规定的除外。</p>

            <h2>五、你的权利</h2>
            <p>在适用法律允许的范围内，您有权查阅、复制、更正、补充或删除您的个人信息，有权撤回此前作出的同意，并有权要求我们解释个人信息处理规则。您可通过本站联系方式与我们联系以行使上述权利。本页为占位说明，具体内容最终以正式版本为准。</p>

            <p style={{ marginTop: "44px", color: "var(--mut)" }}>
              如需行使上述权利或对本政策有任何疑问，欢迎通过<Link href="/contact">联系我们</Link>与我们沟通。
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}
