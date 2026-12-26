import { describe, expect, it } from "vitest";
import { contactSchema, newsletterSchema } from "./index";

const valid = {
  role: "Patient",
  name: "Sunitha",
  phone: "+91 98765 43210",
  email: "",
  language: "English",
  topic: "Second opinion",
  message: "Please call me back.",
  consent: true,
};

describe("contactSchema", () => {
  it("accepts a complete enquiry without an email", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });
  it.each([
    ["no consent", { consent: false }],
    ["bad phone", { phone: "abc" }],
    ["bad email", { email: "nope" }],
    ["unknown topic", { topic: "Spam" }],
    ["long message", { message: "x".repeat(2001) }],
  ])("rejects %s", (_label, patch) => {
    expect(contactSchema.safeParse({ ...valid, ...patch }).success).toBe(false);
  });
});

describe("newsletterSchema", () => {
  it("normalises the address", () => {
    expect(newsletterSchema.parse({ email: "  A@Example.COM " }).email).toBe("a@example.com");
  });
});
