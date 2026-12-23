"use client";

import { useState } from "react";
import type { PageCopy } from "@/lib/i18n";

export function ProverbShareButton({
  copy,
  title
}: Readonly<{
  copy: PageCopy;
  title: string;
}>) {
  const [status, setStatus] = useState("");

  async function share() {
    const url = window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }
      }
    }

    try {
      await navigator.clipboard.writeText(url);
      setStatus(copy.linkCopied);
    } catch {
      window.prompt(copy.copyLink, url);
      setStatus(copy.copyLink);
    }
  }

  return (
    <div className="share-control">
      <button className="share-button" type="button" onClick={share}>
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
          <path d="M12 15V3m0 0L7.5 7.5M12 3l4.5 4.5M5 13v5.5A2.5 2.5 0 0 0 7.5 21h9a2.5 2.5 0 0 0 2.5-2.5V13" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        {copy.shareProverb}
      </button>
      <span className="share-status" aria-live="polite">{status}</span>
    </div>
  );
}
