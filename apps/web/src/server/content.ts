import "server-only";

import { DeleteCommand, GetCommand, PutCommand, QueryCommand, TransactWriteCommand } from "@aws-sdk/lib-dynamodb";
import { contentSchemas, type ConditionData, type ContentItem, type ContentKind, type PostData, type ProcedureData } from "@pancreas/shared";
import { cache } from "react";
import { db } from "./db";

type DataOf = { blogs: PostData; conditions: ConditionData; procedures: ProcedureData };

export class ContentError extends Error {
  constructor(message: string, readonly status: number) {
    super(message);
  }
}

function table() {
  const name = process.env.CONTENT_TABLE;
  if (!name) throw new Error("CONTENT_TABLE is not set");
  return name;
}

/** Stored items are read through the schema, so a field added later gets its default. */
function read<K extends ContentKind>(kind: K, item: Record<string, unknown>) {
  const data = contentSchemas[kind].shape.data.parse(item.data) as DataOf[K];
  return { ...item, data } as ContentItem<DataOf[K]>;
}

export const listContent = cache(async <K extends ContentKind>(kind: K) => {
  const items: ContentItem<DataOf[K]>[] = [];
  let start: Record<string, unknown> | undefined;
  do {
    const response = await db().send(
      new QueryCommand({
        TableName: table(),
        KeyConditionExpression: "#type = :type",
        ExpressionAttributeNames: { "#type": "type" },
        ExpressionAttributeValues: { ":type": kind },
        ExclusiveStartKey: start,
      }),
    );
    items.push(...(response.Items ?? []).map((item) => read(kind, item)));
    start = response.LastEvaluatedKey;
  } while (start);
  return items;
});

export const getContent = cache(async <K extends ContentKind>(kind: K, slug: string) => {
  const response = await db().send(new GetCommand({ TableName: table(), Key: { type: kind, slug } }));
  return response.Item ? read(kind, response.Item) : undefined;
});

/** Published posts, newest first. */
export async function publishedPosts() {
  const posts = await listContent("blogs");
  return posts.filter((post) => post.status === "published").sort((a, b) => b.data.publishedOn.localeCompare(a.data.publishedOn));
}

/** Published conditions in the order the admin chose. */
export async function publishedConditions() {
  const conditions = await listContent("conditions");
  return conditions.filter((item) => item.status === "published").sort((a, b) => a.data.order - b.data.order || a.title.localeCompare(b.title));
}

export async function publishedProcedures() {
  const procedures = await listContent("procedures");
  return procedures.filter((item) => item.status === "published").sort((a, b) => a.data.order - b.data.order || a.title.localeCompare(b.title));
}

type Input = Omit<ContentItem, "createdAt" | "updatedAt" | "updatedBy"> & { updatedAt?: string };

const conflict = (error: unknown) => error instanceof Error && ["ConditionalCheckFailedException", "TransactionCanceledException"].includes(error.name);

/** Creates when `previousSlug` is missing; otherwise updates, moving the item if the URL changed. */
export async function saveContent(kind: ContentKind, input: Input, user: string, previousSlug?: string) {
  const previous = previousSlug ? await getContent(kind, previousSlug) : undefined;
  if (previousSlug && !previous) throw new ContentError("That page no longer exists.", 404);
  if (previous && previous.updatedAt !== input.updatedAt) throw new ContentError("Someone else saved this page. Reload to see their changes.", 409);

  const now = new Date().toISOString();
  const data = { ...input.data };
  if ("publishedOn" in data && input.status === "published" && !data.publishedOn) data.publishedOn = now.slice(0, 10);
  const item = { ...input, data, type: kind, createdAt: previous?.createdAt ?? now, updatedAt: now, updatedBy: user };

  const unchanged = previous && { ConditionExpression: "updatedAt = :previous", ExpressionAttributeValues: { ":previous": previous.updatedAt } };
  const free = { ConditionExpression: "attribute_not_exists(slug)" };
  try {
    if (previous && previous.slug !== item.slug) {
      await db().send(
        new TransactWriteCommand({
          TransactItems: [
            { Put: { TableName: table(), Item: item, ...free } },
            { Delete: { TableName: table(), Key: { type: kind, slug: previous.slug }, ...unchanged } },
          ],
        }),
      );
    } else {
      await db().send(new PutCommand({ TableName: table(), Item: item, ...(unchanged ?? free) }));
    }
  } catch (error) {
    if (!conflict(error)) throw error;
    throw new ContentError(previous && previous.slug === item.slug ? "Someone else saved this page. Reload to see their changes." : "Another page already uses that URL.", 409);
  }
  return item;
}

export async function deleteContent(kind: ContentKind, slug: string) {
  await db().send(new DeleteCommand({ TableName: table(), Key: { type: kind, slug } }));
}
