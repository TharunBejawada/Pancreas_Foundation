"use client";

import { CONTACT_LANGUAGES, CONTACT_ROLES, CONTACT_TOPICS } from "@pancreas/shared";
import { useState, type CSSProperties } from "react";
import Honeypot from "./Honeypot";
import { useSubmit } from "./useSubmit";

const labelStyle: CSSProperties = { display: "flex", flexDirection: "column", gap: "6px", fontSize: "15px", fontWeight: "600", color: "#123d2b" };
const fieldStyle: CSSProperties = { font: "16px Poppins,sans-serif", padding: "12px 14px", borderRadius: "12px", border: "1.5px solid #e6d6c9", minHeight: "48px", boxSizing: "border-box", width: "100%", background: "#fff" };

export default function ContactForm() {
  const [role, setRole] = useState<string>(CONTACT_ROLES[0]);
  const { state, onSubmit } = useSubmit(
    "/api/contact",
    (data) => ({ ...Object.fromEntries(data), consent: data.get("consent") === "on" }),
    "Thank you. Our team will call or write back within two working days.",
  );

  return (
    <form onSubmit={onSubmit} onReset={() => setRole(CONTACT_ROLES[0])} style={{ flex: "1.4 1 560px", minWidth: "0", background: "#fff", borderRadius: "24px", padding: "34px", boxShadow: "0 6px 24px rgba(94,32,117,.10)", display: "flex", flexDirection: "column", gap: "18px" }}>
      <div>
        <h2 className="ul" style={{ color: "#4a1660", fontSize: "40px" }}>Send us a message</h2>
        <p style={{ fontSize: "16px", color: "#4a5a52", marginTop: "14px" }}>Fill in the form and someone from our team will call or write back within two working days.</p>
      </div>
      <div role="radiogroup" aria-labelledby="c-role" style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        <span id="c-role" style={{ fontSize: "15px", fontWeight: "600", color: "#123d2b" }}>I am a</span>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
          {CONTACT_ROLES.map((option) => (
            <label key={option} style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "9px 14px", borderRadius: "999px", border: `1.5px solid ${role === option ? "#5e2075" : "#efdcbc"}`, background: role === option ? "#f6ecf7" : "#fff", fontSize: "14px", fontWeight: "500", color: "#4a1660", cursor: "pointer" }}>
              <input type="radio" name="role" value={option} checked={role === option} onChange={() => setRole(option)} style={{ accentColor: "#5e2075" }} />
              {option}
            </label>
          ))}
        </div>
      </div>
      <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,240px),1fr))", gap: "16px" }}>
        <label htmlFor="c-name" style={labelStyle}>Full name
          <input id="c-name" name="name" type="text" required minLength={2} maxLength={100} autoComplete="name" placeholder="Your name" style={fieldStyle} />
        </label>
        <label htmlFor="c-phone" style={labelStyle}>Phone or WhatsApp number
          <input id="c-phone" name="phone" type="tel" required maxLength={20} autoComplete="tel" placeholder="+91" style={fieldStyle} />
        </label>
        <label htmlFor="c-email" style={labelStyle}>Email (optional)
          <input id="c-email" name="email" type="email" maxLength={200} autoComplete="email" placeholder="you@example.com" style={fieldStyle} />
        </label>
        <label htmlFor="c-lang" style={labelStyle}>Preferred language
          <select id="c-lang" name="language" style={fieldStyle}>
            {CONTACT_LANGUAGES.map((option) => <option key={option}>{option}</option>)}
          </select>
        </label>
      </div>
      <label htmlFor="c-topic" style={labelStyle}>How can we help?
        <select id="c-topic" name="topic" style={fieldStyle}>
          {CONTACT_TOPICS.map((option) => <option key={option}>{option}</option>)}
        </select>
      </label>
      <label htmlFor="c-msg" style={labelStyle}>Your message
        <textarea id="c-msg" name="message" rows={5} required minLength={5} maxLength={2000} placeholder="Tell us a little about what you need" style={{ ...fieldStyle, minHeight: "130px", resize: "vertical" }} />
      </label>
      <label style={{ display: "flex", gap: "10px", alignItems: "flex-start", fontSize: "14px", lineHeight: "1.5", color: "#4a5a52" }}>
        <input type="checkbox" name="consent" required style={{ marginTop: "3px", accentColor: "#5e2075", width: "18px", height: "18px", flex: "none" }} />
        I agree that the foundation may contact me about my message. My details will be kept private.
      </label>
      <Honeypot />
      <div style={{ display: "flex", flexWrap: "wrap", gap: "14px", alignItems: "center" }}>
        <button type="submit" className="btn" disabled={state.status === "sending"} style={{ background: "#5e2075", color: "#fff", minHeight: "50px", padding: "0 30px" }}>
          {state.status === "sending" ? "Sending…" : "Send message"}
        </button>
        <span style={{ fontSize: "14px", color: "#4a5a52" }}>Please do not share urgent medical problems here.</span>
      </div>
      <p role="status" style={{ fontSize: "15px", fontWeight: "500", color: state.status === "error" ? "#8a2416" : "#17523a" }}>{state.message}</p>
    </form>
  );
}
