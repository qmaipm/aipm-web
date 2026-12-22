import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/pageMetadata";
import { POLICY, PARTNER_PATH, PROJECT_PATH } from "@/lib/delegated-policy";
import { AREA_OPTIONS, CITY_TIERS, GUARANTEE_OPTIONS, LOCATION_OPTIONS, RATING_VERSION, STRATEGIC_OPTIONS } from "@/lib/project-rating";
import { mapConfig } from "@/lib/amap-service";
import ProjectTool from "./ProjectTool";
import "../page.css";
// 地图配置在容器启动时注入，每次请求读取，不能在构建时写死
export const dynamic = "force-dynamic";
const SITE = process.env.SITE_URL || "https://www.aipm.cn";
export const metadata = pageMetadata(PROJECT_PATH, {
  title: "物业委托管理项目评级 · 在线提交 | 启盟科技",
  description: `在地图上选择项目位置，按现状选择城市区位、战略属性、管理面积、在岗人数、保障与入住率五项，留下联系人和联系方式，在线提交物业委托管理项目评级。评级规则 V${RATING_VERSION}，结果仅供沟通参考，不代表准入、归属或收益承诺。`,
});
const points = (xs: readonly { label: string; points: number }[]) => xs.map((x) => `${x.label}：${x.points} 分`);
const dimensions: { t: string; d: string; items?: string[] }[] = [
  { t: "区位与战略属性（15 分）", d: "城市区位最高 11 分，战略属性最高 4 分。S 标签额外奖励另行认定。", items: [...points(LOCATION_OPTIONS), ...points(STRATEGIC_OPTIONS).map((x) => `战略属性，${x}`)] },
  { t: "实际管理面积（20 分）", d: "以实际管理面积计算，面积不是一票否决条件。同一区域、同一业主统一委托且能够统一进场运营的项目，可以合并。", items: points(AREA_OPTIONS) },
  { t: "人员编制（45 分）", d: "在岗人数最高 35 分，人员密度最高 10 分。计入自有人员及长期固定外包岗位，不含临时施工与非项目常驻人员。人数先乘城市系数再分档，页面上的选项已换算成实际人数；密度按所选的面积和人数区间估算。", items: Object.values(CITY_TIERS).map((c) => `${c.label}：系数 ${c.coefficient}`) },
  { t: "保障与入住率（20 分）", d: "保障以书面、可执行的安排为准，口头承诺不算。没有保障的项目按实际入住率分档。", items: points(GUARANTEE_OPTIONS) },
];
export default function Page() {
 return <main className="dp">
  <JsonLd data={[
   { "@context":"https://schema.org", "@type":"WebPage", name:"物业委托管理项目评级", url:`${SITE}${PROJECT_PATH}`, inLanguage:"zh-CN" },
   { "@context":"https://schema.org", "@type":"BreadcrumbList", itemListElement:[{ "@type":"ListItem",position:1,name:"生态伙伴",item:`${SITE}/partners` },{ "@type":"ListItem",position:2,name:"委托管理发展伙伴",item:`${SITE}${PARTNER_PATH}` },{ "@type":"ListItem",position:3,name:"项目评级",item:`${SITE}${PROJECT_PATH}` }] },
  ]} />
  <header className="dp-tool-head"><div className="wrap">
   <nav className="dp-crumb" aria-label="面包屑"><Link href="/partners">生态伙伴</Link><span>/</span><Link href={PARTNER_PATH}>委托管理发展伙伴</Link><span>/</span><span>项目评级</span></nav>
   <h1>先给项目评级<br /><span className="grad">再谈如何合作</span></h1><p className="dp-read">填好项目信息，按现状选五项，留下联系方式就可以提交。业主和推荐伙伴都可以填。</p>
  </div></header>
  <ProjectTool map={mapConfig()} analyticsEnabled={process.env.SITE_ENV === "production"} />
  <section className="dp-band" id="scoring-rules"><div className="wrap"><span className="dp-eyebrow">V{RATING_VERSION} / 评级口径</span><h2>按现有情况选，不必预估收益</h2><p className="dp-read">按实际管理范围、固定在岗人数和真实入住情况选择。预测降本、增收不能代替现有情况。</p><p className="dp-read">评级用于初步沟通，不评价物业品质。项目准入、伙伴角色、S 标签、归属与权益均需正式确认。</p>
   <details className="dp-disclosure dp-policy-reference"><summary>查看 V{RATING_VERSION} 评级规则</summary><p>满分 100 分。80 分及以上为 A 级，70—79 分为 B 级，60—69 分为 C 级，其余为储备级。重大合规、产权、经营主体或回款风险仍可能导致暂缓或终止评估。</p>
   {dimensions.map((d,i)=><details className="dp-disclosure" key={d.t}><summary>{`0${i+1} · ${d.t}`}</summary><p>{d.d}</p>{d.items&&<ul>{d.items.map((x)=><li key={x}>{x}</li>)}</ul>}</details>)}
   <p>评级规则已由 V{POLICY.version} 白皮书附件更新为 V{RATING_VERSION}；各等级对应的奖励与分润政策仍按白皮书 V{POLICY.version} 执行。</p>
   </details>
   <p className="dp-inline"><Link href="/insights/property-project-assessment-data">项目资料怎么准备？查看初评指南</Link><a href={POLICY.whitepaper} download>下载白皮书 V{POLICY.version}</a><Link href={`${PARTNER_PATH}#policy`}>查看完整奖励与分润政策</Link></p>
   <div id="data-notice"><h3>你提交的资料如何使用</h3><p>广州启盟科技有限公司为处理本次项目评级、联系与合作确认，收集你主动提交的联系人、联系电话、项目名称、位置和评级选项。提交后，这些内容通过邮件发送给启盟的受理人员。</p><p>如需查阅、更正、删除或撤回同意，可联系 <a href="mailto:liuziwen@aipm.cn">liuziwen@aipm.cn</a> 或 <a href="tel:02089853580">020-8985 3580</a>，核验身份后按适用要求处理。撤回同意不影响此前合法处理及依法需保留的信息。</p></div>
  </div></section>
 </main>;
}
