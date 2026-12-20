import React from "react";

export function BrandLogo({ size = "md", tone = "light" }) {
  return (
    <span className={`brand-logo brand-logo--${size} brand-logo--${tone}`}>
      <span className="brand-mark-wrap" aria-hidden="true">
        <svg
          className="brand-whisk-icon"
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Delicate tilted whisk */}
          <g transform="rotate(38 20 20)">
            <path
              d="M20 24.5V35.5"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
            <ellipse
              cx="20"
              cy="14.5"
              rx="6.2"
              ry="10"
              stroke="currentColor"
              strokeWidth="1.4"
            />
            <ellipse
              cx="20"
              cy="14.5"
              rx="3"
              ry="10"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <path
              d="M17.8 24.5H22.2"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </g>
          {/* Little warm heart beside the whisk */}
          <path
            d="M30.5 22.8c-1.5-1.5-3.8-.5-3.8 1.5 0 1.8 2.4 3.1 3.8 4.2 1.4-1.1 3.8-2.4 3.8-4.2 0-2-2.3-3-3.8-1.5z"
            fill="var(--heart-color, currentColor)"
          />
        </svg>
      </span>
      <span className="brand-wordmark">
        <span className="brand-script">Caroline’s</span>
        <span className="brand-sub">BAKEHOUSE</span>
      </span>
    </span>
  );
}

export function ArrowUpRight({ className = "" }) {
  return (
    <svg
      className={`icon icon-arrow ${className}`.trim()}
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M5 13L13 5M13 5H6.5M13 5V11.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function InstagramIcon({ className = "" }) {
  return (
    <svg
      className={`icon ${className}`.trim()}
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="2.5"
        y="2.5"
        width="15"
        height="15"
        rx="4.5"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle cx="10" cy="10" r="3.4" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="14.4" cy="5.6" r="1" fill="currentColor" />
    </svg>
  );
}

export function CopyIcon({ className = "" }) {
  return (
    <svg
      className={`icon ${className}`.trim()}
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="7"
        y="7"
        width="10"
        height="10"
        rx="2.4"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M13 7V5.4A2.4 2.4 0 0010.6 3H5.4A2.4 2.4 0 003 5.4v5.2A2.4 2.4 0 005.4 13H7"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CheckIcon({ className = "" }) {
  return (
    <svg
      className={`icon ${className}`.trim()}
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4.5 10.5l3.5 3.5 7.5-8"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function MenuIcon() {
  return (
    <svg className="icon" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <path
        d="M3.5 7h15M3.5 11.5h15M3.5 16h10"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CloseIcon() {
  return (
    <svg className="icon" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <path
        d="M5.5 5.5l11 11M16.5 5.5l-11 11"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ChevronDown({ className = "" }) {
  return (
    <svg
      className={`icon ${className}`.trim()}
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4.5 6.75L9 11.25l4.5-4.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SparkleIcon({ className = "" }) {
  return (
    <svg
      className={`icon icon-sparkle ${className}`.trim()}
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M8 1c.7 3.6 3.4 6.3 7 7-3.6.7-6.3 3.4-7 7-.7-3.6-3.4-6.3-7-7 3.6-.7 6.3-3.4 7-7z" />
    </svg>
  );
}
