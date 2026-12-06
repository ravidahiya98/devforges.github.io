import React from 'react';

/** A hand-drawn underline; draws itself in when `drawn` flips to true. */
export const BrushUnderline: React.FC<{
  className?: string;
  drawn?: boolean;
  /** Adds data-reveal="draw" so the stage scrubs it in on scroll. */
  reveal?: boolean;
  color?: string;
}> = ({ className = '', drawn = true, reveal = false, color = 'currentColor' }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 200 14"
    preserveAspectRatio="none"
    className={className}
    style={{ overflow: 'visible' }}
  >
    <path
      d="M3 9 C 40 3, 85 12, 130 6 S 185 5, 197 8"
      fill="none"
      stroke={color}
      strokeWidth="4"
      strokeLinecap="round"
      pathLength={1}
      filter="url(#ink-rough)"
      data-reveal={reveal ? 'draw' : undefined}
      style={
        reveal
          ? { strokeDasharray: '1 2' }
          : {
              strokeDasharray: '1 2',
              strokeDashoffset: drawn ? 0 : 1.5,
              transition: 'stroke-dashoffset 0.5s cubic-bezier(.6,.05,.3,1)',
            }
      }
    />
  </svg>
);

/** Ragged brush-stroke shape used behind buttons and labels. */
export const BrushShape: React.FC<{ className?: string; color?: string }> = ({
  className = '',
  color = 'currentColor',
}) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 220 56"
    preserveAspectRatio="none"
    className={className}
  >
    <path
      fill={color}
      filter="url(#ink-rough)"
      d="M6 12 C 50 4, 150 3, 208 9 L 214 14 L 209 19 C 215 27, 217 36, 210 45 C 160 52, 70 54, 10 47 L 4 40 L 9 34 L 2 27 L 8 20 Z"
    />
    <path
      fill={color}
      opacity="0.55"
      d="M196 46 l14 -1 l4 3 l-12 2 z M12 8 l-8 1 l3 -3 z"
    />
  </svg>
);

interface BrushButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

/** Primary call to action: light text on a vermilion brush stroke. */
export const BrushButton: React.FC<BrushButtonProps> = ({ children, className = '', ...rest }) => (
  <button
    {...rest}
    className={`group relative inline-flex items-center gap-2 px-8 py-3.5 font-display text-lg tracking-[0.14em] text-washi-light transition-transform duration-300 hover:-rotate-1 hover:scale-[1.04] active:scale-95 disabled:opacity-60 ${className}`}
  >
    <BrushShape className="absolute inset-0 h-full w-full text-vermilion transition-colors duration-300 group-hover:text-vermilion-dark" />
    <span className="relative flex items-center gap-2">{children}</span>
  </button>
);

/** Square hanko-style seal. */
export const Seal: React.FC<{
  children: React.ReactNode;
  className?: string;
  size?: number;
}> = ({ children, className = '', size = 44 }) => (
  <span
    className={`relative inline-flex items-center justify-center text-washi-light ${className}`}
    style={{ width: size, height: size }}
  >
    <svg aria-hidden="true" viewBox="0 0 40 40" className="absolute inset-0 h-full w-full">
      <rect
        x="2"
        y="2"
        width="36"
        height="36"
        rx="5"
        fill="#A8322D"
        filter="url(#ink-rough)"
      />
      <rect
        x="5.5"
        y="5.5"
        width="29"
        height="29"
        rx="3"
        fill="none"
        stroke="#F6F0DF"
        strokeWidth="1.2"
        opacity="0.8"
      />
    </svg>
    <span className="relative font-deva font-bold leading-none" style={{ fontSize: size * 0.34 }}>
      {children}
    </span>
  </span>
);

/** Section heading: small Devanagari kicker, brush-lettered title, drawn underline. */
export const InkHeading: React.FC<{
  kicker: string;
  title: string;
  className?: string;
}> = ({ kicker, title, className = '' }) => (
  <header className={`mb-8 scroll:mb-6 ${className}`}>
    <p className="kicker mb-2" data-reveal="up">
      {kicker}
    </p>
    <h2 className="panel-title" data-reveal="wipe">
      {title}
    </h2>
    <BrushUnderline reveal className="mt-1 h-3 w-40 text-vermilion" />
  </header>
);
