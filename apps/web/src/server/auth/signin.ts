import "server-only";

import {
  AdminInitiateAuthCommand,
  AdminRespondToAuthChallengeCommand,
  RevokeTokenCommand,
  type AuthenticationResultType,
} from "@aws-sdk/client-cognito-identity-provider";
import { authConfig, cognito } from "./config";

export type Tokens = { idToken: string; refreshToken?: string };
export type SignInResult = { tokens: Tokens } | { newPasswordSession: string };

function tokens(result: AuthenticationResultType | undefined): Tokens {
  if (!result?.IdToken) throw new Error("Cognito returned no token");
  return { idToken: result.IdToken, refreshToken: result.RefreshToken };
}

export async function signIn(email: string, password: string): Promise<SignInResult> {
  const { userPoolId, clientId } = authConfig();
  const response = await cognito().send(
    new AdminInitiateAuthCommand({
      UserPoolId: userPoolId,
      ClientId: clientId,
      AuthFlow: "ADMIN_USER_PASSWORD_AUTH",
      AuthParameters: { USERNAME: email, PASSWORD: password },
    }),
  );
  if (response.ChallengeName === "NEW_PASSWORD_REQUIRED" && response.Session) {
    return { newPasswordSession: response.Session };
  }
  return { tokens: tokens(response.AuthenticationResult) };
}

export async function setNewPassword(email: string, password: string, session: string): Promise<Tokens> {
  const { userPoolId, clientId } = authConfig();
  const response = await cognito().send(
    new AdminRespondToAuthChallengeCommand({
      UserPoolId: userPoolId,
      ClientId: clientId,
      ChallengeName: "NEW_PASSWORD_REQUIRED",
      Session: session,
      ChallengeResponses: { USERNAME: email, NEW_PASSWORD: password },
    }),
  );
  return tokens(response.AuthenticationResult);
}

export async function refresh(refreshToken: string): Promise<Tokens> {
  const { userPoolId, clientId } = authConfig();
  const response = await cognito().send(
    new AdminInitiateAuthCommand({
      UserPoolId: userPoolId,
      ClientId: clientId,
      AuthFlow: "REFRESH_TOKEN_AUTH",
      AuthParameters: { REFRESH_TOKEN: refreshToken },
    }),
  );
  return tokens(response.AuthenticationResult);
}

export async function revoke(refreshToken: string) {
  const { clientId } = authConfig();
  await cognito().send(new RevokeTokenCommand({ ClientId: clientId, Token: refreshToken }));
}
