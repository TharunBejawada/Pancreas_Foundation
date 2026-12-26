"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** A native dialog: focus is trapped and Escape closes it without extra code. */
export default function Modal({ label, onClose, children }: { label: string; onClose: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  return (
    <dialog ref={ref} aria-label={label} onClose={onClose} onClick={(event) => event.target === ref.current && onClose()}>
      <div className="dialog-body">{children}</div>
    </dialog>
  );
}
