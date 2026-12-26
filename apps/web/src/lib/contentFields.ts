import { CONDITION_GROUPS, CONDITION_TAGS, POST_CATEGORIES, type ContentKind } from "@pancreas/shared";

/** Describes the admin form. `name` is a dot path into the item's data. */
export type Field = { name: string; label: string; help?: string } & (
  | { type: "text" | "textarea" | "date" | "number" | "checkbox" | "image" | "lines" | "items" | "richtext" | "related" }
  | { type: "select" | "tags"; options: readonly { value: string; label: string }[] }
);
export type Group = { title: string; description?: string; fields: Field[] };

const options = (values: readonly string[]) => values.map((value) => ({ value, label: value }));
const intro = (name: string): Field => ({ name: `${name}.intro`, label: "Introduction", type: "textarea" });
const listHelp = "One per line.";

const blogs: Group[] = [
  {
    title: "Article",
    fields: [
      { name: "category", label: "Category", type: "select", options: options(POST_CATEGORIES) },
      { name: "excerpt", label: "Short summary", type: "textarea", help: "Shown on cards and in search results." },
      { name: "cover", label: "Cover image", type: "image" },
      { name: "body", label: "Article text", type: "richtext", help: "Use Heading for each section: they build the “In this article” list." },
      { name: "keyPoints", label: "Key points", type: "lines", help: listHelp },
      { name: "warning.title", label: "Warning box heading", type: "text", help: "For example: Call your surgical team or go to hospital if you notice" },
      { name: "warning.items", label: "Warning box points", type: "lines", help: listHelp },
    ],
  },
  {
    title: "Author and publishing",
    fields: [
      { name: "authorName", label: "Author name", type: "text" },
      { name: "authorTitle", label: "Author role", type: "text" },
      { name: "authorBio", label: "About the author", type: "textarea" },
      { name: "reviewedBy", label: "Medically reviewed by", type: "text" },
      { name: "publishedOn", label: "Publish date", type: "date", help: "Left empty, today is used when you publish." },
      { name: "topics", label: "Topics", type: "lines", help: listHelp },
      { name: "featured", label: "Show in Featured articles", type: "checkbox" },
    ],
  },
];

const conditions: Group[] = [
  {
    title: "Card on the Conditions page",
    fields: [
      { name: "group", label: "Group", type: "select", options: CONDITION_GROUPS },
      { name: "order", label: "Position in the group", type: "number", help: "Lower numbers come first." },
      { name: "summary", label: "Card summary", type: "textarea" },
      { name: "cardImage", label: "Illustration", type: "image" },
      { name: "tags", label: "Labels", type: "tags", options: options(CONDITION_TAGS) },
    ],
  },
  {
    title: "Top of the page",
    description: "Every section below is optional: an empty one is left off the page.",
    fields: [
      { name: "subtitle", label: "Subtitle", type: "text" },
      { name: "intro", label: "Introduction", type: "textarea" },
      { name: "reviewerName", label: "Medically reviewed by", type: "text" },
      { name: "reviewerTitle", label: "Reviewer's role", type: "text" },
      { name: "reviewedOn", label: "Review date", type: "date" },
    ],
  },
  { title: "What is it?", fields: [{ name: "overview.text", label: "Explanation", type: "textarea", help: "Leave a blank line between paragraphs." }, { name: "overview.image", label: "Image", type: "image" }] },
  { title: "Types", fields: [intro("types"), { name: "types.items", label: "Types", type: "items" }] },
  { title: "Causes and risk factors", fields: [intro("causes"), { name: "causes.common", label: "Common causes", type: "lines", help: listHelp }, { name: "causes.risk", label: "Who is at higher risk", type: "lines", help: listHelp }] },
  { title: "Symptoms", fields: [intro("symptoms"), { name: "symptoms.early", label: "Early signs", type: "lines", help: listHelp }, { name: "symptoms.later", label: "As it progresses", type: "lines", help: listHelp }, { name: "symptoms.urgent", label: "Urgent help note", type: "textarea" }] },
  { title: "Diagnosis", fields: [intro("diagnosis"), { name: "diagnosis.steps", label: "Steps", type: "items" }] },
  { title: "Treatment approach", fields: [intro("treatment"), { name: "treatment.steps", label: "Treatment steps", type: "items" }, { name: "treatment.goals", label: "Goals of treatment", type: "lines", help: listHelp }] },
  { title: "Medicines and everyday care", fields: [intro("medicines"), { name: "medicines.items", label: "Medicines", type: "items" }, { name: "medicines.expect", label: "What to expect", type: "textarea" }, { name: "medicines.image", label: "Image", type: "image" }] },
  { title: "Endoscopic treatment", fields: [intro("endoscopy"), { name: "endoscopy.items", label: "Procedures", type: "items" }] },
  { title: "Surgery", fields: [intro("surgery"), { name: "surgery.advisedFor", label: "Surgery may be advised for", type: "lines", help: listHelp }, { name: "surgery.items", label: "Operations", type: "items" }, { name: "surgery.image", label: "Image", type: "image" }] },
  { title: "Possible complications", fields: [intro("complications"), { name: "complications.items", label: "Complications", type: "items" }] },
  { title: "Diet and living well", fields: [intro("diet"), { name: "diet.good", label: "Good choices", type: "lines", help: listHelp }, { name: "diet.avoid", label: "Best to avoid", type: "lines", help: listHelp }, { name: "diet.habits", label: "Habits that help", type: "items" }, { name: "diet.image", label: "Image", type: "image" }] },
  { title: "When to see a doctor, questions and related pages", fields: [{ name: "seeDoctor", label: "See a doctor if you have", type: "lines", help: listHelp }, { name: "faqs", label: "Frequently asked questions (question and answer)", type: "items" }, { name: "related", label: "Related conditions", type: "related" }] },
];

export const CONTENT_UI: Record<ContentKind, { title: string; one: string; path: string; description: string; groups: Group[] }> = {
  blogs: { title: "Blog posts", one: "article", path: "/blog", description: "Articles shown on the Blog page.", groups: blogs },
  conditions: { title: "Conditions", one: "condition", path: "/conditions", description: "Pages shown under Conditions.", groups: conditions },
};
