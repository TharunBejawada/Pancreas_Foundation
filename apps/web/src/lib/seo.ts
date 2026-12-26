import type { Metadata } from "next";

/** SEO fields every page carries. Admin-managed records will use the same shape. */
export type Seo = { title: string; url: string; description: string; keywords: string[] };

export const PAGE_SEO = {
  home: {
    title: "Pancreas Foundation India | Pancreatic disease support and information",
    url: "/",
    description: "India's knowledge and support platform for pancreatic diseases, from early signs to treatment options and life after treatment.",
    keywords: ["pancreas foundation india", "pancreatitis", "pancreatic cancer", "pancreas surgery", "second opinion"],
  },
  about: {
    title: "About the foundation | Pancreas Foundation India",
    url: "/about",
    description: "Meet the Pancreas Foundation India: our story, mission and the four pillars of support, education, care and training.",
    keywords: ["pancreas foundation", "pancreatic disease support", "patient support group india"],
  },
  contact: {
    title: "Contact us | Pancreas Foundation India",
    url: "/contact",
    description: "Call the helpline, send a message or visit us in Hyderabad. We speak English, Telugu and Hindi.",
    keywords: ["pancreas helpline", "contact pancreas foundation", "pancreatic specialist hyderabad"],
  },
  blog: {
    title: "Blog | Pancreas Foundation India",
    url: "/blog",
    description: "Simple, doctor-reviewed articles on pancreatic conditions, treatments, diet and everyday life.",
    keywords: ["pancreas blog", "pancreatitis articles", "pancreatic cancer information", "pancreas diet"],
  },
  conditions: {
    title: "Pancreatic conditions | Pancreas Foundation India",
    url: "/conditions",
    description: "Clear, doctor-reviewed information on conditions that affect the pancreas: causes, signs, diagnosis and treatment.",
    keywords: ["pancreatic conditions", "pancreatitis", "pancreatic cancer", "pancreatic cysts"],
  },
} satisfies Record<string, Seo>;

/** SEO for an admin-managed page, falling back to its own words when a field is empty. */
export function contentSeo(path: string, item: { title: string; slug: string; seo: { title: string; description: string; keywords: string } }, summary: string): Seo {
  return {
    title: item.seo.title || `${item.title} | Pancreas Foundation India`,
    url: `${path}/${item.slug}`,
    description: item.seo.description || summary.slice(0, 160),
    keywords: item.seo.keywords.split(",").map((word) => word.trim()).filter(Boolean),
  };
}

export function toMetadata({ title, url, description, keywords }: Seo): Metadata {
  return { title, description, keywords, alternates: { canonical: url }, openGraph: { title, description, url, type: "website" } };
}
