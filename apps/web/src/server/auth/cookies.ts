/** Token cookies. Never readable by scripts, never sent on cross-site requests. */
export const ID_COOKIE = "pf_id";
export const REFRESH_COOKIE = "pf_refresh";

export const ID_MAX_AGE = 15 * 60;
export const REFRESH_MAX_AGE = 12 * 60 * 60;

export const cookieOptions = (maxAge: number) =>
  ({ httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge }) as const;
