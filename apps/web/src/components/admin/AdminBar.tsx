"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { api } from "./api";

export default function AdminBar({ email, superadmin }: { email: string; superadmin: boolean }) {
  const pathname = usePathname();
  const links = [
    { href: "/admin", label: "Dashboard" },
    { href: "/admin/submissions", label: "Submissions" },
    ...(superadmin ? [{ href: "/admin/users", label: "Admin users" }] : []),
  ];

  async function signOut() {
    await api("/api/admin/logout", "POST").catch(() => undefined);
    window.location.assign("/admin/login");
  }

  return (
    <header className="admin-bar">
      <b>Pancreas Foundation Admin</b>
      <nav aria-label="Admin" style={{ display: "flex", gap: 20 }}>
        {links.map(({ href, label }) => (
          <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}>{label}</Link>
        ))}
      </nav>
      <span style={{ fontSize: 13, opacity: 0.8 }}>{email}</span>
      <button type="button" className="btn ghost" onClick={signOut}>Sign out</button>
    </header>
  );
}
