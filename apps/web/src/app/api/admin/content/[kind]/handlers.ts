import { CONTENT_KINDS, contentSchemas, type ContentItem, type ContentKind } from "@pancreas/shared";
import type { ZodType } from "zod";
import { ContentError, saveContent } from "@/server/content";
import { fail, readJson } from "@/server/http";

/** Long articles are far bigger than the other forms; DynamoDB's own limit is 400 KB. */
const MAX_BYTES = 300 * 1024;

export const isKind = (value: string): value is ContentKind => (CONTENT_KINDS as readonly string[]).includes(value);

export async function save(request: Request, kind: string, user: string, previousSlug?: string) {
  if (!isKind(kind)) return fail("Not found.", 404);
  const schema = contentSchemas[kind] as unknown as ZodType<Omit<ContentItem, "createdAt" | "updatedAt" | "updatedBy"> & { updatedAt?: string }>;
  const body = await readJson(request, schema, MAX_BYTES);
  if ("error" in body) return body.error;
  try {
    const item = await saveContent(kind, body.data, user, previousSlug);
    return Response.json({ slug: item.slug, updatedAt: item.updatedAt }, { status: previousSlug ? 200 : 201 });
  } catch (error) {
    if (error instanceof ContentError) return fail(error.message, error.status);
    throw error;
  }
}
