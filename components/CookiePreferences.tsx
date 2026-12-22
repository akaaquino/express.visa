"use client";

import { reopenConsent } from "@/lib/consent";

export default function CookiePreferences() {
  return (
    <button
      type="button"
      onClick={reopenConsent}
      className="cursor-pointer self-start text-left md:self-baseline hover:underline"
    >
      Preferências de cookies
    </button>
  );
}
