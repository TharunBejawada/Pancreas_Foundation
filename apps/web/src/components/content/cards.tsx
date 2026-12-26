import type { ConditionData, ContentItem, PostData } from "@pancreas/shared";
import Link from "next/link";
import { formatDate, initials, readingMinutes } from "@/lib/article";

const TONES: Record<string, string> = {
  "Awareness and myths": "purple",
  "Diet and lifestyle": "green",
  "Treatment explainers": "orange",
  "Living with the condition": "blue",
  "Caregiver tips": "sand",
  "Research made simple": "purple",
  Common: "green",
  Rare: "purple",
  "Long-term": "blue",
  "Specialist care": "orange",
  "Can be urgent": "red",
  "From birth": "sand",
};

export const Pill = ({ children }: { children: string }) => <span className={`pill ${TONES[children] ?? "purple"}`}>{children}</span>;

/** Illustrations are shown whole on a tinted panel; photographs fill it. */
export function Picture({ src, alt, className }: { src: string; alt: string; className: string }) {
  const photo = /\.jpe?g$|\.webp$/.test(src);
  return <div className={`${className} ${photo ? "photo" : "art"}`}>{src && <img src={src} alt={alt} loading="lazy" />}</div>;
}

export function Byline({ data, reviewer = false }: { data: PostData; reviewer?: boolean }) {
  return (
    <div className="byline">
      {data.authorName && <span className="initials" aria-hidden="true">{initials(data.authorName)}</span>}
      <span>
        <b>{data.authorName}</b>
        {reviewer && data.reviewedBy && ` · Reviewed by ${data.reviewedBy}`}
        {data.publishedOn && ` · ${formatDate(data.publishedOn)}`} · {readingMinutes(data.body)} min read
      </span>
    </div>
  );
}

export function PostCard({ post }: { post: ContentItem<PostData> }) {
  return (
    <Link href={`/blog/${post.slug}`} className="post-card card">
      <Picture src={post.data.cover.src} alt={post.data.cover.alt} className="post-picture" />
      <div className="post-card-body">
        <Pill>{post.data.category}</Pill>
        <h3>{post.title}</h3>
        <p>{post.data.excerpt}</p>
        <Byline data={post.data} />
      </div>
    </Link>
  );
}

export function ConditionCard({ item }: { item: ContentItem<ConditionData> }) {
  return (
    <Link href={`/conditions/${item.slug}`} className="condition-card card">
      <Picture src={item.data.cardImage.src} alt="" className="condition-picture" />
      <div className="post-card-body">
        <div className="pills">{item.data.tags.map((tag) => <Pill key={tag}>{tag}</Pill>)}</div>
        <h3>{item.title}</h3>
        <p>{item.data.summary}</p>
        <span className="more"><span aria-hidden="true">›</span>Learn more</span>
      </div>
    </Link>
  );
}
