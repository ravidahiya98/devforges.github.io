import React from 'react';
import { skillGroups } from '../data/portfolio';
import { BrushUnderline, InkHeading } from './ink/Brush';

const Skills: React.FC = () => (
  <section id="skills" className="panel flex flex-col scroll:justify-center">
    <div className="flex flex-wrap items-end justify-between gap-4">
      <InkHeading kicker="कौशल" title="Skills" />
      <p className="mb-8 max-w-sm text-sm text-ink-soft" data-reveal="up">
        The tools I reach for to build, test and run secure, scalable services.
      </p>
    </div>

    <div className="grid gap-x-12 gap-y-7 sm:grid-cols-2 scroll:grid-cols-3">
      {skillGroups.map((group, g) => (
        <section
          key={group.category}
          aria-labelledby={`skills-${g}`}
          className={group.wide ? 'scroll:col-span-2' : undefined}
        >
          <h3 id={`skills-${g}`} className="font-display text-xl text-vermilion" data-reveal="up" data-delay={0.06 * g}>
            {group.category}
          </h3>
          <BrushUnderline reveal className="mb-3 h-2 w-24 text-ink/70" />
          <ul className="flex flex-wrap gap-x-2 gap-y-2">
            {group.items.map((item, i) => (
              <li
                key={item}
                className="border border-ink/25 bg-washi-light/70 px-2.5 py-0.5 text-[0.8125rem] text-ink transition-colors hover:border-vermilion hover:text-vermilion"
                data-reveal="up"
                data-delay={0.06 * g + 0.025 * i}
              >
                {item}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  </section>
);

export default Skills;
