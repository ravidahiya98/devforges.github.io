import React from 'react';
import { ArrowDown, ArrowRight, Download } from 'lucide-react';
import { trackClick } from '../analytics';
import { highlights, personalInfo } from '../data/portfolio';
import { useStage } from './stage/StageContext';
import { RESUME_URL } from './stage/scrollMode';
import { BrushButton, BrushUnderline } from './ink/Brush';

// "Excellence in action" (Bhagavad Gita 2.50). Swap freely.
const MOTTO = 'योगः कर्मसु कौशलम्';
const MOTTO_SOURCE = 'Bhagavad Gita · 2.50';


const InkSun: React.FC = () => (
  <svg viewBox="0 0 200 200" aria-hidden="true" className="h-full w-full">
    <circle cx="100" cy="100" r="88" fill="#A8322D" filter="url(#ink-bleed)" />
    <circle cx="100" cy="100" r="88" fill="#7E2420" opacity="0.22" filter="url(#ink-bleed)" transform="translate(6 4) scale(0.94)" />
  </svg>
);

const InkWash: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 400 120" aria-hidden="true" className={className} preserveAspectRatio="none">
    <ellipse cx="200" cy="70" rx="190" ry="36" fill="#1E1B18" opacity="0.12" filter="url(#ink-bleed)" />
    <ellipse cx="170" cy="78" rx="120" ry="18" fill="#1E1B18" opacity="0.14" filter="url(#ink-bleed)" />
  </svg>
);

const splatters = [
  { top: '14%', left: '8%', size: 10 },
  { top: '22%', left: '3%', size: 5 },
  { top: '9%', left: '70%', size: 7 },
  { top: '58%', left: '84%', size: 12 },
  { top: '64%', left: '91%', size: 5 },
];

const Hero: React.FC = () => {
  const { scrollToSection } = useStage();

  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = RESUME_URL;
    link.download = 'Ravi_Kumar_CV.pdf';
    link.click();
    trackClick('resume-download', 'Resume downloaded');
  };

  const [first, ...rest] = personalInfo.name.split(' ');

  return (
    <section id="hero" className="panel flex flex-col items-center gap-10 scroll:flex-row scroll:gap-0">
      {/* Motto, written vertically on desktop */}
      <div
        className="flex flex-col items-start gap-1 self-start scroll:h-full scroll:gap-3 scroll:flex-row-reverse scroll:items-start scroll:self-auto scroll:pr-6 scroll:pt-6"
        data-intro
      >
        <p lang="sa" className="font-deva text-2xl leading-none text-gold-dark scroll:vertical-text scroll:text-[1.875rem] scroll:tracking-[0.12em]">
          {MOTTO}
        </p>
        <p className="font-sans text-[0.6875rem] uppercase tracking-[0.25em] text-ink-faint scroll:vertical-text">
          {MOTTO_SOURCE}
        </p>
      </div>

      {/* Figure: sun, ink wash and the illustrated portrait */}
      <div className="relative flex h-[56vh] max-h-[520px] w-full max-w-[420px] shrink-0 items-end justify-center scroll:h-full scroll:max-h-none scroll:w-[36%] scroll:max-w-[520px]">
        <div className="absolute left-[6%] top-[4%] z-0 aspect-square w-[72%]" data-intro-sun>
          <InkSun />
        </div>
        {splatters.map((s, i) => (
          <span
            key={i}
            data-intro-pop
            className="absolute rounded-full bg-ink"
            style={{ top: s.top, left: s.left, width: s.size, height: s.size, opacity: 0.75 }}
          />
        ))}
        <InkWash className="absolute -bottom-2 left-1/2 h-24 w-[110%] -translate-x-1/2" />
        <div data-sway className="relative z-10 h-full origin-bottom">
          <img
            src="/Subject.webp"
            alt={`Illustrated portrait of ${personalInfo.name}`}
            data-intro-ink
            className="relative h-full w-auto object-contain object-bottom mix-blend-multiply"
            style={{ filter: 'saturate(0.72) sepia(0.22) contrast(1.06)' }}
            width={656}
            height={1146}
          />
        </div>
      </div>

      {/* Introduction */}
      <div className="flex w-full max-w-xl flex-1 flex-col scroll:max-w-none scroll:pl-[4%]">
        <p className="mb-2 font-sans text-lg font-light text-ink-soft" data-intro>
          Namaste! I am
        </p>
        <h1 className="font-display leading-[1.05] text-ink">
          <span className="block text-5xl uppercase sm:text-6xl scroll:text-[clamp(3rem,5vw,5rem)]" data-intro-wipe>
            {first} <span className="text-ink">{rest.join(' ')}</span>
          </span>
          <span
            className="mt-2 block text-2xl uppercase text-vermilion sm:text-3xl scroll:text-[clamp(1.5rem,2.4vw,2.4rem)]"
            data-intro-wipe
          >
            {personalInfo.title}
          </span>
        </h1>
        <BrushUnderline className="mt-3 h-3 w-48 text-ink" />
        <p className="mt-5 max-w-md font-sans text-base text-ink-soft" data-intro>
          {personalInfo.experience} {personalInfo.tagline} · {personalInfo.location}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-6" data-intro>
          <BrushButton onClick={() => scrollToSection('projects')}>
            View projects
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </BrushButton>
          <button
            type="button"
            onClick={handleDownloadResume}
            className="group inline-flex items-center gap-2 font-display text-lg tracking-[0.14em] text-vermilion transition-colors hover:text-vermilion-dark"
          >
            <Download className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            Resume
          </button>
        </div>
      </div>

      {/* Specialities, written vertically on the right edge */}
      <ul
        className="flex flex-wrap gap-x-4 gap-y-1 self-start font-display text-sm tracking-[0.2em] text-ink-faint scroll:h-full scroll:flex-col scroll:flex-nowrap scroll:items-center scroll:justify-center scroll:gap-6 scroll:self-auto scroll:pb-10 scroll:pl-6"
        data-intro
      >
        {highlights.map((h) => (
          <li key={h} className="uppercase scroll:vertical-text">
            {h}
          </li>
        ))}
      </ul>

      <div
        className="absolute bottom-6 right-8 hidden items-center gap-2 font-sans text-xs uppercase tracking-[0.3em] text-vermilion scroll:flex"
        data-intro
      >
        Scroll <ArrowRight className="h-4 w-4 animate-pulse" />
      </div>
      <div className="flex items-center gap-2 font-sans text-xs uppercase tracking-[0.3em] text-vermilion scroll:hidden">
        Scroll <ArrowDown className="h-4 w-4 animate-bounce" />
      </div>
    </section>
  );
};

export default Hero;
