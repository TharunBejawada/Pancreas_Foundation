"use client";

import { useState, type InputHTMLAttributes } from "react";
import Icon from "./Icon";

type Props = InputHTMLAttributes<HTMLInputElement> & { id: string; label: string };

/** Password input with a show/hide button and a Caps Lock warning. */
export default function PasswordField({ id, label, ...input }: Props) {
  const [visible, setVisible] = useState(false);
  const [capsLock, setCapsLock] = useState(false);

  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <div className="control">
        <Icon name="lock" />
        <input
          {...input}
          id={id}
          type={visible ? "text" : "password"}
          autoCapitalize="none"
          spellCheck={false}
          maxLength={128}
          onKeyUp={(event) => setCapsLock(event.getModifierState("CapsLock"))}
          onBlur={() => setCapsLock(false)}
        />
        <button type="button" className="reveal-toggle" aria-label={visible ? `Hide ${label.toLowerCase()}` : `Show ${label.toLowerCase()}`} aria-pressed={visible} onClick={() => setVisible(!visible)}>
          <Icon name={visible ? "eyeOff" : "eye"} />
        </button>
      </div>
      {capsLock && <p className="hint warn">Caps Lock is on</p>}
    </div>
  );
}
