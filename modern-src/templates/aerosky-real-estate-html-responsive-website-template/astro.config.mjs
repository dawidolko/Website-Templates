/*
 * Build settings of this template. Pages become plain files (about.html), so the result
 * can be copied to any static host. Scripts are written into the page, pictures and fonts are not.
 */
import { defineConfig } from 'astro/config';
import svelte from '@astrojs/svelte';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  integrations: [svelte()],
  build: { format: 'file', assets: 'assets', inlineStylesheets: 'never' },
  compressHTML: true,
  devToolbar: { enabled: false },
  vite: {
    plugins: [tailwindcss()],
    build: {
      cssTarget: ['chrome111', 'safari16.4', 'firefox128'],
      assetsInlineLimit: (file) => (/\.(m?js|ts)$/.test(file) ? true : false),
    },
  },
});
