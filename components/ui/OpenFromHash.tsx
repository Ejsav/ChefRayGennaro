"use client";

import { useEffect } from "react";

// A link to one answer (/questions#cost) lands on a closed <details>. This
// opens the one the address names, on arrival and when the hash changes.
// Without JavaScript the answer is still in the page, one click away.
export function OpenFromHash() {
  useEffect(() => {
    const open = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!id) return;
      const el = document.getElementById(id);
      if (el instanceof HTMLDetailsElement) el.open = true;
    };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, []);
  return null;
}
