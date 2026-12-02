"use client";

import type { ReactNode } from "react";

const encodedContactEmail = "aW5mb0Bkb3VibGVkaWdpdHN0cmF0ZWdpZXMuY29t";

export function ContactEmailButton({
  children,
  className,
}: {
  children: ReactNode;
  className: string;
}) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.location.assign(`mailto:${window.atob(encodedContactEmail)}`)}
    >
      {children}
    </button>
  );
}
