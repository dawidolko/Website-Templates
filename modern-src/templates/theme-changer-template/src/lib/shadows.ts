/* Six ways a sheet lies on the table. The same CSS is put on the page and into the box to copy. */
const style = document.querySelector<HTMLStyleElement>('[data-shadow-style]')!;
const height = document.querySelector<HTMLInputElement>('#high')!;
const light = document.querySelector<HTMLInputElement>('#light')!;
const code = document.querySelector<HTMLElement>('[data-code]')!;
const copy = document.querySelector<HTMLButtonElement>('[data-copy]')!;
const radios = [...document.querySelectorAll<HTMLInputElement>('[name="lie"]')];
const round = (value: number) => `${Math.round(value * 10) / 10}px`.replace(/^(-?)0px$/, '0');

const layers = (high: number, x: number, y: number) =>
  [0.08, 0.3, 1].map((share, index) => `${round(x * high * share)} ${round(y * high * share)} ${round(1 + high * share * 1.3)} rgb(var(--dark) / ${[0.28, 0.2, 0.22][index]})`).join(',\n    ');

const rules = (high: number, angle: number): Record<string, string> => {
  const [x, y] = [Math.cos((angle * Math.PI) / 180), Math.sin((angle * Math.PI) / 180)];
  const under = 'content: "";\n  position: absolute;\n  z-index: -1;';
  const soft = round(4 + high * 0.55);
  return {
    flat: `.sheet {\n  box-shadow:\n    ${layers(high, x, y)};\n}`,
    lifted: `.sheet {\n  position: relative;\n}\n.sheet::before,\n.sheet::after {\n  ${under}\n  inset: auto auto ${round(6 + high * 0.1)} 3%;\n  width: 48%;\n  height: 20%;\n  box-shadow: 0 ${round(6 + high * 0.5)} ${soft} rgb(var(--dark) / .6);\n  transform: rotate(${(-1.5 - high * 0.09).toFixed(1)}deg);\n}\n.sheet::after {\n  left: auto;\n  right: 3%;\n  transform: rotate(${(1.5 + high * 0.09).toFixed(1)}deg);\n}`,
    curled: `.sheet {\n  position: relative;\n  border-end-end-radius: ${round(20 + high * 3)} ${round(high * 0.5)};\n  background-image: linear-gradient(315deg, rgb(var(--dark) / .22), #0000 ${round(18 + high * 2)});\n}\n.sheet::after {\n  ${under}\n  inset: auto ${round(4 + high * 0.2)} ${round(high * 0.35)} auto;\n  width: 55%;\n  height: 24%;\n  box-shadow: ${round(high * 0.25)} ${round(6 + high * 0.45)} ${soft} rgb(var(--dark) / .6);\n  transform: rotate(${(2 + high * 0.1).toFixed(1)}deg);\n}`,
    leaning: `.sheet {\n  position: relative;\n}\n.sheet::before {\n  ${under}\n  inset: auto auto 0 ${x < 0 ? '0' : 'auto'};\n  ${x < 0 ? '' : 'right: 0;\n  '}width: 60%;\n  height: ${round(24 + high * 1.6)};\n  background: linear-gradient(0deg, rgb(var(--dark) / .5), rgb(var(--dark) / .08));\n  filter: blur(${round(2 + high * 0.09)});\n  transform: skewX(${x < 0 ? 52 : -52}deg);\n  transform-origin: 50% 100%;\n}`,
    pile: `.sheet {\n  box-shadow:\n    ${round(x * high * 0.12)} ${round(y * high * 0.12)} 0 -1px var(--paper),\n    ${round(x * high * 0.12)} ${round(y * high * 0.12)} 3px rgb(var(--dark) / .5),\n    ${round(x * high * 0.27 - 3)} ${round(y * high * 0.27)} 0 -2px var(--paper),\n    ${round(x * high * 0.27 - 3)} ${round(y * high * 0.27)} 4px rgb(var(--dark) / .5),\n    ${round(x * high * 0.7)} ${round(y * high * 0.7)} ${soft} rgb(var(--dark) / .35);\n}`,
    turned: `.sheet {\n  rotate: ${(-2 - high * 0.06).toFixed(1)}deg;\n  box-shadow:\n    ${layers(high, x, y)};\n}`,
  };
};

const dark = () => {
  const hex = getComputedStyle(document.documentElement).getPropertyValue('--shade').trim();
  return [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16)).join(' ');
};

const show = () => {
  const high = Number(height.value);
  const angle = Number(light.value);
  const all = rules(high, angle);
  style.textContent = `.lie{--dark:${dark()}}` + Object.entries(all).map(([id, css]) => css.replaceAll('.sheet', `.lie--${id} .leaf`)).join('');
  const id = radios.find((radio) => radio.checked)!.value;
  const paper = id === 'pile' ? `\n  --paper: ${getComputedStyle(document.documentElement).getPropertyValue('--surface').trim()};` : '';
  code.textContent = `:root {\n  --dark: ${dark()};${paper}\n}\n${all[id]}`;
  document.querySelector('[data-high]')!.textContent = `${high} px`;
  document.querySelector<HTMLElement>('[data-lamp]')!.style.setProperty('--angle', `${angle + 180}deg`);
};

for (const field of [height, light, ...radios]) field.addEventListener('input', show);
document.addEventListener('dyed', show);
copy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(code.textContent ?? '');
    copy.textContent = 'Copied';
  } catch {
    getSelection()?.selectAllChildren(code);
    copy.textContent = 'Selected, press copy';
  }
  setTimeout(() => (copy.textContent = 'Copy the CSS'), 2200);
});
show();
