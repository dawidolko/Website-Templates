/* Writes the tag for the chosen fault and passes the fault on to the form of the shop. */
interface Fault { ask: string; cause: string; text: string; price: string; stop: boolean }
const one = <T extends Element = HTMLElement>(query: string) => document.querySelector<T>(query)!;
const box = one('[data-faults]');
const faults: Fault[] = JSON.parse(box.dataset.faults!);
const show = () => {
  const index = Number(box.querySelector<HTMLInputElement>(':checked')!.value);
  const fault = faults[index]!;
  one('[data-stop]').hidden = !fault.stop;
  one('[data-cause]').textContent = fault.cause;
  one('[data-text]').textContent = fault.text;
  one('[data-price]').textContent = fault.price;
  one<HTMLAnchorElement>('[data-bring]').href = `./shop.html?fault=${index}#bring`;
};
box.addEventListener('change', show);
show();
