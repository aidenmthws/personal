"use client";

import { useState, useSyncExternalStore } from "react";

import { buttonStyles } from "@/components/ui/button-styles";

type CopyEmailProps = {
  email: string;
  labels: { action: string; done: string; failed: string };
};

type CopyState = "idle" | "done" | "failed";

const subscribe = () => () => {};

/**
 * Sits beside the address, which is a plain email link. The button does nothing
 * without script, so it holds its space, hidden, until the page hydrates.
 */
export function CopyEmail({ email, labels }: CopyEmailProps) {
  const [state, setState] = useState<CopyState>("idle");
  const hydrated = useSyncExternalStore(subscribe, () => true, () => false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setState("done");
    } catch {
      setState("failed");
    }
  }

  return (
    <div className={`flex flex-wrap items-center gap-x-4 ${hydrated ? "" : "invisible"}`}>
      <button type="button" onClick={copy} className={buttonStyles.link}>
        {labels.action}
      </button>
      <p role="status" className="text-label">
        {state === "done" && labels.done}
        {state === "failed" && (
          <>
            {labels.failed} <span className="font-mono select-all">{email}</span>
          </>
        )}
      </p>
    </div>
  );
}
