"use client";

import { useState } from "react";
import { profile } from "@/data/site";

export default function CopyEmailButton() {
  const [copied, setCopied] = useState(false);

  async function onCopy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button type="button" className="btn btn-secondary" onClick={onCopy} aria-live="polite">
      {copied ? "Email copied" : "Copy email"}
    </button>
  );
}
