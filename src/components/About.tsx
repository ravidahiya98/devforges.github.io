import React from 'react';
import { personalInfo, achievements, experience, education, certifications } from '../data/portfolio';
import { InkHeading } from './ink/Brush';

const stampTilt = [-5, 3, -2, 4];

const About: React.FC = () => (
  <section id="about" className="panel">
    <div className="grid h-full gap-10 scroll:grid-cols-[1.25fr_0.8fr_1fr] scroll:items-center scroll:gap-12 md:grid-cols-2">
      {/* Story */}
      <div className="flex flex-col justify-center">
        <InkHeading kicker="परिचय" title="About me" />
        <p className="max-w-prose text-[0.9375rem] leading-relaxed text-ink-soft" data-reveal="up">
          {personalInfo.summary}
        </p>

        <ol className="mt-7 space-y-3 border-l-2 border-dashed border-gold/60 pl-5">
          {experience.map((job, i) => (
            <li key={job.company} className="relative" data-reveal="up" data-delay={0.1 * i}>
              <span className="absolute -left-[27px] top-1.5 h-3 w-3 rounded-full bg-ink" />
              <p className="font-display text-lg leading-snug text-ink">
                {job.position} · <span className="text-vermilion">{job.company}</span>
              </p>
              <p className="text-xs uppercase tracking-[0.2em] text-ink-faint">{job.period}</p>
            </li>
          ))}
          {education.map((ed) => (
            <li key={ed.degree} className="relative" data-reveal="up" data-delay={0.2}>
              <span className="absolute -left-[27px] top-1.5 h-3 w-3 rounded-full border-2 border-ink bg-washi" />
              <p className="font-display text-lg leading-snug text-ink">{ed.degree}</p>
              <p className="text-xs uppercase tracking-[0.2em] text-ink-faint">
                {ed.institution} · {ed.period}
              </p>
            </li>
          ))}
        </ol>
      </div>

      {/* Portrait in an ink frame */}
      <figure className="relative mx-auto w-full max-w-[280px] self-center" data-reveal="ink">
        <div className="slip relative rotate-[-2deg] p-3 pb-10">
          <img
            src="/Ravi.jpeg"
            alt={personalInfo.name}
            className="aspect-[4/5] w-full object-cover"
            style={{ filter: 'grayscale(0.35) sepia(0.2) contrast(1.05)' }}
            loading="lazy"
          />
          <figcaption className="absolute bottom-2 left-0 right-0 text-center font-deva text-lg text-ink-soft">
            रवि कुमार
          </figcaption>
        </div>
        <svg viewBox="0 0 300 360" aria-hidden="true" className="pointer-events-none absolute -inset-4 h-[calc(100%+2rem)] w-[calc(100%+2rem)]">
          <path
            d="M20 30 C 120 12, 220 18, 284 26 C 290 140, 286 250, 280 340 C 180 350, 90 346, 16 336 C 10 230, 14 120, 20 30"
            fill="none"
            stroke="#1E1B18"
            strokeWidth="3"
            strokeLinecap="round"
            pathLength={1}
            style={{ strokeDasharray: '1 2' }}
            filter="url(#ink-rough)"
            opacity="0.75"
            data-reveal="draw"
            data-delay={0.2}
          />
        </svg>
      </figure>

      {/* Achievements as seal stamps */}
      <div className="md:col-span-2 scroll:col-span-1">
        <p className="kicker mb-5" data-reveal="up">
          उपलब्धियाँ · milestones
        </p>
        <div className="grid grid-cols-2 gap-x-6 gap-y-8">
          {achievements.map((a, i) => (
            <div key={a.label} className="flex flex-col items-start gap-3">
              <div
                className="relative flex h-24 w-24 items-center justify-center"
                data-reveal="stamp"
                data-rotate={stampTilt[i % stampTilt.length]}
                data-delay={0.12 * i}
              >
                <svg viewBox="0 0 100 100" aria-hidden="true" className="absolute inset-0 h-full w-full">
                  <circle cx="50" cy="50" r="44" fill="none" stroke="#A8322D" strokeWidth="5" filter="url(#ink-rough)" />
                  <circle cx="50" cy="50" r="36" fill="none" stroke="#A8322D" strokeWidth="1.5" opacity="0.7" />
                </svg>
                <span
                  className="relative font-display text-2xl text-vermilion"
                  data-reveal="count"
                  data-count={String(a.value)}
                  data-suffix={a.suffix}
                  data-delay={0.12 * i + 0.2}
                >
                  {a.value}
                  {a.suffix}
                </span>
              </div>
              <p className="max-w-[10rem] text-sm leading-snug text-ink-soft">{a.label}</p>
            </div>
          ))}
        </div>
        {certifications.map((c) => (
          <p key={c.name} className="mt-6 text-sm text-ink-soft" data-reveal="up">
            <span className="font-display text-ink">{c.name}</span> · {c.issuer}
            {c.year && `, ${c.year}`}
          </p>
        ))}
      </div>
    </div>
  </section>
);

export default About;
