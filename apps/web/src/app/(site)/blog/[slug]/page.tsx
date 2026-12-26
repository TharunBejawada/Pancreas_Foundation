import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleView from "@/components/content/ArticleView";
import JsonLd from "@/components/content/JsonLd";
import { contentSeo, toMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import { getContent, publishedPosts } from "@/server/content";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

async function load({ params }: Props) {
  const post = await getContent("blogs", (await params).slug);
  if (post?.status !== "published") notFound();
  return post;
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const post = await load(props);
  const seo = contentSeo("/blog", post, post.data.excerpt);
  const metadata = toMetadata(seo);
  return { ...metadata, openGraph: { ...metadata.openGraph, type: "article", images: post.data.cover.src || undefined } };
}

export default async function Page(props: Props) {
  const post = await load(props);
  const others = (await publishedPosts()).filter((other) => other.slug !== post.slug);
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: post.title,
          description: post.data.excerpt,
          image: post.data.cover.src ? new URL(post.data.cover.src, SITE_URL).toString() : undefined,
          datePublished: post.data.publishedOn,
          dateModified: post.updatedAt,
          author: { "@type": "Person", name: post.data.authorName },
        }}
      />
      <ArticleView post={post} others={others} />
    </>
  );
}
