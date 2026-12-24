import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUpRight, X } from 'lucide-react';
import { trackClick } from '../analytics';
import { projects } from '../data/portfolio';
import type { Project } from '../types';
import { InkHeading, Seal } from './ink/Brush';

const tilts = [-1.6, 1.1, -0.6, 1.5, -1.1];

const ProjectModal: React.FC<{ project: Project | null; onClose: () => void }> = ({ project, onClose }) => {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  if (!project) return null;

  // Portal: the scroll track is transformed, which would trap position:fixed.
  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/50 p-4 backdrop-blur-[2px]"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-title"
        onClick={(e) => e.stopPropagation()}
        className="slip relative max-h-[88vh] w-full max-w-2xl overflow-y-auto px-8 py-7"
        style={{ backgroundImage: 'var(--tex-grain)' }}
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full p-2 text-ink-soft transition-colors hover:text-vermilion"
          aria-label="Close"
        >
          <X className="h-5 w-5" />
        </button>

        <p className="text-xs uppercase tracking-[0.2em] text-gold-dark">{project.client}</p>
        <h3 id="project-title" className="mb-4 mt-1 pr-10 font-display text-3xl text-ink">
          {project.title}
        </h3>
        <p className="leading-relaxed text-ink-soft">{project.description}</p>

        {project.impact && (
          <>
            <h4 className="mb-1 mt-6 font-display text-lg text-vermilion">Impact</h4>
            <p className="leading-relaxed text-ink-soft">{project.impact}</p>
          </>
        )}

        {project.features && (
          <>
            <h4 className="mb-2 mt-6 font-display text-lg text-vermilion">Key features</h4>
            <ul className="space-y-1.5">
              {project.features.map((f) => (
                <li key={f} className="flex gap-3 text-ink-soft">
                  <span className="mt-[10px] h-1.5 w-3 shrink-0 rounded-full bg-ink/70" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
          </>
        )}

        <h4 className="mb-2 mt-6 font-display text-lg text-vermilion">Built with</h4>
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((t) => (
            <span key={t} className="border border-ink/30 px-3 py-1 text-sm text-ink">
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>,
    document.body,
  );
};

const Projects: React.FC = () => {
  const [selected, setSelected] = useState<Project | null>(null);
  const close = React.useCallback(() => setSelected(null), []);

  return (
    <section id="projects" className="panel flex flex-col gap-8 scroll:!w-max scroll:min-w-[var(--panel-w)] scroll:flex-row scroll:items-center scroll:gap-12">
      <div className="scroll:w-[300px] scroll:shrink-0">
        <InkHeading kicker="परियोजनाएँ" title="Projects" />
        <p className="max-w-sm text-sm text-ink-soft" data-reveal="up">
          A few systems I have designed and shipped. Pick up a slip to read more.
        </p>
      </div>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 scroll:flex scroll:items-center scroll:gap-10">
        {projects.map((p, i) => (
          <div key={p.id} data-reveal="up" data-delay={0.06 * i}>
            <button
              type="button"
              onClick={() => {
                setSelected(p);
                trackClick(`project/${p.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '')}`, p.title);
              }}
              className="slip group relative flex h-full w-full flex-col px-6 pb-6 pt-8 text-left transition-[transform,rotate,box-shadow] duration-300 [rotate:var(--tilt)] hover:-translate-y-2 hover:[rotate:0deg] hover:shadow-[0_24px_40px_-18px_rgba(30,27,24,0.55)] scroll:h-[20.625rem] scroll:w-[280px]"
              style={{ '--tilt': `${tilts[i % tilts.length]}deg` } as React.CSSProperties}
            >
              <Seal size={30} className="absolute -top-3 right-5">
                {i + 1}
              </Seal>
              <p className="text-[0.6875rem] uppercase tracking-[0.2em] text-gold-dark">{p.client}</p>
              <h3 className="mb-3 mt-1 font-display text-2xl leading-tight text-ink transition-colors group-hover:text-vermilion">
                {p.title}
              </h3>
              <p className="mb-4 text-sm leading-relaxed text-ink-soft">{p.description}</p>
              <div className="mt-auto flex flex-wrap gap-x-3 gap-y-1 text-xs text-ink-faint">
                {p.technologies.slice(0, 3).map((t) => (
                  <span key={t}>#{t.replace(/\s+/g, '')}</span>
                ))}
              </div>
              <span className="mt-4 inline-flex items-center gap-1 font-display text-sm tracking-[0.14em] text-vermilion">
                Read more
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </button>
          </div>
        ))}
      </div>

      <ProjectModal project={selected} onClose={close} />
    </section>
  );
};

export default Projects;
