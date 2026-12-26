"use client";

import { PASSWORD_RULES, passwordSchema } from "@pancreas/shared";
import { useEffect, useState, type FormEvent } from "react";
import { api } from "./api";
import Icon from "./Icon";
import PasswordField from "./PasswordField";

/** Only the address is kept here. Passwords are left to the browser's password manager. */
const EMAIL_KEY = "pf_admin_email";

type Result = { newPasswordSession?: string };

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [remember, setRemember] = useState(false);
  const [session, setSession] = useState<string>();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem(EMAIL_KEY);
    if (saved) {
      setEmail(saved);
      setRemember(true);
    }
  }, []);

  const passed = PASSWORD_RULES.filter((rule) => rule.test(password)).length;

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (session) {
      const check = passwordSchema.safeParse(password);
      if (!check.success) return setError(check.error.issues[0].message);
      if (password !== confirm) return setError("The two passwords do not match.");
    }

    setBusy(true);
    try {
      const result = session
        ? await api<Result>("/api/admin/new-password", "POST", { email, password, session, remember })
        : await api<Result>("/api/admin/login", "POST", { email, password, remember });
      if (result.newPasswordSession) {
        setPassword("");
        setSession(result.newPasswordSession);
      } else {
        if (remember) window.localStorage.setItem(EMAIL_KEY, email);
        else window.localStorage.removeItem(EMAIL_KEY);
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
    <form key={session ? "new" : "signin"} className="auth-form" onSubmit={onSubmit} method="post">
      <header>
        <h1>{session ? "Choose your password" : "Welcome back"}</h1>
        <p>{session ? "Your temporary password works once. Set one only you know." : "Sign in to the admin dashboard."}</p>
      </header>

      {session ? (
        <>
          {/* Lets password managers save the new password against the right account. */}
          <input type="email" name="username" autoComplete="username" value={email} readOnly hidden />
          <PasswordField id="new-password" label="New password" required autoFocus autoComplete="new-password" value={password} onChange={(event) => setPassword(event.target.value)} />
          <div className="strength" data-score={passed} aria-hidden="true">
            {PASSWORD_RULES.map((rule, index) => <span key={rule.label} className={index < passed ? "on" : undefined} />)}
          </div>
          <ul className="rules" aria-label="Password requirements">
            {PASSWORD_RULES.map((rule) => {
              const met = rule.test(password);
              return (
                <li key={rule.label} className={met ? "met" : undefined}>
                  <Icon name="check" />
                  {rule.label}
                  <span className="sr-only">{met ? " (done)" : " (still needed)"}</span>
                </li>
              );
            })}
          </ul>
          <PasswordField id="confirm-password" label="Confirm password" required autoComplete="new-password" value={confirm} onChange={(event) => setConfirm(event.target.value)} />
          {confirm && (
            <p className={password === confirm ? "hint good" : "hint warn"}>{password === confirm ? "Passwords match" : "Passwords do not match yet"}</p>
          )}
        </>
      ) : (
        <>
          <div className="field">
            <label htmlFor="email">Email</label>
            <div className="control">
              <Icon name="mail" />
              <input id="email" name="email" type="email" required autoComplete="username" placeholder="you@example.com" maxLength={200} value={email} onChange={(event) => setEmail(event.target.value)} />
            </div>
          </div>
          <PasswordField id="password" label="Password" required autoComplete="current-password" placeholder="Enter your password" value={password} onChange={(event) => setPassword(event.target.value)} />
          <label className="remember">
            <input type="checkbox" checked={remember} onChange={(event) => setRemember(event.target.checked)} />
            Remember me for 30 days
          </label>
        </>
      )}

      {error && <p className="auth-error" role="alert">{error}</p>}

      <button type="submit" className="auth-submit" disabled={busy}>
        {busy ? <><span className="spinner" aria-hidden="true" />Please wait</> : <>{session ? "Save and continue" : "Sign in"}<Icon name="arrow" /></>}
      </button>

      {!session && <p className="auth-help">Forgot your password? Ask your superadmin to reset it.</p>}
    </form>
  );
}
