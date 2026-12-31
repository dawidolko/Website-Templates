/*
 * The one file to edit first: name, menu and colours of the panel.
 * A palette has a light and a dark set; every name in it becomes a CSS variable (brand -> --brand).
 * The sample products, customers and orders are in lib/data.ts.
 */
import type { IconName } from './lib/icons';
import type { Palette } from './lib/look';

const palettes: Palette[] = [
  {
    id: 'rack',
    name: 'Rack',
    light: { bg: '#ffffff', surface: '#eef2f7', ink: '#14202e', muted: '#4e5d70', line: '#cfd8e2', brand: '#17509c', 'on-brand': '#ffffff', accent: '#ff8a3c', 'on-accent': '#2a1200', side: '#163f78', 'on-side': '#eaf2fd', hole: '#0d2c58', error: '#b3122e', warn: '#8a4600', ok: '#12643c' },
    dark: { bg: '#101a26', surface: '#1b2938', ink: '#e9f0f8', muted: '#a8b7c8', line: '#35485d', brand: '#8dbcff', 'on-brand': '#0a1c33', accent: '#ff9a55', 'on-accent': '#2a1200', side: '#0b2447', 'on-side': '#dbe8fa', hole: '#04122a', error: '#ffb1bb', warn: '#ffc37a', ok: '#8fdcb2' },
  },
  {
    id: 'crate',
    name: 'Crate',
    light: { bg: '#fcfefd', surface: '#eaf3ee', ink: '#12251d', muted: '#4a6156', line: '#c8d9d0', brand: '#0f6148', 'on-brand': '#ffffff', accent: '#ffa3c4', 'on-accent': '#3a0a1e', side: '#0e4a38', 'on-side': '#e3f5ec', hole: '#063225', error: '#a81233', warn: '#85480a', ok: '#1a5f7a' },
    dark: { bg: '#0f1e18', surface: '#1a2e26', ink: '#e6f3ec', muted: '#a5bbb0', line: '#345045', brand: '#86dcb8', 'on-brand': '#06281c', accent: '#ffa3c4', 'on-accent': '#3a0a1e', side: '#082d22', 'on-side': '#d5efe3', hole: '#031a13', error: '#ffb0be', warn: '#ffc48c', ok: '#97d5ee' },
  },
  {
    id: 'shutter',
    name: 'Shutter',
    light: { bg: '#ffffff', surface: '#f0f1f3', ink: '#1c2024', muted: '#565d65', line: '#d2d6da', brand: '#2f363d', 'on-brand': '#ffffff', accent: '#33d1bf', 'on-accent': '#04231f', side: '#2b3138', 'on-side': '#eef1f4', hole: '#15191d', error: '#b0132b', warn: '#84480a', ok: '#0d6357' },
    dark: { bg: '#1b1e22', surface: '#282c31', ink: '#f1f3f5', muted: '#b2b9c1', line: '#454c54', brand: '#58dfcf', 'on-brand': '#04231f', accent: '#58dfcf', 'on-accent': '#04231f', side: '#121417', 'on-side': '#e8ebee', hole: '#000000', error: '#ffb0b8', warn: '#ffc686', ok: '#8fdcb4' },
  },
];

interface Link { href: string; label: string; icon: IconName }

export const site = {
  name: 'Stockroom',
  description: 'A working panel for a small shop with a stockroom: orders, packing, shelves, customers and reports.',
  lang: 'en',
  key: 'stockroom-look',
  palette: 'rack',
  palettes,
  swatch: ['side', 'accent', 'surface'],
  menu: [
    {
      title: 'Work',
      links: [
        { href: '/index.html', label: 'Today', icon: 'today' },
        { href: '/orders.html', label: 'Orders', icon: 'orders' },
        { href: '/packing.html', label: 'Packing', icon: 'box' },
        { href: '/stock.html', label: 'Stock', icon: 'rack' },
        { href: '/customers.html', label: 'Customers', icon: 'people' },
        { href: '/reports.html', label: 'Reports', icon: 'chart' },
      ],
    },
    {
      title: 'Template',
      links: [
        { href: '/components.html', label: 'Components', icon: 'parts' },
        { href: '/settings.html', label: 'Settings', icon: 'settings' },
        { href: '/signin.html', label: 'Sign in', icon: 'door' },
        { href: '/blank.html', label: 'Blank page', icon: 'page' },
      ],
    },
  ] as { title: string; links: Link[] }[],
  credit: { text: 'Free template by Dawid Olko', href: 'https://github.com/dawidolko/Website-Templates' },
};
