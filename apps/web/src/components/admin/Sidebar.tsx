"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { api } from "./api";
import Icon, { type IconName } from "./Icon";

type Item = { href: string; label: string; icon: IconName };

export default function Sidebar({ email, superadmin }: { email: string; superadmin: boolean }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // New content sections are added to this list.
  const items: Item[] = [
    { href: "/admin", label: "Dashboard", icon: "home" },
    { href: "/admin/content/blogs", label: "Blog posts", icon: "article" },
    { href: "/admin/content/conditions", label: "Conditions", icon: "heart" },
    { href: "/admin/content/procedures", label: "Procedures", icon: "pulse" },
    { href: "/admin/submissions", label: "Submissions", icon: "inbox" },
    ...(superadmin ? [{ href: "/admin/users", label: "Admin users", icon: "users" } as Item] : []),
  ];

  async function signOut() {
    await api("/api/admin/logout", "POST").catch(() => undefined);
    window.location.assign("/admin/login");
  }

  return (
    <>
      <div className="topbar">
        <button type="button" className="icon-button" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}><Icon name="menu" /></button>
        <img src="/images/logo.jpg" alt="Pancreas Foundation India" />
        <span className="avatar" aria-hidden="true">{email[0]}</span>
      </div>
      {open && <button type="button" className="scrim" aria-label="Close menu" onClick={() => setOpen(false)} />}
      <aside className={open ? "sidebar open" : "sidebar"}>
        <button type="button" className="icon-button side-close" aria-label="Close menu" onClick={() => setOpen(false)}><Icon name="close" /></button>
        <Link href="/admin" className="side-logo" onClick={() => setOpen(false)}>
          <img src="/images/logo.jpg" alt="Pancreas Foundation India admin home" />
        </Link>
        <nav aria-label="Admin" className="side-nav">
          <span className="side-title">Manage</span>
          {items.map((item) => (
            <Link key={item.href} href={item.href} aria-current={pathname === item.href || (item.href !== "/admin" && pathname.startsWith(`${item.href}/`)) ? "page" : undefined} onClick={() => setOpen(false)}>
              <Icon name={item.icon} />
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="side-foot">
          <a className="side-link" href="/" target="_blank" rel="noreferrer"><Icon name="external" />View website</a>
          <div className="me">
            <span className="avatar" aria-hidden="true">{email[0]}</span>
            <div className="me-text">
              <b title={email}>{email}</b>
              <span>{superadmin ? "Superadmin" : "Admin"}</span>
            </div>
            <button type="button" className="icon-button" aria-label="Sign out" title="Sign out" onClick={signOut}><Icon name="logout" /></button>
          </div>
        </div>
      </aside>
    </>
  );
}
