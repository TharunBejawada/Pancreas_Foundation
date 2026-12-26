import "server-only";

import type { AdminRole } from "@pancreas/shared";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ID_COOKIE } from "./cookies";
import { verifyIdToken } from "./verify";

export async function getSession() {
  return verifyIdToken((await cookies()).get(ID_COOKIE)?.value);
}

/** Guard for admin pages. Every page calls this itself; the proxy is only a convenience. */
export async function requirePage(role?: AdminRole) {
  const session = await getSession();
  if (!session) redirect("/admin/login");
  if (role === "superadmin" && session.role !== "superadmin") redirect("/admin");
  return session;
}
