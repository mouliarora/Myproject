import React from 'react';

/**
 * Editorial pastel spot illustration for the Dashboard Greeting Hero.
 * Depicts a calm student desk scene: stacked books, warm mug, planner & botanical sprig.
 */
export function DeskSceneIllustration({ className = '' }) {
  return (
    <svg
      viewBox="0 0 280 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Soft organic backdrop shapes */}
      <ellipse cx="152" cy="96" rx="108" ry="66" fill="#EDE4FC" opacity="0.85" />
      <circle cx="222" cy="52" r="24" fill="#F2D58A" opacity="0.72" />
      <circle cx="64" cy="126" r="18" fill="#F5B6A6" opacity="0.55" />

      {/* Sparkles */}
      <path d="M95 36L97 42L103 44L97 46L95 52L93 46L87 44L93 42L95 36Z" fill="#E9A9C0" />
      <circle cx="204" cy="30" r="3" fill="#B9D7C0" />
      <circle cx="68" cy="64" r="2.5" fill="#F2D58A" />

      {/* Desk surface */}
      <rect x="28" y="142" width="226" height="8" rx="4" fill="#E5D8C2" />
      <path d="M40 142H242" stroke="#5A4D46" strokeWidth="1.5" strokeLinecap="round" opacity="0.45" />

      {/* Stacked books on left */}
      <rect x="44" y="118" width="76" height="24" rx="6" fill="#B9D7C0" stroke="#342A26" strokeWidth="1.6" />
      <rect x="52" y="125" width="44" height="3" rx="1.5" fill="#FFFDF9" opacity="0.75" />
      <path d="M114 118V142" stroke="#342A26" strokeWidth="1.4" opacity="0.3" />

      <rect x="52" y="96" width="66" height="22" rx="6" fill="#F5B6A6" stroke="#342A26" strokeWidth="1.6" />
      <rect x="60" y="103" width="38" height="3" rx="1.5" fill="#FFFDF9" opacity="0.75" />

      <rect x="60" y="76" width="54" height="20" rx="5" fill="#D9C7F5" stroke="#342A26" strokeWidth="1.6" />
      {/* Ribbon bookmark */}
      <path d="M98 76V98L102 94L106 98V76" fill="#F2D58A" stroke="#342A26" strokeWidth="1.2" strokeLinejoin="round" />

      {/* Open planner notebook in center */}
      <g transform="rotate(-3 158 118)">
        <rect x="116" y="88" width="84" height="54" rx="8" fill="#FFFDF9" stroke="#342A26" strokeWidth="1.6" />
        <line x1="158" y1="88" x2="158" y2="142" stroke="#342A26" strokeWidth="1.3" opacity="0.45" />
        {/* Left page lines */}
        <rect x="124" y="98" width="24" height="5" rx="2.5" fill="#E9A9C0" />
        <line x1="124" y1="110" x2="149" y2="110" stroke="#82736B" strokeWidth="1.4" strokeLinecap="round" />
        <line x1="124" y1="118" x2="146" y2="118" stroke="#82736B" strokeWidth="1.4" strokeLinecap="round" opacity="0.7" />
        <line x1="124" y1="126" x2="142" y2="126" stroke="#82736B" strokeWidth="1.4" strokeLinecap="round" opacity="0.5" />
        {/* Right page checkboxes */}
        <circle cx="168" cy="101" r="3" fill="#B9D7C0" stroke="#342A26" strokeWidth="1" />
        <line x1="175" y1="101" x2="192" y2="101" stroke="#82736B" strokeWidth="1.4" strokeLinecap="round" />
        <circle cx="168" cy="113" r="3" fill="#F2D58A" stroke="#342A26" strokeWidth="1" />
        <line x1="175" y1="113" x2="190" y2="113" stroke="#82736B" strokeWidth="1.4" strokeLinecap="round" />
        <circle cx="168" cy="125" r="3" fill="#F5B6A6" stroke="#342A26" strokeWidth="1" />
        <line x1="175" y1="125" x2="188" y2="125" stroke="#82736B" strokeWidth="1.4" strokeLinecap="round" />
      </g>

      {/* Warm ceramic mug on right */}
      <path d="M234 114H241C245 114 247 117 247 121C247 125 245 128 241 128H234" stroke="#342A26" strokeWidth="1.6" strokeLinecap="round" />
      <rect x="206" y="108" width="29" height="34" rx="8" fill="#F2D58A" stroke="#342A26" strokeWidth="1.6" />
      <ellipse cx="220.5" cy="111" rx="11" ry="3" fill="#FFFDF9" opacity="0.6" />
      {/* Gentle steam curls */}
      <path d="M214 98C214 93 218 93 218 88" stroke="#82736B" strokeWidth="1.4" strokeLinecap="round" opacity="0.55" />
      <path d="M225 100C225 94 229 94 229 88" stroke="#82736B" strokeWidth="1.4" strokeLinecap="round" opacity="0.55" />

      {/* Botanical sprig floating behind */}
      <path d="M180 86C184 68 190 56 196 46" stroke="#3E6E4B" strokeWidth="1.6" strokeLinecap="round" />
      <ellipse cx="182" cy="64" rx="8" ry="4" transform="rotate(-32 182 64)" fill="#B9D7C0" stroke="#3E6E4B" strokeWidth="1.1" />
      <ellipse cx="194" cy="58" rx="8" ry="4" transform="rotate(28 194 58)" fill="#B9D7C0" stroke="#3E6E4B" strokeWidth="1.1" />
      <ellipse cx="197" cy="44" rx="6.5" ry="3.5" transform="rotate(-55 197 44)" fill="#DFEFE3" stroke="#3E6E4B" strokeWidth="1.1" />
    </svg>
  );
}

/**
 * Compact editorial illustration for module preview pages & empty states.
 */
export function NotebookCardIllustration({ className = '' }) {
  return (
    <svg
      viewBox="0 0 180 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <ellipse cx="90" cy="66" rx="70" ry="44" fill="#FAF0CF" opacity="0.9" />
      <rect x="44" y="28" width="92" height="68" rx="12" fill="#FFFDF9" stroke="#342A26" strokeWidth="1.6" />
      <rect x="44" y="28" width="18" height="68" rx="6" fill="#D9C7F5" stroke="#342A26" strokeWidth="1.6" />
      <circle cx="53" cy="44" r="2.2" fill="#FFFDF9" />
      <circle cx="53" cy="62" r="2.2" fill="#FFFDF9" />
      <circle cx="53" cy="80" r="2.2" fill="#FFFDF9" />
      <rect x="74" y="42" width="46" height="8" rx="4" fill="#B9D7C0" />
      <line x1="74" y1="60" x2="120" y2="60" stroke="#82736B" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="74" y1="71" x2="112" y2="71" stroke="#82736B" strokeWidth="1.6" strokeLinecap="round" opacity="0.7" />
      <line x1="74" y1="82" x2="102" y2="82" stroke="#82736B" strokeWidth="1.6" strokeLinecap="round" opacity="0.5" />
      {/* Floating pastel sticky note */}
      <g transform="rotate(9 144 38)">
        <rect x="122" y="18" width="38" height="36" rx="6" fill="#F5B6A6" stroke="#342A26" strokeWidth="1.5" />
        <path d="M132 34L138 40L150 28" stroke="#342A26" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}
