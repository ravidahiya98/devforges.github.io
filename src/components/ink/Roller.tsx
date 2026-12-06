import React from 'react';

/** One lacquered scroll rod with turned wooden end caps. */
export const Roller = React.forwardRef<HTMLDivElement, { className?: string; children?: React.ReactNode }>(
  ({ className = '', children }, ref) => (
    <div ref={ref} aria-hidden="true" className={`pointer-events-none flex flex-col items-center ${className}`}>
      <div className="roller-cap h-6 w-[54px] shrink-0" />
      <div className="roller-body w-10 flex-1" />
      <div className="roller-cap h-6 w-[54px] shrink-0" />
      {children}
    </div>
  ),
);
Roller.displayName = 'Roller';

/** Silk cord and tassel hanging from the right roller. */
export const Tassel: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 120 190"
    className={`tassel pointer-events-none ${className}`}
    fill="none"
  >
    <path
      d="M60 0 C 58 40, 20 50, 26 92 C 30 118, 64 112, 70 132"
      stroke="#8E2A20"
      strokeWidth="4"
      strokeLinecap="round"
    />
    <path
      d="M60 0 C 62 36, 96 58, 88 96 C 84 116, 76 118, 74 132"
      stroke="#A3392B"
      strokeWidth="3"
      strokeLinecap="round"
    />
    <circle cx="72" cy="134" r="7" fill="#7A2219" />
    <path d="M64 138 L 58 186 M68 139 L 66 188 M72 140 L 72 189 M76 139 L 79 188 M80 138 L 86 185" stroke="#9B3326" strokeWidth="2.4" strokeLinecap="round" />
    <path d="M62 150 H 82" stroke="#D9B46A" strokeWidth="2" />
  </svg>
);
