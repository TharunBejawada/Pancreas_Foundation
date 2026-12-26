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
} satisfies Record<string, Seo>;

export function toMetadata({ title, url, description, keywords }: Seo): Metadata {
  return { title, description, keywords, alternates: { canonical: url }, openGraph: { title, description, url, type: "website" } };
}
