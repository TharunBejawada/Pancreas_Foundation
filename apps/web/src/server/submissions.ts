import "server-only";

import { randomUUID } from "node:crypto";
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, PutCommand } from "@aws-sdk/lib-dynamodb";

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
