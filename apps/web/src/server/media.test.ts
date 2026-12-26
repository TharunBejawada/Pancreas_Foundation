import { describe, expect, it } from "vitest";
import { sniffImage } from "./media";

const bytes = (...values: number[]) => new Uint8Array([...values, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);

describe("sniffImage", () => {
  it("recognises the image types we accept", () => {
    expect(sniffImage(bytes(0xff, 0xd8, 0xff))).toBe("jpg");
    expect(sniffImage(bytes(0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a))).toBe("png");
    expect(sniffImage(new TextEncoder().encode("RIFF1234WEBPVP8 "))).toBe("webp");
  });
  it("rejects anything else, including SVG and HTML", () => {
    for (const value of ["<svg onload=alert(1)>", "<!doctype html>", "GIF89a"]) expect(sniffImage(new TextEncoder().encode(value))).toBeUndefined();
  });
});
