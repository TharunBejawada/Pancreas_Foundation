import { PROCEDURE_GROUPS, type ConditionData, type ContentItem, type ProcedureData } from "@pancreas/shared";
import Link from "next/link";
import { initials } from "@/lib/article";
import { Picture } from "./cards";
import { Dots, Heading, number } from "./parts";
import SectionNav from "./SectionNav";

type Condition = ContentItem<ConditionData>;
type Procedure = ContentItem<ProcedureData>;
type Props = { item: Procedure; conditions: Condition[]; related: Procedure[] };

/** The linked pages that are actually published, in the order the admin picked them. */
export function linkedPages(item: Procedure, conditions: Condition[], procedures: Procedure[]) {
  const pick = <T extends { slug: string }>(slugs: string[], from: T[]) => slugs.flatMap((slug) => from.find((other) => other.slug === slug) ?? []);
  return { conditions: pick(item.data.whoNeeds.conditions, conditions), related: pick(item.data.related, procedures) };
}

const paragraphs = (text: string) => text.split(/\n\s*\n/).map((paragraph, index) => <p key={index}>{paragraph}</p>);
const Intro = ({ text }: { text: string }) => (text ? <p className="lede">{text}</p> : null);
const Titled = ({ items, className }: { items: { title: string; text: string }[]; className: string }) => (
  <div className={className}>
    {items.map((item, index) => (
      <div key={index}><b>{item.title}</b><span>{item.text}</span></div>
    ))}
  </div>
);

export default function ProcedureView({ item, conditions, related }: Props) {
  const d = item.data;
  const group = PROCEDURE_GROUPS.find((option) => option.value === d.group)!.label;
  const surgery = d.group === "surgery";

  const has = {
    ov: Boolean(d.overview.text || d.overview.types.length),
    who: Boolean(conditions.length || d.whoNeeds.items.length),
    tests: Boolean(d.symptoms.items.length || d.tests.items.length),
    op: d.steps.items.length > 0,
    prep: Boolean(d.preparation.before.length || d.preparation.bring.length),
    appr: Boolean(d.compare.firstTitle || d.compare.secondTitle),
    risk: Boolean(d.outcomes.benefits.length || d.outcomes.risks.length),
    rec: d.recovery.stages.length > 0,
    diet: Boolean(d.diet.more.length || d.diet.less.length || d.diet.tips.length),
    team: d.team.members.length > 0,
    terms: d.terms.items.length > 0,
    faq: d.faqs.length > 0,
  };
  const labels: [keyof typeof has, string][] = [
    ["ov", "Overview"],
    ["who", "Who needs it"],
    ["tests", "Symptoms and tests"],
    ["op", surgery ? "The surgery" : "How it is done"],
    ["prep", "Preparation"],
    ["appr", d.compare.heading || "Your options"],
    ["risk", "Benefits and risks"],
    ["rec", "Recovery"],
    ["diet", "Diet"],
    ["team", "Care team"],
    ["terms", "Glossary"],
    ["faq", "FAQs"],
  ];

  return (
    <div className="procedure">
      <section className="procedure-head">
        <div className="wrap">
          <div className="procedure-intro">
            <p className="crumbs"><Link href="/">Home</Link> › <Link href="/treatments">Treatments</Link> › {group}</p>
            {d.eyebrow && <span className="procedure-eyebrow">{d.eyebrow}</span>}
            <h1>{item.title}</h1>
            {d.subtitle && <p className="subtitle">{d.subtitle}</p>}
            <p className="intro">{d.intro}</p>
            <div className="actions">
              <Link className="btn orange" href="/second-opinion">Get a second opinion</Link>
              {d.guideUrl && <a className="btn ghost" href={d.guideUrl} target="_blank" rel="noreferrer">Download patient guide</a>}
            </div>
          </div>
          {d.cover.src && <div className="procedure-cover"><Picture src={d.cover.src} alt={d.cover.alt} className="fill" /></div>}
        </div>
      </section>

      <SectionNav links={labels.filter(([id]) => has[id]).map(([id, label]) => ({ id, label }))} />

      {has.ov && (
        <section id="ov" className="band">
          <div className="wrap side-by-side">
            <div className="prose-column">
              <Heading>{d.overview.heading || `What is ${item.title}?`}</Heading>
              {d.overview.text && paragraphs(d.overview.text)}
            </div>
            {d.overview.image.src && (
              <div className="framed sand">
                <div><img src={d.overview.image.src} alt={d.overview.image.alt} /></div>
                {d.overview.caption && <span className="caption">{d.overview.caption}</span>}
              </div>
            )}
            {d.overview.types.length > 0 && (
              <div className="full-row stack-16">
                <h3 className="support-title">{d.overview.typesHeading || "Types"}</h3>
                <Titled items={d.overview.types} className="grid topped" />
              </div>
            )}
          </div>
        </section>
      )}

      {has.who && (
        <section id="who" className="band cream">
          <div className="wrap stack-30">
            <Heading>Who may need it</Heading>
            <Intro text={d.whoNeeds.intro} />
            <div className="grid who-grid">
              {conditions.map((condition) => (
                <Link key={condition.slug} href={`/conditions/${condition.slug}`}>
                  {condition.data.cardImage.src && <Picture src={condition.data.cardImage.src} alt="" className="who-picture" />}
                  <span className="who-body"><b>{condition.title}</b><span>{condition.data.summary}</span><em>About this condition ›</em></span>
                </Link>
              ))}
              {d.whoNeeds.items.map((reason, index) => (
                <div key={index}><span className="who-body"><b>{reason.title}</b><span>{reason.text}</span></span></div>
              ))}
            </div>
          </div>
        </section>
      )}

      {has.tests && (
        <section id="tests" className="band">
          <div className="wrap page-columns">
            {d.symptoms.items.length > 0 && (
              <div className="stack-16">
                <Heading>Symptoms that lead to diagnosis</Heading>
                <Intro text={d.symptoms.intro} />
                <ul className="signs">{d.symptoms.items.map((sign) => <li key={sign}>{sign}</li>)}</ul>
              </div>
            )}
            {d.tests.items.length > 0 && (
              <div className="stack-16 wider">
                <Heading>{surgery ? "Tests before surgery" : "Tests beforehand"}</Heading>
                <Intro text={d.tests.intro} />
                <Titled items={d.tests.items} className="test-list" />
              </div>
            )}
          </div>
        </section>
      )}

      {has.op && (
        <section id="op" className="band">
          <div className="wrap stack-40">
            <div className="centered">
              <h2 className="content-h2 plum-text">{surgery ? "How the surgery is done" : "How it is done"}</h2>
              <span className="rule sand" />
            </div>
            <ol className="operation">
              {d.steps.items.map((step, index) => (
                <li key={index}><span aria-hidden="true">{number(index)}</span><b>{step.title}</b><p>{step.text}</p></li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {has.prep && (
        <section id="prep" className="band cream">
          <div className="wrap stack-30">
            <Heading>{d.preparation.heading || "How to prepare"}</Heading>
            <Intro text={d.preparation.intro} />
            <div className="page-columns stretch">
              {d.preparation.before.length > 0 && (
                <div className="prep-card">
                  <b>In the weeks before</b>
                  <ol>{d.preparation.before.map((line) => <li key={line}>{line}</li>)}</ol>
                </div>
              )}
              {d.preparation.bring.length > 0 && (
                <div className="prep-card dark">
                  <b>What to bring to hospital</b>
                  <Dots items={d.preparation.bring} tone="sand" />
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {has.appr && (
        <section id="appr" className="band sand-band">
          <div className="wrap stack-30">
            <h2 className="ul content-h2 plum-text">{d.compare.heading || "Your options"}</h2>
            <Intro text={d.compare.intro} />
            <div className="page-columns stretch">
              {[
                [d.compare.firstTitle, d.compare.firstText, d.compare.firstPoints, ""],
                [d.compare.secondTitle, d.compare.secondText, d.compare.secondPoints, "featured-option"],
              ].map(([title, text, points, className], index) =>
                title ? (
                  <div key={index} className={`option ${className}`}>
                    <h3>{title}</h3>
                    {text && <p>{text}</p>}
                    <Dots items={points as string[]} tone={index ? "sand" : "plum"} />
                  </div>
                ) : null,
              )}
            </div>
          </div>
        </section>
      )}

      {has.risk && (
        <section id="risk" className="band">
          <div className="wrap stack-30">
            <Heading>Benefits and risks</Heading>
            <Intro text={d.outcomes.intro} />
            <div className="page-columns">
              {d.outcomes.benefits.length > 0 && <div className="outcomes good"><h3>Benefits</h3><Titled items={d.outcomes.benefits} className="outcome-list" /></div>}
              {d.outcomes.risks.length > 0 && <div className="outcomes bad"><h3>Possible risks</h3><Titled items={d.outcomes.risks} className="outcome-list" /></div>}
            </div>
          </div>
        </section>
      )}

      {has.rec && (
        <section id="rec" className="band recovery">
          <div className="wrap stack-30">
            <h2 className="ul ul-s content-h2">Your recovery, step by step</h2>
            {d.recovery.intro && <p className="lede">{d.recovery.intro}</p>}
            <Titled items={d.recovery.stages} className="grid stages" />
          </div>
        </section>
      )}

      {has.diet && (
        <section id="diet" className="band warm">
          <div className="wrap stack-30">
            <Heading>{d.diet.heading || "Diet afterwards"}</Heading>
            <Intro text={d.diet.intro} />
            <div className="page-columns stretch">
              {d.diet.more.length > 0 && <div className="diet good"><b>Eat more of</b><Dots items={d.diet.more} tone="green" /></div>}
              {d.diet.less.length > 0 && <div className="diet avoid"><b>Go easy on</b><Dots items={d.diet.less} tone="coral" /></div>}
              {d.diet.tips.length > 0 && <div className="diet advice"><b>{d.diet.tipTitle || "Tips"}</b>{d.diet.tips.map((tip) => <p key={tip}>{tip}</p>)}</div>}
            </div>
          </div>
        </section>
      )}

      {has.team && (
        <section id="team" className="band">
          <div className="wrap stack-30">
            <div>
              <Heading>Your care team</Heading>
              <Intro text={d.team.intro} />
            </div>
            <div className="grid team">
              {d.team.members.map((member, index) => {
                const [role, ...focus] = member.text.split("\n");
                return (
                  <div key={index}>
                    <span className="initials huge-initials" aria-hidden="true">{initials(member.title)}</span>
                    <span><b>{member.title}</b><span className="role">{role}</span><span>{focus.join(" ")}</span></span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {has.terms && (
        <section id="terms" className="band sand-band">
          <div className="wrap stack-30">
            <h2 className="ul content-h2 plum-text">Words you may hear</h2>
            <Intro text={d.terms.intro} />
            <Titled items={d.terms.items} className="grid glossary" />
          </div>
        </section>
      )}

      <section id="faq" className="band cream">
        <div className="wrap faq-columns">
          {has.faq && (
            <div className="faqs boxed">
              <h2 className="ul content-h2">Questions patients ask</h2>
              <div>
                {d.faqs.map((faq, index) => (
                  <details key={index} open={index === 0}><summary>{faq.title}</summary><p>{faq.text}</p></details>
                ))}
              </div>
            </div>
          )}
          <div className="procedure-side">
            <div className="advised">
              <h3>Advised this treatment?</h3>
              <p>Our specialist panel can review your scans and confirm whether it is the right choice.</p>
              <Link className="btn orange" href="/second-opinion">Get a second opinion</Link>
            </div>
            {related.length > 0 && (
              <div className="related-list">
                <h3>Related treatments</h3>
                {related.map((other) => <Link key={other.slug} href={`/treatments/${other.slug}`}>{other.title}<span aria-hidden="true">›</span></Link>)}
              </div>
            )}
          </div>
          <p className="disclaimer">This page is for general awareness and does not replace advice from your own doctor. Times shown are typical and vary from person to person.</p>
        </div>
      </section>
    </div>
  );
}
