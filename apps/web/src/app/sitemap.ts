import type { MetadataRoute } from "next";
import { PAGE_SEO } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import { publishedConditions, publishedPosts, publishedProcedures } from "@/server/content";

// Built on request, so newly published pages appear without a deploy.
export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const url = (path: string) => new URL(path, SITE_URL).toString();
  const [posts, conditions, procedures] = await Promise.all([publishedPosts(), publishedConditions(), publishedProcedures()]).catch(() => [[], [], []]);
  return [
    ...Object.values(PAGE_SEO).map((page) => ({ url: url(page.url) })),
    ...posts.map((post) => ({ url: url(`/blog/${post.slug}`), lastModified: post.updatedAt })),
    ...conditions.map((item) => ({ url: url(`/conditions/${item.slug}`), lastModified: item.updatedAt })),
    ...procedures.map((item) => ({ url: url(`/treatments/${item.slug}`), lastModified: item.updatedAt })),
  ];
}
