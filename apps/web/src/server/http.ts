import "server-only";

import type { AdminRole } from "@pancreas/shared";
import type { ZodType } from "zod";
import { getSession } from "./auth/session";
import type { Session } from "./auth/verify";

const MAX_BYTES = 16 * 1024;

export const fail = (error: string, status: number) => Response.json({ error }, { status });

/** Rejects requests another website could make a signed-in admin's browser send. */
export function crossSite(request: Request) {
  const site = request.headers.get("sec-fetch-site");
  return site !== null && site !== "same-origin";
}

export async function readJson<T>(request: Request, schema: ZodType<T>, maxBytes = MAX_BYTES): Promise<{ data: T } | { error: Response }> {
  if (!request.headers.get("content-type")?.startsWith("application/json")) return { error: fail("Expected JSON.", 415) };
  const text = await request.text();
  if (Buffer.byteLength(text) > maxBytes) return { error: fail("That request is too large.", 413) };
  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    return { error: fail("Invalid request.", 400) };
  }
  const parsed = schema.safeParse(body);
  if (!parsed.success) return { error: fail(parsed.error.issues[0]?.message ?? "Please check the form.", 400) };
  return { data: parsed.data };
}

/** Wraps every protected admin API: same-site, signed in, and holding the required role. */
export async function asAdmin(request: Request, role: AdminRole, run: (session: Session) => Promise<Response>) {
  if (crossSite(request)) return fail("Forbidden.", 403);
  const session = await getSession();
  if (!session) return fail("Please sign in.", 401);
  if (role === "superadmin" && session.role !== "superadmin") return fail("You do not have access to this.", 403);
  try {
    return await run(session);
  } catch (error) {
    console.error("Admin request failed", error instanceof Error ? error.name : error);
    return fail("Something went wrong. Please try again.", 500);
  }
}
