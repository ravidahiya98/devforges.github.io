import React, { useEffect, useState } from 'react';
import { ScrollText, X } from 'lucide-react';
import { trackClick } from '../analytics';
import { useStage } from './stage/StageContext';
import { RESUME_URL, type SectionId } from './stage/scrollMode';
import { BrushUnderline, Seal } from './ink/Brush';

type NavItem = { label: string; section?: SectionId; href?: string };

const navItems: NavItem[] = [
  { label: 'About', section: 'about' },
  { label: 'Resume', href: RESUME_URL },
  { label: 'Experience', section: 'experience' },
  { label: 'Skills', section: 'skills' },
  { label: 'Projects', section: 'projects' },
  { label: 'Contact', section: 'contact' },
];

const linkClass =
  'group relative px-1 py-1 font-display text-[0.9375rem] tracking-[0.16em] uppercase transition-colors duration-300';

const NavLink: React.FC<{ item: NavItem; active: boolean; onNavigate: (id: SectionId) => void; className?: string }> = ({
  item,
  active,
  onNavigate,
  className = '',
}) => {
  const tone = active ? 'text-vermilion' : 'text-ink-soft hover:text-vermilion';
  const underline = (
    <BrushUnderline
      drawn={active}
      className="pointer-events-none absolute -bottom-1 left-0 h-2 w-full text-vermilion opacity-90 group-hover:[&_path]:![stroke-dashoffset:0]"
    />
  );

  if (item.href) {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackClick('resume-open', 'Resume opened from menu')}
        className={`${linkClass} ${tone} ${className}`}
      >
        {item.label}
        {underline}
      </a>
    );
  }
  return (
    <button
      type="button"
      onClick={() => onNavigate(item.section!)}
      aria-current={active ? 'true' : undefined}
      className={`${linkClass} ${tone} ${className}`}
    >
      {item.label}
      {underline}
    </button>
  );
};

const Header: React.FC = () => {
  const { active, scrollToSection } = useStage();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const go = (id: SectionId) => {
    setOpen(false);
    scrollToSection(id);
  };

  return (
    <header
      className="fixed inset-x-0 top-0 z-40 border-b border-gold/30 bg-washi/90 backdrop-blur-sm
        scroll:absolute scroll:inset-x-[48px] scroll:top-[calc(14px_+_var(--band-h))] scroll:border-0 scroll:bg-transparent scroll:backdrop-blur-none"
    >
      <nav className="flex h-16 items-center justify-between px-5 scroll:px-0" aria-label="Main">
        <button
          type="button"
          onClick={() => go('hero')}
          className="flex items-center gap-3 transition-transform duration-300 hover:-rotate-3"
          aria-label="Back to start"
        >
          <Seal size={40}>रवि</Seal>
          <span className="font-display text-lg tracking-[0.2em] text-ink">DEVFORGES</span>
        </button>

        <div className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <NavLink key={item.label} item={item} active={item.section === active} onNavigate={go} />
          ))}
        </div>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="rounded-md p-2 text-ink-soft transition-colors hover:text-vermilion lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X className="h-6 w-6" /> : <ScrollText className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile drawer: a strip of paper that unrolls downward */}
      <div
        id="mobile-nav"
        className={`overflow-hidden border-t border-gold/30 bg-washi-light transition-[max-height,opacity] duration-500 ease-out lg:hidden ${
          open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="flex flex-col gap-1 px-5 py-4">
          {navItems.map((item) => (
            <NavLink
              key={item.label}
              item={item}
              active={item.section === active}
              onNavigate={go}
              className="self-start py-2 text-base"
            />
          ))}
        </div>
      </div>
    </header>
  );
};

export default Header;
