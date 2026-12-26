"use client";

import Honeypot from "./Honeypot";
import { useSubmit } from "./useSubmit";

export default function NewsletterForm({ id = "wn-email", stacked = false }: { id?: string; stacked?: boolean }) {
  const { state, onSubmit } = useSubmit(
    "/api/newsletter",
    (data) => ({ email: data.get("email"), website: data.get("website") }),
    "Thank you. You are subscribed.",
  );

  return (
    <form onSubmit={onSubmit} style={{ display: "flex", gap: "10px", flexWrap: "wrap", flex: stacked ? "none" : "0 1 460px", minWidth: "0" }}>
      <label htmlFor={id} style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}>Email address</label>
      <input id={id} name="email" type="email" required maxLength={200} placeholder="Your email address" style={{ flex: stacked ? "1 1 100%" : "1 1 220px", minWidth: "0", font: "16px Poppins,sans-serif", padding: "11px 14px", borderRadius: "12px", border: "0", minHeight: "46px", boxSizing: "border-box" }} />
      <Honeypot />
      <button type="submit" className="btn" disabled={state.status === "sending"} style={{ background: "#f28c1b", color: "#1f1300", flex: stacked ? "1" : undefined }}>Subscribe</button>
      <p role="status" style={{ flexBasis: "100%", fontSize: "14px", color: "#ead7f0" }}>{state.message}</p>
    </form>
  );
}
