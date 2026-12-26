import { beforeEach, describe, expect, it, vi } from "vitest";
import { getSession } from "./auth/session";
import { asAdmin, crossSite } from "./http";

vi.mock("./auth/session", () => ({ getSession: vi.fn() }));

const request = (headers: Record<string, string> = {}) => new Request("http://localhost/api/admin/users", { method: "POST", headers });
const run = vi.fn(async () => Response.json({ ok: true }));
const as = (role: "admin" | "superadmin") => vi.mocked(getSession).mockResolvedValue({ id: "1", email: "a@b.co", role });

describe("admin API guard", () => {
  beforeEach(() => {
    run.mockClear();
    vi.mocked(getSession).mockReset();
  });

  it("rejects a signed-out caller", async () => {
    vi.mocked(getSession).mockResolvedValue(null);
    expect((await asAdmin(request(), "admin", run)).status).toBe(401);
    expect(run).not.toHaveBeenCalled();
  });

  it("keeps an admin out of superadmin actions", async () => {
    as("admin");
    expect((await asAdmin(request(), "superadmin", run)).status).toBe(403);
    expect(run).not.toHaveBeenCalled();
  });

  it("lets a superadmin through", async () => {
    as("superadmin");
    expect((await asAdmin(request({ "sec-fetch-site": "same-origin" }), "superadmin", run)).status).toBe(200);
  });

  it("blocks requests from other sites", async () => {
    as("superadmin");
    expect((await asAdmin(request({ "sec-fetch-site": "cross-site" }), "admin", run)).status).toBe(403);
    expect(crossSite(request({ "sec-fetch-site": "same-site" }))).toBe(true);
    expect(run).not.toHaveBeenCalled();
  });
});
