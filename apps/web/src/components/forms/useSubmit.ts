"use client";

import { useState, type FormEvent } from "react";

export type SubmitState = { status: "idle" | "sending" | "sent" | "error"; message?: string };

export function useSubmit(url: string, toBody: (data: FormData) => unknown, success: string) {
  const [state, setState] = useState<SubmitState>({ status: "idle" });

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setState({ status: "sending" });
    try {
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(toBody(new FormData(form))),
      });
      if (!response.ok) {
        const body = (await response.json().catch(() => null)) as { error?: string } | null;
        setState({ status: "error", message: body?.error ?? "Something went wrong. Please try again." });
        return;
      }
      form.reset();
      setState({ status: "sent", message: success });
    } catch {
      setState({ status: "error", message: "We could not reach the server. Please check your connection." });
    }
  }

  return { state, onSubmit };
}
