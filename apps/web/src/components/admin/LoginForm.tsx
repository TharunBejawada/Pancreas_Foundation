"use client";

import { passwordSchema } from "@pancreas/shared";
import { useState, type FormEvent } from "react";
import { api } from "./api";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [session, setSession] = useState<string>();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const password = String(data.get("password"));
    setError("");

    if (session) {
      const check = passwordSchema.safeParse(password);
      if (!check.success) return setError(check.error.issues[0].message);
      if (password !== data.get("confirm")) return setError("The two passwords do not match.");
    }

    setBusy(true);
    try {
      const result = session
        ? await api<{ newPasswordSession?: string }>("/api/admin/new-password", "POST", { email, password, session })
        : await api<{ newPasswordSession?: string }>("/api/admin/login", "POST", { email, password });
      if (result.newPasswordSession) {
        form.reset();
        setSession(result.newPasswordSession);
      } else {
        // A full load, so nothing from a previous session stays cached.
        window.location.assign("/admin");
        return;
      }
    } catch (failure) {
      setError((failure as Error).message);
    }
    setBusy(false);
  }

  return (
    <form className="card" onSubmit={onSubmit} method="post">
      <h1>{session ? "Choose a new password" : "Admin sign in"}</h1>
      {session ? (
        <>
          <p style={{ fontSize: 14 }}>Your temporary password works once. Use at least 12 characters with upper and lower case, a number and a symbol.</p>
          <label className="field" key="new">New password
            <input name="password" type="password" required autoComplete="new-password" autoFocus />
          </label>
          <label className="field">Confirm new password
            <input name="confirm" type="password" required autoComplete="new-password" />
          </label>
        </>
      ) : (
        <>
          <label className="field">Email
            <input type="email" required autoComplete="username" value={email} onChange={(event) => setEmail(event.target.value)} />
          </label>
          <label className="field">Password
            <input name="password" type="password" required autoComplete="current-password" />
          </label>
        </>
      )}
      {error && <p className="error" role="alert">{error}</p>}
      <button type="submit" className="btn primary" disabled={busy}>{busy ? "Please wait…" : session ? "Save password" : "Sign in"}</button>
    </form>
  );
}
