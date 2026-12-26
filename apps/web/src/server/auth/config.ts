import "server-only";

import { CognitoIdentityProviderClient } from "@aws-sdk/client-cognito-identity-provider";

export function authConfig() {
  const userPoolId = process.env.USER_POOL_ID;
  const clientId = process.env.USER_POOL_CLIENT_ID;
  if (!userPoolId || !clientId) throw new Error("USER_POOL_ID and USER_POOL_CLIENT_ID must be set");
  return { userPoolId, clientId };
}

let client: CognitoIdentityProviderClient | undefined;

export function cognito() {
  client ??= new CognitoIdentityProviderClient({ region: process.env.APP_AWS_REGION ?? "ap-south-1" });
  return client;
}
