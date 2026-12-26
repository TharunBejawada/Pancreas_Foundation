/** Token cookies. Never readable by scripts, never sent on cross-site requests. */
export const ID_COOKIE = "pf_id";
export const REFRESH_COOKIE = "pf_refresh";

export const ID_MAX_AGE = 15 * 60;
/** Must not exceed RefreshTokenValidity in infra/stack.yml. */
export const REMEMBER_MAX_AGE = 30 * 24 * 60 * 60;

/** Without a max age the cookie is dropped when the browser closes. */
export const cookieOptions = (maxAge?: number) =>
  ({ httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge }) as const;
