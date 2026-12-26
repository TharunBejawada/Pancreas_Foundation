import "server-only";

import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient } from "@aws-sdk/lib-dynamodb";

let client: DynamoDBDocumentClient | undefined;

export function db() {
  client ??= DynamoDBDocumentClient.from(
    new DynamoDBClient({
      region: process.env.APP_AWS_REGION ?? "ap-south-1",
      endpoint: process.env.DYNAMODB_ENDPOINT || undefined,
    }),
    { marshallOptions: { removeUndefinedValues: true } },
  );
  return client;
}
