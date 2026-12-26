import type { ContentItem, PostData } from "@pancreas/shared";
import Link from "next/link";
import NewsletterForm from "@/components/forms/NewsletterForm";
import { formatDate, initials, readingMinutes, sections } from "@/lib/article";
import { Picture, Pill, PostCard } from "./cards";
import RichText from "./RichText";
import ShareButtons from "./ShareButtons";

export default function ArticleView({ post, others }: { post: ContentItem<PostData>; others: ContentItem<PostData>[] }) {
  const data = post.data;
  const contents = sections(data.body);
  const popular = [...others].sort((a, b) => Number(b.data.featured) - Number(a.data.featured)).slice(0, 4);
  const related = [...others].sort((a, b) => Number(b.data.category === data.category) - Number(a.data.category === data.category)).slice(0, 3);

  return (
    <>
      <section className="article-head">
        <div className="wrap stack-16">
          <p className="crumbs"><Link href="/">Home</Link> › <Link href="/blog">Blog</Link> › <span>{data.category}</span></p>
          <h1>{post.title}</h1>
          <div className="article-meta">
            <div className="author-line">
              {data.authorName && <span className="initials big" aria-hidden="true">{initials(data.authorName)}</span>}
              <div>
                {data.authorName && <><b>Written by {data.authorName}</b>{data.authorTitle && `, ${data.authorTitle}`}<br /></>}
                {data.reviewedBy && <>Medically reviewed by <b>{data.reviewedBy}</b> · </>}
                {data.publishedOn && `Published ${formatDate(data.publishedOn)} · `}{readingMinutes(data.body)} min read
              </div>
            </div>
            <ShareButtons title={post.title} />
          </div>
        </div>
      </section>

      {data.cover.src && (
        <div className="wrap">
          <figure className="article-cover"><img src={data.cover.src} alt={data.cover.alt} /></figure>
        </div>
      )}

      <section className="article-section">
        <div className="wrap article-columns">
          <aside className="article-aside hide-sm">
            {contents.length > 0 && (
              <nav aria-label="In this article">
                <b className="aside-title">In this article</b>
                {contents.map((section) => <a key={section.id} href={`#${section.id}`} className="toc">{section.title}</a>)}
              </nav>
            )}
            <div className="aside-box plum">
              <b>Need another opinion?</b>
              <p>Our specialists can review your reports and give a second opinion.</p>
              <Link className="btn orange" href="/second-opinion">Get a second opinion</Link>
            </div>
            <div className="aside-box outline">
              <b>Talk to someone</b>
              <p>Join our support group to hear from people who have been through this.</p>
              <Link href="/support" className="strong-link">Join the support group</Link>
            </div>
            {popular.length > 0 && (
              <div className="aside-box outline">
                <b>Popular articles</b>
                {popular.map((other) => (
                  <Link key={other.slug} href={`/blog/${other.slug}`} className="mini">
                    <Picture src={other.data.cover.src} alt="" className="mini-picture" />
                    <span><b>{other.title}</b><span>{readingMinutes(other.data.body)} min read</span></span>
                  </Link>
                ))}
              </div>
            )}
            <div className="aside-box green">
              <b>Need to talk now?</b>
              <p>Our helpline team can answer questions about treatment and recovery.</p>
              <a href="tel:18000902345" className="helpline">1800 090 2345</a>
              <small>Monday to Saturday, 9:00 AM to 6:00 PM</small>
            </div>
            {data.topics.length > 0 && (
              <div>
                <b className="aside-title">Topics</b>
                <div className="pills">{data.topics.map((topic) => <Link key={topic} href={`/blog?q=${encodeURIComponent(topic)}`} className="topic">{topic}</Link>)}</div>
              </div>
            )}
            <div className="aside-box plum">
              <b>Monthly updates</b>
              <p>New articles and treatment news, once a month.</p>
              <NewsletterForm id="side-email" stacked />
            </div>
          </aside>

          <article className="article-main">
            {data.keyPoints.length > 0 && (
              <div className="key-points">
                <b>Key points</b>
                <ul>{data.keyPoints.map((point) => <li key={point}>{point}</li>)}</ul>
              </div>
            )}
            <RichText doc={data.body} />
            {data.warning.items.length > 0 && (
              <div className="warning-box">
                <b>{data.warning.title || "Speak to a doctor if you notice"}</b>
                <ul>{data.warning.items.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
            )}
            {data.authorName && (
              <div className="author-card">
                <span className="initials huge" aria-hidden="true">{initials(data.authorName)}</span>
                <div>
                  <span className="eyebrow">About the author</span>
                  <h3>{data.authorName}</h3>
                  <p>{data.authorBio || data.authorTitle}</p>
                  <Link href="/about">About the foundation</Link>
                </div>
              </div>
            )}
          </article>
        </div>
      </section>

      {related.length > 0 && (
        <section className="band sand-band">
          <div className="wrap">
            <div className="slider-head">
              <h2 className="ul content-h2 plum-text">Keep reading</h2>
              <Link className="btn outline-plum" href="/blog">All articles</Link>
            </div>
            <div className="grid post-grid">
              {related.map((other) => (
                <Link key={other.slug} href={`/blog/${other.slug}`} className="post-card card">
                  <Picture src={other.data.cover.src} alt={other.data.cover.alt} className="post-picture" />
                  <div className="post-card-body"><Pill>{other.data.category}</Pill><h3>{other.title}</h3></div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
