/*
 * The one file to edit first: names, texts, menu and colours of the template.
 * A palette has a light and a dark set; every name in it becomes a CSS variable (brand -> --brand).
 */
import type { Palette } from './lib/look';

const palettes: Palette[] = [
  {
    id: 'first',
    name: 'First',
    light: { bg: '#ffffff', surface: '#f3f5f7', ink: '#16202a', muted: '#52606d', line: '#ccd4db', brand: '#0b5cad', 'on-brand': '#ffffff', accent: '#ffd23f', 'on-accent': '#16202a', error: '#b3122e' },
    dark: { bg: '#13202c', surface: '#1c2c3a', ink: '#eef3f7', muted: '#a9b7c4', line: '#34495b', brand: '#8cc4ff', 'on-brand': '#0b1c2b', accent: '#ffd23f', 'on-accent': '#16202a', error: '#ffb0b8' },
  },
];

export const site = {
  name: 'Template name',
  title: 'Template name: what it is for',
  description: 'One sentence that says what the page is for.',
  lang: 'en',
  key: 'template-look',
  palette: 'first',
  palettes,
  swatch: ['bg', 'brand', 'accent'],
  nav: [{ href: '/index.html', label: 'Home' }],
};
