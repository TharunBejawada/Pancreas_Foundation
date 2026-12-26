import { describe, expect, it } from "vitest";
import { initials, readingMinutes, sections } from "./article";

const heading = (text: string, level = 2) => ({ type: "heading", attrs: { level }, content: [{ type: "text", text }] });

describe("article helpers", () => {
  const body = { type: "doc", content: [heading("First"), heading("Smaller", 3), { type: "paragraph", content: [{ type: "text", text: "word ".repeat(450) }] }, heading("Second")] };

  it("lists only the top-level sections", () => {
    expect(sections(body)).toEqual([{ id: "s0", title: "First" }, { id: "s1", title: "Second" }]);
  });
  it("estimates reading time", () => {
    expect(readingMinutes(body)).toBe(2);
    expect(readingMinutes({ type: "doc" })).toBe(1);
  });
  it("makes initials without the title", () => {
    expect(initials("Dr. Asha Rao")).toBe("AR");
  });
});
