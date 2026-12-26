import { z } from "zod";

export const CONTENT_KINDS = ["blogs", "conditions", "procedures"] as const;
export type ContentKind = (typeof CONTENT_KINDS)[number];

export const POST_CATEGORIES = [
  "Awareness and myths",
  "Diet and lifestyle",
  "Treatment explainers",
  "Living with the condition",
  "Caregiver tips",
  "Research made simple",
] as const;

export const CONDITION_GROUPS = [
  { value: "pancreatitis", label: "Pancreatitis", text: "Inflammation of the pancreas, which can be sudden or long-lasting." },
  { value: "tumours", label: "Tumours and cysts", text: "Growths in the pancreas, from harmless cysts to cancers that need expert care." },
  { value: "other", label: "Other conditions", text: "Problems that follow pancreatic disease or affect how the pancreas works." },
] as const;

export const PROCEDURE_GROUPS = [
  { value: "surgery", label: "Pancreas surgery" },
  { value: "endoscopy", label: "Endoscopic procedures" },
  { value: "medical", label: "Medical and supportive care" },
] as const;

export const CONDITION_TAGS = ["Common", "Rare", "Long-term", "Specialist care", "Can be urgent", "From birth"] as const;

/** Images must be ours: shipped with the site, or uploaded through the admin. */
export const IMAGE_SRC = /^\/(images|media)\/[A-Za-z0-9_-]+\.(png|jpe?g|webp)$/;
export const LINK_HREF = /^(https?:\/\/|mailto:|tel:|\/(?!\/)|#)/i;

const line = (max = 200) => z.string().trim().max(max).default("");
const text = line(4000);
const lines = z.array(z.string().trim().max(400)).max(30).default([]).transform((list) => list.filter(Boolean));
const items = z
  .array(z.object({ title: line(), text: line(1500) }))
  .max(30)
  .default([])
  .transform((list) => list.filter((item) => item.title || item.text));
const image = z
  .object({ src: z.union([z.literal(""), z.string().regex(IMAGE_SRC, "That image address is not allowed.")]).default(""), alt: line() })
  .prefault({});
const date = z.union([z.literal(""), z.iso.date("Enter a valid date.")]).default("");

export type RichNode = {
  type: string;
  text?: string;
  attrs?: { level?: number; src?: string; alt?: string | null; title?: string | null };
  marks?: { type: "bold" | "italic" | "link"; attrs?: { href?: string } }[];
  content?: RichNode[];
};

const mark = z.object({
  type: z.enum(["bold", "italic", "link"]),
  attrs: z.object({ href: z.string().max(1000).regex(LINK_HREF, "That link address is not allowed.").optional() }).optional(),
});

/** The editor's document. Only these node types exist, so no HTML is ever stored or injected. */
const richNode: z.ZodType<RichNode> = z.lazy(() =>
  z.object({
    type: z.enum(["doc", "paragraph", "text", "heading", "bulletList", "orderedList", "listItem", "blockquote", "image", "hardBreak"]),
    text: z.string().max(20000).optional(),
    attrs: z
      .object({
        level: z.number().int().min(2).max(3).optional(),
        src: z.string().regex(IMAGE_SRC, "Upload images with the image button.").optional(),
        alt: z.string().max(200).nullish(),
        title: z.string().max(300).nullish(),
      })
      .optional(),
    marks: z.array(mark).max(5).optional(),
    content: z.array(richNode).max(1000).optional(),
  }),
);

export const postSchema = z.object({
  category: z.enum(POST_CATEGORIES).default(POST_CATEGORIES[0]),
  excerpt: line(600),
  cover: image,
  featured: z.boolean().default(false),
  publishedOn: date,
  authorName: line(),
  authorTitle: line(),
  authorBio: line(800),
  reviewedBy: line(),
  keyPoints: lines,
  body: richNode.default({ type: "doc", content: [] }),
  warning: z.object({ title: line(), items: lines }).prefault({}),
  topics: lines,
});

const section = <T extends z.ZodRawShape>(shape: T) => z.object({ intro: text, ...shape }).prefault({} as never); // every field has a default

export const conditionSchema = z.object({
  group: z.enum(["pancreatitis", "tumours", "other"]).default("pancreatitis"),
  order: z.coerce.number().int().min(0).max(999).default(100),
  summary: line(400),
  cardImage: image,
  tags: z.array(z.enum(CONDITION_TAGS)).max(4).default([]),
  subtitle: line(),
  intro: text,
  reviewerName: line(),
  reviewerTitle: line(),
  reviewedOn: date,
  overview: z.object({ text, image }).prefault({}),
  types: section({ items }),
  causes: section({ common: lines, risk: lines }),
  symptoms: section({ early: lines, later: lines, urgent: line(600) }),
  diagnosis: section({ steps: items }),
  treatment: section({ steps: items, goals: lines }),
  medicines: section({ items, image, expect: line(600) }),
  endoscopy: section({ items }),
  surgery: section({ advisedFor: lines, items, image }),
  complications: section({ items }),
  diet: section({ good: lines, avoid: lines, habits: items, image }),
  seeDoctor: lines,
  faqs: items,
  related: z.array(z.string().max(100)).max(6).default([]),
});

const slugs = z.array(z.string().max(100)).max(6).default([]);

export const procedureSchema = z.object({
  group: z.enum(["surgery", "endoscopy", "medical"]).default("surgery"),
  order: z.coerce.number().int().min(0).max(999).default(100),
  summary: line(400),
  cardImage: image,
  eyebrow: line(100),
  subtitle: line(),
  intro: text,
  cover: image,
  guideUrl: z.union([z.literal(""), z.string().trim().max(1000).regex(LINK_HREF, "That guide address is not allowed.")]).default(""),
  overview: z.object({ heading: line(), text, image, caption: line(), typesHeading: line(), types: items }).prefault({}),
  whoNeeds: section({ conditions: slugs, items }),
  symptoms: section({ items: lines }),
  tests: section({ items }),
  steps: section({ items }),
  preparation: section({ heading: line(), before: lines, bring: lines }),
  compare: section({ heading: line(), firstTitle: line(), firstText: line(800), firstPoints: lines, secondTitle: line(), secondText: line(800), secondPoints: lines }),
  outcomes: section({ benefits: items, risks: items }),
  recovery: section({ stages: items }),
  diet: section({ heading: line(), more: lines, less: lines, tipTitle: line(), tips: lines }),
  team: section({ members: items }),
  terms: section({ items }),
  faqs: items,
  related: slugs,
});

export type ProcedureData = z.infer<typeof procedureSchema>;
export type PostData = z.infer<typeof postSchema>;
export type ConditionData = z.infer<typeof conditionSchema>;

export const slugify = (value: string) =>
  value.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80).replace(/-+$/, "");

const common = {
  title: z.string().trim().min(3, "Give it a title.").max(150),
  slug: z
    .string()
    .trim()
    .max(80)
    .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "The URL may use lower-case letters, numbers and hyphens.")
    .refine((value) => value !== "new", "Choose a different URL."),
  status: z.enum(["draft", "published"]),
  seo: z.object({ title: line(150), description: line(320), keywords: line(400) }).prefault({}),
  /** The version being edited, so two admins cannot silently overwrite each other. */
  updatedAt: z.string().max(40).optional(),
};

export const contentSchemas = {
  blogs: z.object({ ...common, data: postSchema }).superRefine((item, context) => {
    if (item.status !== "published") return;
    const { excerpt, cover, authorName, body } = item.data;
    const missing = [!excerpt && "a short summary", !cover.src && "a cover image", !authorName && "an author", !body.content?.length && "the article text"].filter(Boolean);
    if (missing.length) context.addIssue({ code: "custom", message: `Before publishing, add ${missing.join(", ")}.` });
    if (cover.src && !cover.alt) context.addIssue({ code: "custom", message: "Describe the cover image (alt text)." });
  }),
  conditions: z.object({ ...common, data: conditionSchema }).superRefine((item, context) => {
    if (item.status !== "published") return;
    const { summary, intro } = item.data;
    const missing = [!summary && "a card summary", !intro && "an introduction"].filter(Boolean);
    if (missing.length) context.addIssue({ code: "custom", message: `Before publishing, add ${missing.join(", ")}.` });
  }),
  procedures: z.object({ ...common, data: procedureSchema }).superRefine((item, context) => {
    if (item.status !== "published") return;
    const { summary, intro } = item.data;
    const missing = [!summary && "a card summary", !intro && "an introduction"].filter(Boolean);
    if (missing.length) context.addIssue({ code: "custom", message: `Before publishing, add ${missing.join(", ")}.` });
  }),
} as const;

export type ContentInput = { title: string; slug: string; status: "draft" | "published"; seo: { title: string; description: string; keywords: string }; updatedAt?: string };
export type ContentItem<Data = PostData | ConditionData | ProcedureData> = ContentInput & { data: Data; createdAt: string; updatedAt: string; updatedBy: string };
