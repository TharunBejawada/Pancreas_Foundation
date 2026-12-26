import { describe, expect, it } from "vitest";
import { passwordSchema } from "./index";

describe("passwordSchema", () => {
  it("accepts a strong password", () => {
    expect(passwordSchema.safeParse("Str0ng!Passphrase").success).toBe(true);
  });
  it.each(["Sh0rt!a", "alllowercase1!", "ALLUPPERCASE1!", "NoNumbersHere!", "NoSymbols12345", "Spaces Only 123"])(
    "rejects %s",
    (value) => expect(passwordSchema.safeParse(value).success).toBe(false),
  );
});
