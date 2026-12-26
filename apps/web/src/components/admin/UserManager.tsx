"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import type { AdminUser } from "@/server/admins";
import { api } from "./api";
import Icon from "./Icon";
import Modal from "./Modal";
import { PageHeader } from "./ui";

type Action = "disable" | "enable" | "reset-password" | "delete";

const CONFIRM: Partial<Record<Action, { title: string; detail: string; button: string; danger: boolean }>> = {
  disable: { title: "Disable this admin?", detail: "They will not be able to sign in until you enable them again.", button: "Disable account", danger: true },
  "reset-password": { title: "Reset this password?", detail: "Their current password stops working and you get a new temporary one.", button: "Reset now", danger: false },
  delete: { title: "Delete this admin?", detail: "This cannot be undone.", button: "Delete account", danger: true },
};

export default function UserManager({ users }: { users: AdminUser[] }) {
  const router = useRouter();
  const [secret, setSecret] = useState<{ email: string; password: string }>();
  const [pending, setPending] = useState<{ user: AdminUser; action: Action }>();
  const [adding, setAdding] = useState(false);
  const [toast, setToast] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 3000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  async function run(work: () => Promise<string>) {
    setBusy(true);
    setError("");
    setSecret(undefined);
    try {
      setToast(await work());
      router.refresh();
    } catch (failure) {
      setError((failure as Error).message);
    }
    setBusy(false);
  }

  function add(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = String(new FormData(event.currentTarget).get("email")).trim().toLowerCase();
    setAdding(false);
    void run(async () => {
      const result = await api<{ temporaryPassword: string }>("/api/admin/users", "POST", { email });
      setSecret({ email, password: result.temporaryPassword });
      return "Admin added";
    });
  }

  function apply(user: AdminUser, action: Action) {
    setPending(undefined);
    const url = `/api/admin/users/${encodeURIComponent(user.id)}`;
    void run(async () => {
      if (action === "delete") {
        await api(url, "DELETE");
        return "Admin deleted";
      }
      const result = await api<{ temporaryPassword?: string }>(url, "PATCH", { action });
      if (result.temporaryPassword) setSecret({ email: user.email, password: result.temporaryPassword });
      return action === "enable" ? "Account enabled" : action === "disable" ? "Account disabled" : "Password reset";
    });
  }

  const ask = (user: AdminUser, action: Action) => (CONFIRM[action] ? setPending({ user, action }) : apply(user, action));
  const confirm = pending && CONFIRM[pending.action];

  return (
    <>
      <PageHeader title="Admin users" description={`${users.length} ${users.length === 1 ? "person has" : "people have"} access to this dashboard.`}>
        <button type="button" className="button solid" disabled={busy} onClick={() => setAdding(true)}><Icon name="plus" />Add admin</button>
      </PageHeader>
      {error && <p className="error" role="alert">{error}</p>}
      {secret && (
        <div className="notice">
          <div>
            Temporary password for <b>{secret.email}</b>: <code>{secret.password}</code>
            <br />Share it privately. It is shown only now, works for 7 days, and must be changed at first sign-in.
          </div>
          <button type="button" className="button soft small" onClick={() => navigator.clipboard.writeText(secret.password).then(() => setToast("Password copied"), () => setError("Copy failed. Select the password instead."))}>
            <Icon name="copy" />Copy
          </button>
        </div>
      )}
      <section className="card table-scroll">
        <table className="users">
          <thead>
            <tr><th>User</th><th>Role</th><th>Status</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>
                  <span className="who"><span className="avatar" aria-hidden="true">{user.email[0]}</span>{user.email}</span>
                </td>
                <td><span className="badge">{user.role === "superadmin" ? "Superadmin" : "Admin"}</span></td>
                <td>
                  <span className={`badge dot ${!user.enabled ? "off" : user.pending ? "warn" : "good"}`}>
                    {!user.enabled ? "Disabled" : user.pending ? "Invited" : "Active"}
                  </span>
                </td>
                <td>
                  {user.role === "admin" ? (
                    <div className="row-actions">
                      <button type="button" className="button soft small" disabled={busy} onClick={() => ask(user, user.enabled ? "disable" : "enable")}>{user.enabled ? "Disable" : "Enable"}</button>
                      <button type="button" className="button soft small" disabled={busy} onClick={() => ask(user, "reset-password")}>Reset password</button>
                      <button type="button" className="button soft small" disabled={busy} onClick={() => ask(user, "delete")}>Delete</button>
                    </div>
                  ) : (
                    <span style={{ color: "var(--muted)", fontSize: 13 }}>Managed from AWS</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {adding && (
        <Modal label="Add admin" onClose={() => setAdding(false)}>
          <h2>Add an admin</h2>
          <form onSubmit={add} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <label className="field">New admin&apos;s email
              <input className="input" name="email" type="email" required maxLength={200} autoComplete="off" autoFocus />
            </label>
            <div className="row-actions" style={{ justifyContent: "flex-end" }}>
              <button type="button" className="button soft" onClick={() => setAdding(false)}>Cancel</button>
              <button type="submit" className="button solid">Create account</button>
            </div>
          </form>
        </Modal>
      )}
      {pending && confirm && (
        <Modal label={confirm.title} onClose={() => setPending(undefined)}>
          <h2>{confirm.title}</h2>
          <p style={{ fontSize: 14 }}><b>{pending.user.email}</b><br />{confirm.detail}</p>
          <div className="row-actions" style={{ justifyContent: "flex-end" }}>
            <button type="button" className="button soft" onClick={() => setPending(undefined)}>Cancel</button>
            <button type="button" className={`button ${confirm.danger ? "danger" : "solid"}`} onClick={() => apply(pending.user, pending.action)}>{confirm.button}</button>
          </div>
        </Modal>
      )}
      <div className="toast" role="status">{toast}</div>
    </>
  );
}
