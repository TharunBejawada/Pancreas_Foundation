import Link from "next/link";
import type { ReactNode } from "react";
import Icon from "./Icon";

const PILLARS = ["Support", "Educate", "Care", "Training"];

/** Split-screen frame for the sign-in screens: brand story beside the form. */
export default function AuthShell({ children }: { children: ReactNode }) {
  return (
    <main className="auth">
      <aside className="auth-brand" aria-hidden="true">
        <span className="orb orb-a" />
        <span className="orb orb-b" />
        <span className="orb orb-c" />
        <div className="auth-story">
          <p className="auth-headline">Every patient deserves clear answers.</p>
          <p className="auth-sub">Manage the content and messages that help people facing pancreatic disease across India.</p>
          <div className="auth-art">
            <img src="/images/hero-pancreas.png" alt="" />
          </div>
          <ul className="auth-pillars">
            {PILLARS.map((pillar) => <li key={pillar}>{pillar}</li>)}
          </ul>
        </div>
      </aside>
      <div className="auth-panel">
        <Link href="/" className="auth-back"><Icon name="back" />Back to website</Link>
        <div className="auth-box">
          <Link href="/" className="auth-logo">
            <img src="/images/logo.jpg" alt="Pancreas Foundation India, go to the website" />
          </Link>
          {children}
          <p className="auth-secure"><Icon name="shield" />Authorised staff only. Your connection is encrypted.</p>
        </div>
      </div>
    </main>
  );
}
