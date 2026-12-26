"use client";

import { useState } from "react";
import Icon from "./Icon";
import { uploadImage } from "./uploadImage";

type Value = { src: string; alt: string };

export default function ImageField({ label, value, onChange }: { label: string; value: Value; onChange: (value: Value) => void }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function pick(file?: File) {
    if (!file) return;
    setBusy(true);
    setError("");
    try {
      onChange({ ...value, src: await uploadImage(file) });
    } catch (failure) {
      setError((failure as Error).message);
    }
    setBusy(false);
  }

  return (
    <fieldset className="image-field">
      <legend>{label}</legend>
      <div className="image-preview">{value.src ? <img src={value.src} alt="" /> : <Icon name="image" />}</div>
      <div className="image-controls">
        <div className="row-actions">
          <label className="button soft small">
            {busy ? "Uploading…" : value.src ? "Replace image" : "Upload image"}
            <input className="sr-only" type="file" accept="image/png,image/jpeg,image/webp" aria-label={`Upload ${label.toLowerCase()}`} disabled={busy} onChange={(event) => { void pick(event.target.files?.[0]); event.target.value = ""; }} />
          </label>
          {value.src && <button type="button" className="button soft small" onClick={() => onChange({ src: "", alt: "" })}>Remove</button>}
        </div>
        <input className="input" aria-label={`${label}: description for screen readers`} placeholder="Describe the image (alt text)" maxLength={200} value={value.alt} onChange={(event) => onChange({ ...value, alt: event.target.value })} />
        {error && <p className="error" role="alert">{error}</p>}
      </div>
    </fieldset>
  );
}
