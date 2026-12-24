/* eslint-disable react-refresh/only-export-components -- entry file, never hot-reloaded */
import { StrictMode, useLayoutEffect, type ReactNode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// index.html hides the prerendered page until the intro animation has set its first frame.
const RevealWhenReady = ({ children }: { children: ReactNode }) => {
  useLayoutEffect(() => document.documentElement.classList.remove('booting'), []);
  return children;
};

const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <RevealWhenReady>
      <App />
    </RevealWhenReady>
  </StrictMode>
);

// The published page already contains the HTML (scripts/prerender.mjs); the dev server's doesn't.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
