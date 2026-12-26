import { cookies } from "next/headers";
import { ID_COOKIE, REFRESH_COOKIE } from "@/server/auth/cookies";
import { revoke } from "@/server/auth/signin";
import { crossSite, fail } from "@/server/http";

export async function POST(request: Request) {
  if (crossSite(request)) return fail("Forbidden.", 403);
  const store = await cookies();
  const refreshToken = store.get(REFRESH_COOKIE)?.value;
  store.delete(ID_COOKIE);
  store.delete(REFRESH_COOKIE);
  if (refreshToken) await revoke(refreshToken).catch(() => console.error("Could not revoke the refresh token"));
  return Response.json({ ok: true });
}
