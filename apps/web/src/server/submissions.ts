import "server-only";

import { randomUUID } from "node:crypto";
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, PutCommand, QueryCommand } from "@aws-sdk/lib-dynamodb";

let client: DynamoDBDocumentClient | undefined;

function db() {
  client ??= DynamoDBDocumentClient.from(
    new DynamoDBClient({
      region: process.env.APP_AWS_REGION ?? "ap-south-1",
      endpoint: process.env.DYNAMODB_ENDPOINT || undefined,
    }),
  );
  return client;
}

export async function saveSubmission(type: "contact" | "newsletter", data: object) {
  const table = process.env.SUBMISSIONS_TABLE;
  if (!table) throw new Error("SUBMISSIONS_TABLE is not set");
  await db().send(
    new PutCommand({
      TableName: table,
      Item: { ...data, id: randomUUID(), type, createdAt: new Date().toISOString() },
    }),
  );
}

export type Submission = {
  id: string;
  type: "contact" | "newsletter";
  createdAt: string;
  email?: string;
  name?: string;
  phone?: string;
  role?: string;
  language?: string;
  topic?: string;
  message?: string;
};

/** Newest first. `before` is the createdAt of the last row already shown. */
export async function listSubmissions(type: Submission["type"], limit = 25, before?: string) {
  const table = process.env.SUBMISSIONS_TABLE;
  if (!table) throw new Error("SUBMISSIONS_TABLE is not set");
  const response = await db().send(
    new QueryCommand({
      TableName: table,
      IndexName: "type-createdAt",
      KeyConditionExpression: before ? "#type = :type AND createdAt < :before" : "#type = :type",
      ExpressionAttributeNames: { "#type": "type" },
      ExpressionAttributeValues: before ? { ":type": type, ":before": before } : { ":type": type },
      ScanIndexForward: false,
      Limit: limit,
    }),
  );
  const items = (response.Items ?? []) as Submission[];
  return { items, next: response.LastEvaluatedKey ? items.at(-1)?.createdAt : undefined };
}

export async function countSubmissions(type: Submission["type"]) {
  const table = process.env.SUBMISSIONS_TABLE;
  if (!table) throw new Error("SUBMISSIONS_TABLE is not set");
  let total = 0;
  let start: Record<string, unknown> | undefined;
  do {
    const response = await db().send(
      new QueryCommand({
        TableName: table,
        IndexName: "type-createdAt",
        KeyConditionExpression: "#type = :type",
        ExpressionAttributeNames: { "#type": "type" },
        ExpressionAttributeValues: { ":type": type },
        Select: "COUNT",
        ExclusiveStartKey: start,
      }),
    );
    total += response.Count ?? 0;
    start = response.LastEvaluatedKey;
  } while (start);
  return total;
}

/** Timestamps of everything received since `since`, for the activity chart. */
export async function submissionDates(type: Submission["type"], since: string) {
  const table = process.env.SUBMISSIONS_TABLE;
  if (!table) throw new Error("SUBMISSIONS_TABLE is not set");
  const dates: string[] = [];
  let start: Record<string, unknown> | undefined;
  do {
    const response = await db().send(
      new QueryCommand({
        TableName: table,
        IndexName: "type-createdAt",
        KeyConditionExpression: "#type = :type AND createdAt >= :since",
        ExpressionAttributeNames: { "#type": "type" },
        ExpressionAttributeValues: { ":type": type, ":since": since },
        ProjectionExpression: "createdAt",
        ExclusiveStartKey: start,
      }),
    );
    dates.push(...(response.Items ?? []).map((item) => String(item.createdAt)));
    start = response.LastEvaluatedKey;
  } while (start);
  return dates;
}
