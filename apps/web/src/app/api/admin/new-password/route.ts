import { newPasswordSchema } from "@pancreas/shared";
import { signInError, startSession } from "@/server/auth/respond";
import { setNewPassword } from "@/server/auth/signin";
import { crossSite, fail, readJson } from "@/server/http";
import { rateLimited } from "@/server/rateLimit";

export async function POST(request: Request) {
  if (crossSite(request)) return fail("Forbidden.", 403);
  if (rateLimited(request, "new-password", 10)) return fail("Too many attempts. Please wait a few minutes.", 429);
  const body = await readJson(request, newPasswordSchema);
  if ("error" in body) return body.error;
  try {
    return await startSession(await setNewPassword(body.data.email, body.data.password, body.data.session), body.data.remember);
  } catch (error) {
    return signInError(error);
  }
}
