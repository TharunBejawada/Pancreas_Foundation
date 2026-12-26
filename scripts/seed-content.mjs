// Loads the sample article and condition page from the design as drafts.
// Usage: CONTENT_TABLE=pancreas-content-prod pnpm seed:content
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";

const require = createRequire(new URL("../apps/web/package.json", import.meta.url));
const { DynamoDBClient } = require("@aws-sdk/client-dynamodb");
const { DynamoDBDocumentClient, PutCommand } = require("@aws-sdk/lib-dynamodb");

const TableName = process.env.CONTENT_TABLE;
if (!TableName) throw new Error("Set CONTENT_TABLE.");
const client = DynamoDBDocumentClient.from(
  new DynamoDBClient({ region: process.env.APP_AWS_REGION ?? "ap-south-1", endpoint: process.env.DYNAMODB_ENDPOINT || undefined }),
);

const now = new Date().toISOString();
for (const { kind, ...item } of JSON.parse(readFileSync(new URL("./sample-content.json", import.meta.url), "utf8"))) {
  try {
    // Never overwrites: an existing page with this URL is left as it is.
    await client.send(new PutCommand({ TableName, Item: { ...item, type: kind, createdAt: now, updatedAt: now, updatedBy: "seed" }, ConditionExpression: "attribute_not_exists(slug)" }));
    console.log(`Added draft: ${item.title}`);
  } catch (error) {
    if (error.name !== "ConditionalCheckFailedException") throw error;
    console.log(`Already there: ${item.title}`);
  }
}
