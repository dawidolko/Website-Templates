/*
 * Build settings of this template. Pages become plain files (about.html), so the result
 * can be copied to any static host. Scripts are written into the page, pictures and fonts are not.
 * The script of [home].astro would start with an underscore, and Jekyll leaves such files out: hence entryFileNames.
 */
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  integrations: [react()],
  build: { format: 'file', assets: 'assets', inlineStylesheets: 'never' },
  compressHTML: true,
  devToolbar: { enabled: false },
  vite: {
    plugins: [tailwindcss()],
    build: {
      cssTarget: ['chrome111', 'safari16.4', 'firefox128'],
      assetsInlineLimit: (file) => (/\.(m?js|ts)$/.test(file) ? true : false),
    },
    environments: { client: { build: { rolldownOptions: { output: { entryFileNames: ({ name }) => `assets/${name.replace(/^_+/, '')}.[hash].js` } } } } },
  },
});
