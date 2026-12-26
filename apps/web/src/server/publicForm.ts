import "server-only";

import type { ZodType } from "zod";
import { rateLimited } from "./rateLimit";
import { saveSubmission } from "./submissions";

const MAX_BYTES = 16 * 1024;
const fail = (error: string, status: number) => Response.json({ error }, { status });

/** Shared handling for the unauthenticated form endpoints. */
export async function handlePublicForm<T extends object>(request: Request, type: "contact" | "newsletter", schema: ZodType<T>) {
  // A JSON content type forces a CORS preflight, so other sites cannot post here from a browser.
  if (!request.headers.get("content-type")?.startsWith("application/json")) return fail("Expected JSON.", 415);

  if (rateLimited(request, type, 5)) return fail("Too many attempts. Please try again in a few minutes.", 429);

  const text = await request.text();
  if (Buffer.byteLength(text) > MAX_BYTES) return fail("That message is too large.", 413);

  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    return fail("Invalid request.", 400);
  }
  if (typeof body !== "object" || body === null) return fail("Invalid request.", 400);
  if ((body as { website?: unknown }).website) return Response.json({ ok: true }); // honeypot

  const parsed = schema.safeParse(body);
  if (!parsed.success) return fail(parsed.error.issues[0]?.message ?? "Please check the form.", 400);

  try {
    await saveSubmission(type, parsed.data);
  } catch (error) {
    console.error(`Could not save ${type} submission`, error instanceof Error ? error.name : error);
    return fail("We could not save your details. Please call the helpline instead.", 503);
  }
  return Response.json({ ok: true }, { status: 201 });
}
