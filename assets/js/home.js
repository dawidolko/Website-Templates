/* The gallery on the home page: a kind from the left list or the select, a search and "new versions only". Without it every template is shown and the kinds are plain links. */
(() => {
  const root = document.querySelector('[data-gallery]');
  const form = root && root.querySelector('[data-filter]');
  if (!form) return;
  const links = [...root.querySelectorAll('[data-kind]')];
  const groups = [...root.querySelectorAll('[data-group]')];
  const count = root.querySelector('[data-count]');
  const none = root.querySelector('[data-none]');
  const known = new Set(groups.map((group) => group.id));

  const show = () => {
    const words = form.words.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const kind = form.kind.value;
    let found = 0;
    for (const group of groups) {
      for (const row of group.querySelectorAll('[data-row]')) {
        const fits = (!kind || group.id === kind) && (!form.new.checked || 'new' in row.dataset) && words.every((word) => row.dataset.words.includes(word));
        row.hidden = !fits;
        found += fits;
      }
      for (const list of group.querySelectorAll('[data-list]')) list.hidden = !list.querySelector('[data-row]:not([hidden])');
      group.hidden = !group.querySelector('[data-row]:not([hidden])');
    }
    for (const link of links) {
      if (link.dataset.kind === kind) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    }
    none.hidden = found > 0;
    count.textContent = `${found} ${found === 1 ? 'template' : 'templates'}`;
  };

  const remember = () => history.replaceState(null, '', form.kind.value ? `#${form.kind.value}` : location.pathname);

  const fromAddress = () => {
    const kind = location.hash.slice(1);
    if (!known.has(kind)) return;
    form.kind.value = kind;
    show();
    root.scrollIntoView({ behavior: 'instant' });
  };

  root.querySelector('.kinds').addEventListener('click', (event) => {
    const link = event.target.closest('[data-kind]');
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    form.kind.value = link.dataset.kind;
    show();
    remember();
    root.scrollIntoView();
  });

  document.documentElement.classList.add('js');
  form.hidden = false;
  form.addEventListener('input', () => {
    show();
    remember();
  });
  form.addEventListener('submit', (event) => event.preventDefault());
  addEventListener('hashchange', fromAddress);
  show();
  fromAddress();
})();
