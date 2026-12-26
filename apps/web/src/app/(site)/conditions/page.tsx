import { CONDITION_GROUPS } from "@pancreas/shared";
import Link from "next/link";
import { ConditionCard } from "@/components/content/cards";
import Slider from "@/components/content/Slider";
import { PAGE_SEO, toMetadata } from "@/lib/seo";
import { publishedConditions } from "@/server/content";

export const dynamic = "force-dynamic";
export const metadata = toMetadata(PAGE_SEO.conditions);

export default async function Page({ searchParams }: { searchParams: Promise<{ q?: string | string[] }> }) {
  const params = await searchParams;
  const q = typeof params.q === "string" ? params.q.trim().slice(0, 80) : "";
  const all = await publishedConditions();
  const conditions = q ? all.filter((item) => `${item.title} ${item.data.summary} ${item.data.intro}`.toLowerCase().includes(q.toLowerCase())) : all;
  const groups = CONDITION_GROUPS.map((group) => ({ ...group, items: conditions.filter((item) => item.data.group === group.value) })).filter((group) => group.items.length);

  return (
    <>
      <section className="overview-hero">
        <div className="wrap">
          <div className="overview-copy">
            <p className="crumbs">Home › Conditions</p>
            <h1>Pancreatic conditions, explained simply</h1>
            <p className="hero-lede">Find clear, doctor-reviewed information on the conditions that affect the pancreas: what causes them, the signs to look for, how they are diagnosed and the treatment choices available.</p>
            <form className="site-search" action="/conditions">
              <label htmlFor="cond-q" className="sr-only">Search conditions</label>
              <input id="cond-q" name="q" type="search" maxLength={80} defaultValue={q} placeholder="Search a condition, for example pancreatitis" />
              <button type="submit" className="btn orange">Search</button>
            </form>
            {groups.length > 1 && (
              <div className="jump">
                <span>Jump to:</span>
                {groups.map((group) => <a key={group.value} href={`#${group.value}`}>{group.label}</a>)}
              </div>
            )}
          </div>
          <div className="overview-art"><img src="/images/hero-pancreas.png" alt="Illustration of the pancreas with nearby organs" /></div>
        </div>
      </section>

      <section className="band sand-band">
        <div className="wrap">
          <h2 className="ul content-h2 plum-text" style={{ marginBottom: 24 }}>Where would you like to start?</h2>
          <div className="grid choice-grid">
            <Link href="/#signs" className="card start"><b>I have symptoms</b><span>Check the warning signs and know when to see a doctor.</span><em>See warning signs ›</em></Link>
            <a href="#conditions" className="card start"><b>I have a diagnosis</b><span>Read about your condition, tests and treatment options below.</span><em>Browse conditions ›</em></a>
            <Link href="/second-opinion" className="card start"><b>I want a second opinion</b><span>Have our specialist panel review your reports and scans.</span><em>Request a review ›</em></Link>
          </div>
        </div>
      </section>

      <div id="conditions">
        {!groups.length && (
          <section className="band">
            <div className="wrap"><p className="empty-note">{q ? <>Nothing matches “{q}”. <Link href="/conditions">See all conditions</Link>.</> : "Our condition guides are being prepared. Please check back soon."}</p></div>
          </section>
        )}
        {groups.map((group, index) => (
          <section key={group.value} id={group.value} className={index % 2 ? "band cream" : "band"}>
            <div className="wrap">
              <Slider label={group.label.toLowerCase()} header={<><h2 className="ul content-h2">{group.label}</h2><p className="lede">{group.text}</p></>}>
                {group.items.map((item) => <ConditionCard key={item.slug} item={item} />)}
              </Slider>
            </div>
          </section>
        ))}
      </div>

      <section className="band sand-band">
        <div className="wrap side-by-side">
          <div className="prose-column">
            <h2 className="ul ul-s content-h2">How the pancreas works</h2>
            <p>The pancreas is a small organ behind the stomach with two important jobs. It makes enzymes that help digest food, and hormones such as insulin that control blood sugar. Most pancreatic conditions affect one or both of these jobs.</p>
          </div>
          <div className="framed"><div><img src="/images/hero-pancreas.png" alt="Illustration of the pancreas, duodenum and bile duct" /></div></div>
        </div>
      </section>

      <section className="band">
        <div className="wrap stack-30">
          <div className="grid choice-grid">
            <div className="card start"><b>Not sure what you have?</b><span>Call our helpline. We will listen and guide you to the right specialist.</span><a className="btn plum-btn" href="tel:18000902345">Call 1800 090 2345</a></div>
            <div className="card start"><b>Already have a diagnosis?</b><span>Our specialist panel can review your reports and give a second opinion.</span><Link className="btn plum-btn" href="/second-opinion">Get a second opinion</Link></div>
          </div>
          <p className="lede">Information on this website is for general awareness and does not replace advice from your own doctor.</p>
        </div>
      </section>
    </>
  );
}
