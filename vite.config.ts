import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// Use VITE_BASE_PATH for GitHub Pages subpath deploys (e.g. '/repo-name/').
// Defaults to './' so the static build works cleanly on Vercel and subpaths.
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', 'VITE_');
  return {
    base: env.VITE_BASE_PATH || './',
    plugins: [react()],
    build: {
      target: 'es2020',
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules/three') || id.includes('@react-three')) {
              return 'three-vendor';
            }
            if (id.includes('node_modules/framer-motion') || id.includes('node_modules/gsap')) {
              return 'motion-vendor';
            }
          },
        },
      },
      chunkSizeWarningLimit: 1200,
    },
  };
});
