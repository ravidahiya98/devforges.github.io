import React from 'react';
import { personalInfo } from '../data/portfolio';
import { Seal } from './ink/Brush';

/** The end of the scroll: "इति" is how Sanskrit texts close. */
const Footer: React.FC = () => (
  <footer className="panel flex flex-col items-center justify-center gap-4 !pb-10 !pt-10 text-center scroll:!w-[30vw] scroll:min-w-[320px] scroll:border-l scroll:border-dashed scroll:border-gold/50">
    <p lang="sa" className="font-deva text-6xl text-ink" data-reveal="ink">
      इति
    </p>
    <Seal size={56} className="-rotate-6">
      रवि
    </Seal>
    <p className="font-display text-lg text-ink">{personalInfo.name}</p>
    <p className="text-xs uppercase tracking-[0.25em] text-ink-faint">
      © {new Date().getFullYear()} · ink, washi &amp; Java
    </p>
  </footer>
);

export default Footer;
