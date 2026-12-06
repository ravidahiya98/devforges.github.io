// Keep in sync with the `scroll` screen in tailwind.config.js and the media
// queries in src/index.css.
export const SCROLL_MQ =
  '(min-width: 1024px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)';
export const MOTION_MQ = '(prefers-reduced-motion: no-preference)';

export const SECTIONS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
] as const;

export type SectionId = (typeof SECTIONS)[number]['id'];

export const RESUME_URL = `${import.meta.env.BASE_URL}Ravi_Kumar_CV.pdf`;

export const isScrollMode = () =>
  typeof window !== 'undefined' && window.matchMedia(SCROLL_MQ).matches;
