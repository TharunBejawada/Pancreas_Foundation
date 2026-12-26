import "server-only";

import { ADMIN_ROLES, type AdminRole } from "@pancreas/shared";
import { CognitoJwtVerifier } from "aws-jwt-verify";
import { authConfig } from "./config";

export type Session = { id: string; email: string; role: AdminRole };

let verifier: ReturnType<typeof createVerifier> | undefined;

function createVerifier() {
  const { userPoolId, clientId } = authConfig();
  return CognitoJwtVerifier.create({ userPoolId, clientId, tokenUse: "id" });
}

/** The signed-in admin, or null if the token is missing, forged, expired or has no admin role. */
export async function verifyIdToken(token: string | undefined): Promise<Session | null> {
  if (!token) return null;
  try {
    verifier ??= createVerifier();
    const claims = await verifier.verify(token);
    const groups = claims["cognito:groups"] ?? [];
    const role = ADMIN_ROLES.find((candidate) => groups.includes(candidate));
    if (!role) return null;
    return { id: claims.sub, email: String(claims.email ?? ""), role };
  } catch {
    return null;
  }
}
