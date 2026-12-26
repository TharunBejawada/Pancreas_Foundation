import { NextResponse, type NextRequest } from "next/server";
import { cookieOptions, ID_COOKIE, ID_MAX_AGE, REFRESH_COOKIE } from "@/server/auth/cookies";
import { refresh } from "@/server/auth/signin";
import { verifyIdToken } from "@/server/auth/verify";

/**
 * Renews the short-lived token and sends signed-out visitors to the login page.
 * Pages and APIs still check the session themselves.
 */
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const open = pathname === "/admin/login" || ["/api/admin/login", "/api/admin/new-password", "/api/admin/logout"].includes(pathname);
  if (open || (await verifyIdToken(request.cookies.get(ID_COOKIE)?.value))) return NextResponse.next();

  const refreshToken = request.cookies.get(REFRESH_COOKIE)?.value;
  if (refreshToken) {
    try {
      const { idToken } = await refresh(refreshToken);
      // Put the new token on the request too, so this render already sees it.
      request.cookies.set(ID_COOKIE, idToken);
      const response = NextResponse.next({ request: { headers: request.headers } });
      response.cookies.set(ID_COOKIE, idToken, cookieOptions(ID_MAX_AGE));
      return response;
    } catch {
      // Revoked, expired or disabled: fall through to signed out.
    }
  }

  const response = pathname.startsWith("/api/")
    ? NextResponse.json({ error: "Please sign in." }, { status: 401 })
    : NextResponse.redirect(new URL("/admin/login", request.url));
  response.cookies.delete(ID_COOKIE);
  response.cookies.delete(REFRESH_COOKIE);
  return response;
}

export const config = { matcher: ["/admin/:path*", "/api/admin/:path*"] };
