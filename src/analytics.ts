declare global {
  interface Window {
    goatcounter?: { count?: (vars: { path: string; title: string; event: true }) => void };
  }
}

/** Count a click in GoatCounter. Does nothing if the script is blocked or still loading. */
export const trackClick = (path: string, title: string) => {
  try {
    window.goatcounter?.count?.({ path, title, event: true });
  } catch {
    // Analytics must never break the page.
  }
};
