/*
 * Turns the palettes of site.config.ts into CSS variables and gives the short script that sets
 * the saved palette and theme before the page is painted.
 */
export type Tokens = Record<string, string>;

export interface Palette {
  id: string;
  name: string;
  light: Tokens;
  dark: Tokens;
}

const rule = (selector: string, tokens: Tokens, scheme: string) =>
  `${selector}{color-scheme:${scheme};${Object.entries(tokens)
    .map(([name, value]) => `--${name}:${value}`)
    .join(';')}}`;

/* Dark or white text for a coloured block, whichever is easier to read on it. */
const readable = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((at) => (parseInt(hex.slice(at, at + 2), 16) / 255) ** 2.2);
  return r * 0.2126 + g * 0.7152 + b * 0.0722 > 0.2 ? '#071c33' : '#ffffff';
};

export const withText = (tokens: Tokens, names: string[]): Tokens => ({ ...tokens, ...Object.fromEntries(names.map((name) => [`on-${name}`, readable(tokens[name])])) });

export const paletteCss = (palettes: Palette[]) =>
  palettes
    .map(
      (palette) =>
        rule(`[data-palette="${palette.id}"]`, palette.light, 'light') +
        rule(`[data-palette="${palette.id}"][data-theme="dark"]`, palette.dark, 'dark'),
    )
    .join('');

export const lookScript = (key: string, palettes: Palette[]) => `(function(d,k,ids){
var s={};try{s=JSON.parse(localStorage.getItem(k)||'{}')||{}}catch(e){}
var q=new URLSearchParams(location.search);
var p=q.get('palette')||s.palette,t=q.get('theme')||s.theme;
if(ids.indexOf(p)>-1)d.dataset.palette=p;
if(t!=='light'&&t!=='dark')t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';
d.dataset.theme=t;d.classList.add('js')
})(document.documentElement,${JSON.stringify(key)},${JSON.stringify(palettes.map((palette) => palette.id))})`;
