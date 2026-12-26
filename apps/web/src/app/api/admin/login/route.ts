import { loginSchema } from "@pancreas/shared";
import { signInError, startSession } from "@/server/auth/respond";
import { signIn } from "@/server/auth/signin";
import { crossSite, fail, readJson } from "@/server/http";
import { rateLimited } from "@/server/rateLimit";

export async function POST(request: Request) {
  if (crossSite(request)) return fail("Forbidden.", 403);
  if (rateLimited(request, "login", 10)) return fail("Too many attempts. Please wait a few minutes.", 429);
  const body = await readJson(request, loginSchema);
  if ("error" in body) return body.error;
  try {
    const result = await signIn(body.data.email, body.data.password);
    if ("newPasswordSession" in result) return Response.json({ newPasswordSession: result.newPasswordSession });
    return await startSession(result.tokens, body.data.remember);
  } catch (error) {
    return signInError(error);
  }
}
