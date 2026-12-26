import type { ReactNode } from "react";
import Sidebar from "@/components/admin/Sidebar";
import { requirePage } from "@/server/auth/session";

export default async function PanelLayout({ children }: { children: ReactNode }) {
  const session = await requirePage();
  return (
    <div className="shell">
      <Sidebar email={session.email} superadmin={session.role === "superadmin"} />
      <main className="admin-main">{children}</main>
    </div>
  );
}
