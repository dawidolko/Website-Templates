/* The dashboard: one light at a time, with its advice. */
interface Light { id: string; name: string; red: boolean; when: number; text: string; job: string }
const one = <T extends Element = HTMLElement>(query: string) => document.querySelector<T>(query)!;
const board = one('[data-lights]');
const lights: Light[] = JSON.parse(board.dataset.lights!);
const when: string[] = JSON.parse(board.dataset.when!);
const buttons = [...document.querySelectorAll<HTMLButtonElement>('[data-light]')];
const show = (index: number) => {
  const light = lights[index]!;
  buttons.forEach((button, place) => button.setAttribute('aria-pressed', String(place === index)));
  one('[data-advice]').dataset.when = String(light.when);
  one('[data-when-text]').textContent = when[light.when]!;
  one('[data-name]').textContent = light.name;
  one('[data-colour]').textContent = light.red ? 'Red: something can break, or somebody can be hurt.' : 'Yellow: drive on with care and have it looked at.';
  one('[data-text]').textContent = light.text;
  one<HTMLAnchorElement>('[data-book]').href = `./book.html${light.job ? `?jobs=${light.job}` : ''}`;
};
buttons.forEach((button, index) => button.addEventListener('click', () => show(index)));
const asked = lights.findIndex((light) => light.id === location.hash.slice(1));
show(asked < 0 ? 0 : asked);
