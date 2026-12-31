/*
 * Build settings of this template. Pages become plain files (about.html), so the result
 * can be copied to any static host. Scripts are written into the page, pictures and fonts are not.
 * A shared file of Vue would start with an underscore, and Jekyll leaves such files out: hence chunkFileNames.
 */
import { defineConfig } from 'astro/config';
import vue from '@astrojs/vue';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  integrations: [vue()],
  build: { format: 'file', assets: 'assets', inlineStylesheets: 'never' },
  compressHTML: true,
  devToolbar: { enabled: false },
  vite: {
    plugins: [tailwindcss()],
    build: {
      cssTarget: ['chrome111', 'safari16.4', 'firefox128'],
      assetsInlineLimit: (file) => (/\.(m?js|ts)$/.test(file) ? true : false),
    },
    environments: { client: { build: { rolldownOptions: { output: { chunkFileNames: ({ name }) => `assets/${name.replace(/^_+/, '')}.[hash].js` } } } } },
  },
});
