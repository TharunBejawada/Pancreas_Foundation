import { POST_CATEGORIES } from "@pancreas/shared";
import Link from "next/link";
import { Byline, Pill, Picture, PostCard } from "@/components/content/cards";
import Slider from "@/components/content/Slider";
import NewsletterForm from "@/components/forms/NewsletterForm";
import { plainText } from "@/lib/article";
import { PAGE_SEO, toMetadata } from "@/lib/seo";
import { publishedPosts } from "@/server/content";

export const dynamic = "force-dynamic";
export const metadata = toMetadata(PAGE_SEO.blog);

const PER_PAGE = 9;
type Props = { searchParams: Promise<{ q?: string | string[]; category?: string | string[]; page?: string | string[] }> };
const one = (value?: string | string[]) => (typeof value === "string" ? value : "");

export default async function Page({ searchParams }: Props) {
  const params = await searchParams;
  const q = one(params.q).trim().slice(0, 80);
  const category = POST_CATEGORIES.find((name) => name === one(params.category));
  const posts = await publishedPosts();

  const needle = q.toLowerCase();
  const matches = posts.filter(
    (post) =>
      (!category || post.data.category === category) &&
      (!needle || `${post.title} ${post.data.excerpt} ${post.data.topics.join(" ")} ${plainText(post.data.body)}`.toLowerCase().includes(needle)),
  );
  const pages = Math.max(1, Math.ceil(matches.length / PER_PAGE));
  const page = Math.min(pages, Math.max(1, Number(one(params.page)) || 1));
  const featured = posts.filter((post) => post.data.featured).slice(0, 5);
  const href = (change: { category?: string; page?: number }) => {
    const query = new URLSearchParams();
    if (q) query.set("q", q);
    const chosen = "category" in change ? change.category : category;
    if (chosen) query.set("category", chosen);
    if (change.page && change.page > 1) query.set("page", String(change.page));
    return `/blog${query.size ? `?${query}` : ""}#latest`;
  };

  return (
    <>
      <section className="overview-hero">
        <div className="wrap">
          <div className="overview-copy">
            <p className="crumbs">Home › Blog</p>
            <h1>Read, understand, feel more in control</h1>
            <p className="hero-lede">Simple, doctor-reviewed articles on pancreatic conditions, treatments, diet and everyday life.</p>
            <form className="site-search" action="/blog#latest">
              <label htmlFor="blog-q" className="sr-only">Search articles</label>
              <input id="blog-q" name="q" type="search" maxLength={80} defaultValue={q} placeholder="Search articles, for example pancreatitis diet" />
              <button type="submit" className="btn orange">Search</button>
            </form>
          </div>
        </div>
      </section>

      {featured.length > 0 && !q && (
        <section className="band sand-band">
          <div className="wrap">
            <Slider label="featured article" className="featured-track" header={<h2 className="ul content-h2 plum-text">Featured articles</h2>}>
              {featured.map((post) => (
                <article key={post.slug} className="featured">
                  <Picture src={post.data.cover.src} alt={post.data.cover.alt} className="featured-picture" />
                  <div className="featured-copy">
                    <Pill>{post.data.category}</Pill>
                    <h3>{post.title}</h3>
                    <p>{post.data.excerpt}</p>
                    <Byline data={post.data} reviewer />
                    <Link className="btn plum-btn" href={`/blog/${post.slug}`}>Read the article</Link>
                  </div>
                </article>
              ))}
            </Slider>
          </div>
        </section>
      )}

      <section className="band" id="latest">
        <div className="wrap">
          <h2 className="ul content-h2">{q ? `Results for “${q}”` : "Latest articles"}</h2>
          <nav className="categories" aria-label="Categories">
            <Link href={href({ category: undefined })} aria-current={category ? undefined : "page"}>All articles</Link>
            {POST_CATEGORIES.map((name) => <Link key={name} href={href({ category: name })} aria-current={category === name ? "page" : undefined}>{name}</Link>)}
          </nav>
          {matches.length ? (
            <div className="grid post-grid">
              {matches.slice((page - 1) * PER_PAGE, page * PER_PAGE).map((post) => <PostCard key={post.slug} post={post} />)}
            </div>
          ) : (
            <p className="empty-note">{posts.length ? "No articles match. Try another word or category." : "Our first articles are being prepared. Please check back soon."}</p>
          )}
          {pages > 1 && (
            <nav className="pager" aria-label="Pages">
              {Array.from({ length: pages }, (_, index) => <Link key={index} href={href({ page: index + 1 })} aria-current={page === index + 1 ? "page" : undefined}>{index + 1}</Link>)}
            </nav>
          )}
        </div>
      </section>

      <section className="band" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="newsletter-band">
            <div>
              <h2>Get new articles in your inbox</h2>
              <p>One short email a month with our newest guides and updates. No spam, unsubscribe any time.</p>
            </div>
            <NewsletterForm id="blog-email" />
          </div>
        </div>
      </section>
    </>
  );
}
