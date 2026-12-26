import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { contentSchemas, slugify, type ContentKind } from "./content";

const base = { title: "A title", slug: "a-title", status: "draft" as const };
const doc = (node: object) => ({ type: "doc", content: [node] });

describe("content schemas", () => {
  it("accepts an empty draft but not an empty published page", () => {
    expect(contentSchemas.blogs.safeParse({ ...base, data: {} }).success).toBe(true);
    expect(contentSchemas.blogs.safeParse({ ...base, status: "published", data: {} }).success).toBe(false);
    expect(contentSchemas.conditions.safeParse({ ...base, status: "published", data: {} }).success).toBe(false);
  });

  it.each([
    ["script links", doc({ type: "paragraph", content: [{ type: "text", text: "x", marks: [{ type: "link", attrs: { href: "javascript:alert(1)" } }] }] })],
    ["protocol-relative links", doc({ type: "paragraph", content: [{ type: "text", text: "x", marks: [{ type: "link", attrs: { href: "//evil.example" } }] }] })],
    ["outside images", doc({ type: "image", attrs: { src: "https://evil.example/a.png" } })],
    ["raw HTML nodes", doc({ type: "html" })],
  ])("rejects %s", (_name, body) => {
    expect(contentSchemas.blogs.safeParse({ ...base, data: { body } }).success).toBe(false);
  });

  it("makes readable URLs", () => {
    expect(slugify("  Whipple surgery: What to expect? ")).toBe("whipple-surgery-what-to-expect");
  });

  it("ships sample content that can be published as it is", () => {
    const samples = JSON.parse(readFileSync(new URL("../../../scripts/sample-content.json", import.meta.url), "utf8"));
    for (const { kind, ...item } of samples) {
      const result = contentSchemas[kind as ContentKind].safeParse({ ...item, status: "published" });
      expect(result.error?.issues ?? []).toEqual([]);
    }
  });
});
