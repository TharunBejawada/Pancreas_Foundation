"use client";

import Honeypot from "./Honeypot";
import { useSubmit } from "./useSubmit";

export default function NewsletterForm() {
  const { state, onSubmit } = useSubmit(
    "/api/newsletter",
    (data) => ({ email: data.get("email"), website: data.get("website") }),
    "Thank you. You are subscribed.",
  );

  return (
    <form onSubmit={onSubmit} style={{ display: "flex", gap: "10px", flexWrap: "wrap", flex: "0 1 460px", minWidth: "0" }}>
      <label htmlFor="wn-email" style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}>Email address</label>
      <input id="wn-email" name="email" type="email" required maxLength={200} placeholder="Your email address" style={{ flex: "1 1 220px", minWidth: "0", font: "16px Poppins,sans-serif", padding: "11px 14px", borderRadius: "12px", border: "0", minHeight: "46px", boxSizing: "border-box" }} />
      <Honeypot />
      <button type="submit" className="btn" disabled={state.status === "sending"} style={{ background: "#f28c1b", color: "#1f1300" }}>Subscribe</button>
      <p role="status" style={{ flexBasis: "100%", fontSize: "14px", color: "#ead7f0" }}>{state.message}</p>
    </form>
  );
}
