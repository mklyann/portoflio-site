"use client";

import { useState } from "react";

export default function CopyButton({ email }: { email: string }) {
  const [done, setDone] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setDone(true);
      setTimeout(() => setDone(false), 2000);
    } catch {
      location.href = `mailto:${email}`;
    }
  }

  return (
    <button type="button" className={done ? "btn btn-line copy done" : "btn btn-line copy"} onClick={copy}>
      {done ? "Adresse copiée" : "Copier l'adresse"}
    </button>
  );
}
