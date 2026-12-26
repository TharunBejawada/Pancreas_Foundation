"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import type { AdminUser } from "@/server/admins";
import { api } from "./api";

export default function UserManager({ users }: { users: AdminUser[] }) {
  const router = useRouter();
  const [secret, setSecret] = useState<{ email: string; password: string }>();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function run(work: () => Promise<void>) {
    setBusy(true);
    setError("");
    setSecret(undefined);
    try {
      await work();
      router.refresh();
    } catch (failure) {
      setError((failure as Error).message);
    }
    setBusy(false);
  }

  function add(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const email = String(new FormData(form).get("email")).trim().toLowerCase();
    void run(async () => {
      const result = await api<{ temporaryPassword: string }>("/api/admin/users", "POST", { email });
      setSecret({ email, password: result.temporaryPassword });
      form.reset();
    });
  }

  const act = (user: AdminUser, action: "disable" | "enable" | "reset-password") =>
    run(async () => {
      const result = await api<{ temporaryPassword?: string }>(`/api/admin/users/${encodeURIComponent(user.id)}`, "PATCH", { action });
      if (result.temporaryPassword) setSecret({ email: user.email, password: result.temporaryPassword });
    });

  function remove(user: AdminUser) {
    if (!window.confirm(`Delete the admin account for ${user.email}?`)) return;
    void run(async () => {
      await api(`/api/admin/users/${encodeURIComponent(user.id)}`, "DELETE");
    });
  }

  return (
    <>
      <form className="card" onSubmit={add} style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "flex-end" }}>
        <label className="field" style={{ flex: "1 1 260px" }}>New admin&apos;s email
          <input name="email" type="email" required maxLength={200} autoComplete="off" />
        </label>
        <button type="submit" className="btn primary" disabled={busy} style={{ minHeight: 48 }}>Add admin</button>
      </form>
      {error && <p className="error" role="alert">{error}</p>}
      {secret && (
        <div className="notice" role="status">
          Temporary password for <b>{secret.email}</b>: <code>{secret.password}</code>
          <br />Share it privately. It is shown only now, works for 7 days, and must be changed at first sign-in.
        </div>
      )}
      <section className="card table-scroll">
        <table>
          <thead>
            <tr><th>Email</th><th>Role</th><th>Status</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.email}</td>
                <td>{user.role === "superadmin" ? "Superadmin" : "Admin"}</td>
                <td>{!user.enabled ? "Disabled" : user.pending ? "Invited" : "Active"}</td>
                <td>
                  {user.role === "admin" && (
                    <div className="row-actions">
                      <button type="button" className="btn ghost" disabled={busy} onClick={() => act(user, user.enabled ? "disable" : "enable")}>{user.enabled ? "Disable" : "Enable"}</button>
                      <button type="button" className="btn ghost" disabled={busy} onClick={() => act(user, "reset-password")}>Reset password</button>
                      <button type="button" className="btn ghost" disabled={busy} onClick={() => remove(user)}>Delete</button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </>
  );
}
