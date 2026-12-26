import type { RichNode } from "@pancreas/shared";

export const plainText = (node: RichNode): string => node.text ?? (node.content ?? []).map(plainText).join(node.type === "paragraph" || node.type === "heading" ? "" : " ");

export const readingMinutes = (body: RichNode) => Math.max(1, Math.round(plainText(body).split(/\s+/).filter(Boolean).length / 200));

/** The top-level section headings, with the anchors the article uses for them. */
export const sections = (body: RichNode) =>
  (body.content ?? []).filter((node) => node.type === "heading" && node.attrs?.level === 2).map((node, index) => ({ id: `s${index}`, title: plainText(node) })).filter((section) => section.title);

export const formatDate = (date: string, month: "short" | "long" = "short") =>
  date ? new Intl.DateTimeFormat("en-GB", { day: "numeric", month, year: "numeric", timeZone: "UTC" }).format(new Date(date)) : "";

export const initials = (name: string) => name.replace(/^(dr|mr|mrs|ms|prof)\.?\s+/i, "").split(/\s+/).map((word) => word[0]).join("").slice(0, 3).toUpperCase();
