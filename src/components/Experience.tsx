import React from 'react';
import { experience } from '../data/portfolio';
import { InkHeading } from './ink/Brush';

// Newest first in the data; on the scroll it reads left (earliest) to right (now).
const jobs = [...experience].reverse();

const Experience: React.FC = () => (
  <section
    id="experience"
    className="panel flex flex-col gap-6 scroll:!w-max scroll:min-w-[var(--panel-w)] scroll:flex-row scroll:items-center scroll:gap-12"
  >
    <div className="scroll:w-[280px] scroll:shrink-0">
      <InkHeading kicker="अनुभव" title="Experience" />
      <p className="max-w-sm text-sm text-ink-soft" data-reveal="up">
        Building scalable, secure systems across fraud prevention, payments and digital identity.
      </p>
    </div>

    <div className="flex flex-col">
      {/* One brush stroke runs under the whole journey and paints in with the scroll */}
      <div className="relative mb-4 hidden h-10 md:block" aria-hidden="true">
        <svg viewBox="0 0 1000 40" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
          <path
            d="M4 24 C 120 14, 240 30, 380 20 S 640 12, 780 22 S 940 26, 996 18"
            fill="none"
            stroke="#1E1B18"
            strokeWidth="5"
            strokeLinecap="round"
            pathLength={1}
            style={{ strokeDasharray: '1 2' }}
            filter="url(#ink-rough)"
            data-reveal="draw"
            data-scrub="true"
          />
        </svg>
        <div className="absolute inset-0 grid grid-cols-3 gap-8">
          {jobs.map((job, i) => (
            <div key={job.company} className="relative">
              <span
                className="absolute left-[14%] top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-vermilion ring-4 ring-washi"
                data-reveal="stamp"
                data-rotate="0"
                data-delay={0.2 + i * 0.3}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 md:gap-8 exp-grid scroll:items-start">
        {jobs.map((job, i) => (
          <article
            key={job.company}
            className="slip relative px-6 py-5 transition-transform duration-300 hover:-translate-y-1"
            style={{ rotate: i % 2 ? '0.6deg' : '-0.6deg' }}
            data-reveal="up"
            data-delay={0.15 * i}
          >
            <span className="absolute -top-2 left-8 h-4 w-16 rotate-[-4deg] bg-gold/40" aria-hidden="true" />
            <h3 className="font-display text-3xl text-ink">{job.company}</h3>
            <p className="text-[0.6875rem] uppercase tracking-[0.2em] text-ink-faint">
              {job.period} · {job.location}
            </p>
            <p className="mb-3 mt-1 font-display text-lg text-vermilion">{job.position}</p>
            <ul className="space-y-1">
              {job.achievements.map((a) => (
                <li key={a} className="flex gap-3 text-[0.8125rem] leading-snug text-ink-soft">
                  <span className="mt-[6px] h-1.5 w-3 shrink-0 rounded-full bg-ink/70" aria-hidden="true" />
                  {a}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Experience;
