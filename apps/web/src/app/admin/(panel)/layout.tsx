import type { ReactNode } from "react";
import AdminBar from "@/components/admin/AdminBar";
import { requirePage } from "@/server/auth/session";

export default async function PanelLayout({ children }: { children: ReactNode }) {
  const session = await requirePage();
  return (
    <>
      <AdminBar email={session.email} superadmin={session.role === "superadmin"} />
      <main className="admin-main">{children}</main>
    </>
  );
}
