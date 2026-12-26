import { newsletterSchema } from "@pancreas/shared";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { handlePublicForm } from "./publicForm";
import { saveSubmission } from "./submissions";

vi.mock("./submissions", () => ({ saveSubmission: vi.fn() }));

let ip = 0;
function post(body: string, headers: Record<string, string> = {}) {
  return new Request("http://localhost/api/newsletter", {
    method: "POST",
    headers: { "content-type": "application/json", "x-forwarded-for": `10.0.0.${ip}`, ...headers },
    body,
  });
}
const send = (request: Request) => handlePublicForm(request, "newsletter", newsletterSchema);

describe("handlePublicForm", () => {
  beforeEach(() => {
    ip += 1;
    vi.mocked(saveSubmission).mockReset();
  });

  it("saves only the validated fields", async () => {
    const response = await send(post(JSON.stringify({ email: "a@example.com", admin: true })));
    expect(response.status).toBe(201);
    expect(saveSubmission).toHaveBeenCalledWith("newsletter", { email: "a@example.com" });
  });

  it.each([
    ["a non-JSON content type", post("email=a@example.com", { "content-type": "text/plain" }), 415],
    ["broken JSON", post("{", { "x-forwarded-for": "10.1.0.1" }), 400],
    ["an invalid address", post(JSON.stringify({ email: "no" }), { "x-forwarded-for": "10.1.0.2" }), 400],
    ["an oversized body", post(JSON.stringify({ email: "a".repeat(20000) }), { "x-forwarded-for": "10.1.0.3" }), 413],
  ])("rejects %s", async (_label, request, status) => {
    expect((await send(request)).status).toBe(status);
    expect(saveSubmission).not.toHaveBeenCalled();
  });

  it("silently drops honeypot submissions", async () => {
    const response = await send(post(JSON.stringify({ email: "a@example.com", website: "spam" })));
    expect(response.status).toBe(200);
    expect(saveSubmission).not.toHaveBeenCalled();
  });

  it("limits repeated attempts from one address", async () => {
    const statuses = [];
    for (let i = 0; i < 6; i++) statuses.push((await send(post(JSON.stringify({ email: "a@example.com" })))).status);
    expect(statuses.at(-1)).toBe(429);
  });

  it("reports a storage failure without leaking details", async () => {
    vi.mocked(saveSubmission).mockRejectedValue(new Error("secret internals"));
    const response = await send(post(JSON.stringify({ email: "a@example.com" })));
    expect(response.status).toBe(503);
    expect(await response.text()).not.toContain("secret");
  });
});
