import type { MetadataRoute } from "next";
import { PAGE_SEO } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(PAGE_SEO).map(({ url }) => ({ url: new URL(url, SITE_URL).toString() }));
}
