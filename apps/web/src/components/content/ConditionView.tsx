import type { ConditionData, ContentItem } from "@pancreas/shared";
import Link from "next/link";
import type { ReactNode } from "react";
import { formatDate, initials } from "@/lib/article";
import { Picture } from "./cards";

type Item = { title: string; text: string };

const lower = (name: string) => name.charAt(0).toLowerCase() + name.slice(1);
const number = (index: number) => String(index + 1).padStart(2, "0");

const Heading = ({ children }: { children: ReactNode }) => <h2 className="ul content-h2">{children}</h2>;

const Split = ({ title, intro }: { title: string; intro: string }) => (
  <div className="split-head">
    <div><Heading>{title}</Heading></div>
    {intro && <p className="lede">{intro}</p>}
  </div>
);

const Dots = ({ items, tone }: { items: string[]; tone: string }) => (
  <ul className={`dots ${tone}`}>{items.map((item) => <li key={item}>{item}</li>)}</ul>
);

const Numbered = ({ items }: { items: Item[] }) => (
  <div className="numbered">
    {items.map((item, index) => (
      <div key={index}>
        <b className="num">{number(index)}</b>
        <span><b>{item.title}</b><span>{item.text}</span></span>
      </div>
    ))}
  </div>
);

const Tiles = ({ items }: { items: Item[] }) => (
  <div className="grid tiles">
    {items.map((item, index) => (
      <div key={index}><b>{item.title}</b><span>{item.text}</span></div>
    ))}
  </div>
);

export default function ConditionView({ item, related }: { item: ContentItem<ConditionData>; related: ContentItem<ConditionData>[] }) {
  const d = item.data;
  const name = lower(item.title);
  const has = (...values: (string | unknown[])[]) => values.some((value) => value.length > 0);

  return (
    <div className="condition">
      <section className="condition-head">
        <div className="wrap">
          <div className="condition-intro">
            <p className="crumbs"><Link href="/">Home</Link> › <Link href="/conditions">Conditions</Link> › {item.title}</p>
            {d.tags.length > 0 && <div className="pills">{d.tags.map((tag) => <span key={tag} className="head-pill">{tag}</span>)}</div>}
            <h1>{item.title}</h1>
            {d.subtitle && <p className="subtitle">{d.subtitle}</p>}
            <p className="intro">{d.intro}</p>
            <div className="actions">
              <Link className="btn plum-btn" href="/contact">Talk to a specialist</Link>
              <Link className="btn outline-plum white" href="/second-opinion">Get a second opinion</Link>
            </div>
            {d.reviewerName && (
              <div className="reviewer">
                <span className="initials" aria-hidden="true">{initials(d.reviewerName)}</span>
                <span><b>Medically reviewed by {d.reviewerName}</b>{d.reviewerTitle && ` · ${d.reviewerTitle}`}{d.reviewedOn && ` · ${formatDate(d.reviewedOn)}`}</span>
              </div>
            )}
          </div>
          {d.cardImage.src && (
            <div className="condition-circle"><img src={d.cardImage.src} alt={d.cardImage.alt} /></div>
          )}
        </div>
      </section>

      {has(d.overview.text) && (
        <section className="band">
          <div className="wrap side-by-side">
            {d.overview.image.src && (
              <div className="framed"><div><img src={d.overview.image.src} alt={d.overview.image.alt} /></div></div>
            )}
            <div className="prose-column">
              <Heading>What is {name}?</Heading>
              {d.overview.text.split(/\n\s*\n/).map((paragraph, index) => <p key={index}>{paragraph}</p>)}
            </div>
          </div>
        </section>
      )}

      {has(d.types.items) && (
        <section className="band cream">
          <div className="wrap stack-40">
            <Split title={`Types of ${name}`} intro={d.types.intro} />
            <div className="grid types">
              {d.types.items.map((type, index) => (
                <div key={index}><b className="big-num">{number(index)}</b><span><b>{type.title}</b><span>{type.text}</span></span></div>
              ))}
            </div>
          </div>
        </section>
      )}

      {has(d.causes.common, d.causes.risk) && (
        <section className="band">
          <div className="wrap stack-30">
            <Heading>Causes and risk factors</Heading>
            {d.causes.intro && <p className="lede">{d.causes.intro}</p>}
            <div className="two-columns">
              {has(d.causes.common) && <div className="ruled plum-rule"><b>Common causes</b><Dots items={d.causes.common} tone="plum" /></div>}
              {has(d.causes.risk) && <div className="ruled orange-rule"><b>Who is at higher risk</b><Dots items={d.causes.risk} tone="orange" /></div>}
            </div>
          </div>
        </section>
      )}

      {has(d.symptoms.early, d.symptoms.later) && (
        <section className="band sand-band">
          <div className="wrap stack-30">
            <Heading>Symptoms of {name}</Heading>
            {d.symptoms.intro && <p className="lede">{d.symptoms.intro}</p>}
            <div className="symptoms">
              {has(d.symptoms.early) && <div><b><i />Early signs</b><Dots items={d.symptoms.early} tone="sand" /></div>}
              {has(d.symptoms.later) && <div className="later"><b><i />As it progresses</b><Dots items={d.symptoms.later} tone="coral" /></div>}
            </div>
            {d.symptoms.urgent && (
              <div className="urgent">
                <span><b>Need urgent help?</b> {d.symptoms.urgent}</span>
                <a className="btn" href="tel:18000902345">Call helpline</a>
              </div>
            )}
          </div>
        </section>
      )}

      {has(d.diagnosis.steps) && (
        <section className="band">
          <div className="wrap stack-36">
            <div className="centered">
              <h2 className="content-h2">How {name} is diagnosed</h2>
              <span className="rule" />
              {d.diagnosis.intro && <p className="lede">{d.diagnosis.intro}</p>}
            </div>
            <ol className="timeline">
              {d.diagnosis.steps.map((step, index) => (
                <li key={index}><span>{index + 1}</span><b>{step.title}</b><p>{step.text}</p></li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {has(d.treatment.steps, d.treatment.goals) && (
        <section className="band cream">
          <div className="wrap stack-40">
            <Split title={`Treating ${name}`} intro={d.treatment.intro} />
            <div className="steps">
              {d.treatment.steps.map((step, index) => (
                <div key={index}><span>STEP {index + 1}</span><b>{step.title}</b><p>{step.text}</p></div>
              ))}
            </div>
            {has(d.treatment.goals) && (
              <div className="goals"><b>The goals of treatment</b><Dots items={d.treatment.goals} tone="orange grid-dots" /></div>
            )}
          </div>
        </section>
      )}

      {has(d.medicines.items) && (
        <section className="band">
          <div className="wrap side-by-side stretch">
            <div className="prose-column">
              <Heading>Medicines and everyday care</Heading>
              {d.medicines.intro && <p className="lede">{d.medicines.intro}</p>}
              {d.medicines.image.src && <Picture src={d.medicines.image.src} alt={d.medicines.image.alt} className="care-picture" />}
              {d.medicines.expect && <p className="expect"><b>What to expect:</b> {d.medicines.expect}</p>}
            </div>
            <div className="wide-column"><Numbered items={d.medicines.items} /></div>
          </div>
        </section>
      )}

      {has(d.endoscopy.items) && (
        <section className="band lilac">
          <div className="wrap stack-40">
            <div className="centered">
              <h2 className="content-h2">Endoscopic treatment</h2>
              <span className="rule" />
              {d.endoscopy.intro && <p className="lede">{d.endoscopy.intro}</p>}
            </div>
            <Tiles items={d.endoscopy.items} />
          </div>
        </section>
      )}

      {has(d.surgery.items, d.surgery.advisedFor) && (
        <section className="band">
          <div className="wrap stack-40">
            <div className="side-by-side">
              <div className="prose-column">
                <Heading>Surgery for {name}</Heading>
                {d.surgery.intro && <p>{d.surgery.intro}</p>}
                {has(d.surgery.advisedFor) && <><b>Surgery may be advised for</b><Dots items={d.surgery.advisedFor} tone="plum" /></>}
              </div>
              {d.surgery.image.src && <Picture src={d.surgery.image.src} alt={d.surgery.image.alt} className="wide-picture" />}
            </div>
            <div className="grid operations"><Numbered items={d.surgery.items} /></div>
          </div>
        </section>
      )}

      {has(d.complications.items) && (
        <section className="band cream">
          <div className="wrap stack-40">
            <Split title="Possible complications" intro={d.complications.intro} />
            <Tiles items={d.complications.items} />
          </div>
        </section>
      )}

      {has(d.diet.good, d.diet.avoid, d.diet.habits) && (
        <section className="band">
          <div className="wrap stack-40">
            <div className="side-by-side">
              {d.diet.image.src && <Picture src={d.diet.image.src} alt={d.diet.image.alt} className="wide-picture" />}
              <div className="prose-column">
                <Heading>Diet and living well</Heading>
                {d.diet.intro && <p>{d.diet.intro}</p>}
                <div className="two-columns">
                  {has(d.diet.good) && <div className="diet good"><b>Good choices</b><Dots items={d.diet.good} tone="green" /></div>}
                  {has(d.diet.avoid) && <div className="diet avoid"><b>Best to avoid</b><Dots items={d.diet.avoid} tone="coral" /></div>}
                </div>
              </div>
            </div>
            {has(d.diet.habits) && (
              <div>
                <b className="sub-title">Habits that help</b>
                <div className="grid operations"><Numbered items={d.diet.habits} /></div>
              </div>
            )}
          </div>
        </section>
      )}

      <section className="band sand-band">
        <div className="wrap stack-30">
          {has(d.seeDoctor) && (
            <div className="see-doctor">
              <h2 className="ul ul-s content-h2">When should you see a doctor?</h2>
              <div className="pills">{d.seeDoctor.map((sign) => <span key={sign}>{sign}</span>)}</div>
            </div>
          )}
          <h3 className="support-title">How Pancreas Foundation India supports you</h3>
          <div className="grid support">
            {[
              ["Free helpline", "Talk to our team about symptoms, tests and next steps."],
              ["Support group", "Meet others living with pancreatic disease, online or in person."],
              ["Diet guidance", "Simple Indian meal plans from experienced dietitians."],
              ["Second opinion", "Have specialists review your reports before big decisions."],
            ].map(([title, text]) => <div key={title}><b>{title}</b><span>{text}</span></div>)}
          </div>
          <div className="actions center">
            <a className="btn plum-btn" href="tel:18000902345">Call 1800 090 2345</a>
            <Link className="btn outline-plum white" href="/second-opinion">Get a second opinion</Link>
          </div>
        </div>
      </section>

      {(d.faqs.length > 0 || related.length > 0) && (
        <section className="band">
          <div className="wrap faq-columns">
            {d.faqs.length > 0 && (
              <div className="faqs">
                <h2 className="ul content-h2">Frequently asked questions</h2>
                <div>
                  {d.faqs.map((faq, index) => (
                    <details key={index} open={index === 0}><summary>{faq.title}</summary><p>{faq.text}</p></details>
                  ))}
                </div>
              </div>
            )}
            {related.length > 0 && (
              <div className="related">
                <b>Related conditions</b>
                {related.map((other) => (
                  <Link key={other.slug} href={`/conditions/${other.slug}`}>
                    <Picture src={other.data.cardImage.src} alt="" className="mini-picture" />
                    <b>{other.title}</b>
                  </Link>
                ))}
                <Link href="/conditions" className="strong-link">All conditions ›</Link>
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
