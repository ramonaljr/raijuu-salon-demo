import React from "react";

interface MarloweLogoProps {
  tone?: "dark" | "light" | "bronze";
  showSubtitle?: boolean;
  className?: string;
}

export function MarloweLogo({
  tone = "dark",
  showSubtitle = false,
  className = "",
}: MarloweLogoProps) {
  const textColor =
    tone === "light"
      ? "text-parchment"
      : tone === "bronze"
        ? "text-bronze"
        : "text-espresso";

  const accentColor =
    tone === "light"
      ? "text-bronze-light"
      : tone === "bronze"
        ? "text-espresso"
        : "text-bronze";

  const subtitleColor =
    tone === "light" ? "text-muted-inverse" : "text-muted-ink";

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <span
        className={`inline-flex items-center font-sans text-sm font-semibold uppercase tracking-[0.26em] sm:text-[15px] ${textColor}`}
      >
        <span>MAR</span>
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={`mx-1 -translate-y-[0.5px] shrink-0 ${accentColor}`}
        >
          <circle cx="6.5" cy="18" r="2.6" stroke="currentColor" strokeWidth="1.65" />
          <circle cx="17.5" cy="18" r="2.6" stroke="currentColor" strokeWidth="1.65" />
          <path
            d="M8.4 16.1L18.2 4.2M15.6 16.1L5.8 4.2"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinecap="round"
          />
        </svg>
        <span>LOWE</span>
      </span>

      {showSubtitle && (
        <span
          className={`hidden border-l border-current/20 pl-2.5 font-mono text-[10px] uppercase tracking-[0.18em] sm:inline ${subtitleColor}`}
        >
          Studio
        </span>
      )}
    </span>
  );
}
