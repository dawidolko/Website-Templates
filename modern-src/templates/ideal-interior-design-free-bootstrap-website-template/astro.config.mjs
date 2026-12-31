/*
 * Build settings of this template. Pages become plain files (prices.html), so the result can be
 * copied to any static host. Vue runs only in the trip planner on the start page.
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
  },
});
