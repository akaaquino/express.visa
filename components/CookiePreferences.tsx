"use client";

import { reopenConsent } from "@/lib/consent";

export default function CookiePreferences({ className = "" }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={reopenConsent}
      className={`cursor-pointer text-left ${className}`}
    >
      Preferências de cookies
    </button>
  );
}
