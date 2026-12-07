"use client";

import { useEffect, useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [label, setLabel] = useState("Copy email");

  useEffect(() => {
    if (label === "Copy email") return;
    const id = setTimeout(() => setLabel("Copy email"), 2500);
    return () => clearTimeout(id);
  }, [label]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setLabel("Copied");
    } catch {
      setLabel("Couldn’t copy");
    }
  };

  return (
    <button type="button" className="btn" onClick={copy}><span aria-live="polite">{label}</span></button>
  );
}
