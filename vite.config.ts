import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/',
  // Bundle these for the prerender step; Node can't load their module files directly.
  ssr: { noExternal: ['gsap', '@gsap/react'] },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
