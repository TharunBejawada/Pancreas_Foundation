import "server-only";

import { cookies } from "next/headers";
import { cookieOptions, ID_COOKIE, ID_MAX_AGE, REFRESH_COOKIE, REMEMBER_MAX_AGE } from "./cookies";
import { revoke, type Tokens } from "./signin";
import { verifyIdToken } from "./verify";

/** Stores the tokens for an admin, or refuses an account that has no admin role. */
export async function startSession({ idToken, refreshToken }: Tokens, remember: boolean) {
  if (!(await verifyIdToken(idToken))) {
    if (refreshToken) await revoke(refreshToken);
    return Response.json({ error: "This account does not have admin access." }, { status: 403 });
  }
  const store = await cookies();
  store.set(ID_COOKIE, idToken, cookieOptions(ID_MAX_AGE));
  if (refreshToken) store.set(REFRESH_COOKIE, refreshToken, cookieOptions(remember ? REMEMBER_MAX_AGE : undefined));
  return Response.json({ ok: true });
}

export function signInError(error: unknown) {
  const name = error instanceof Error ? error.name : "";
  // Deliberately the same answer for a wrong password, an unknown address and a disabled account.
  if (name === "NotAuthorizedException" || name === "UserNotFoundException") {
    return Response.json({ error: "Email or password is incorrect, or the session has expired." }, { status: 401 });
  }
  if (name === "InvalidPasswordException") return Response.json({ error: "Choose a stronger password." }, { status: 400 });
  if (name === "TooManyRequestsException" || name === "LimitExceededException") {
    return Response.json({ error: "Too many attempts. Please wait a few minutes." }, { status: 429 });
  }
  console.error("Sign-in failed", name);
  return Response.json({ error: "Sign-in is unavailable right now." }, { status: 503 });
}
