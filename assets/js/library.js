/* Search and filter of the template library on the home page. Without it the full list is shown. */
(() => {
  const root = document.querySelector('[data-library]');
  const form = root && root.querySelector('[data-filter]');
  if (!form) return;
  const rows = [...root.querySelectorAll('[data-row]')];
  const groups = [...root.querySelectorAll('[data-group]')];
  const count = root.querySelector('[data-count]');
  const none = root.querySelector('[data-none]');

  const show = () => {
    const words = form.words.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const category = form.category.value;
    let found = 0;
    let renewed = 0;
    for (const row of rows) {
      const fits = words.every((word) => row.dataset.words.includes(word)) && (!category || row.dataset.category === category) && (!form.new.checked || 'new' in row.dataset);
      row.hidden = !fits;
      found += fits;
      renewed += fits && 'new' in row.dataset;
    }
    for (const group of groups) group.hidden = !group.querySelector('[data-row]:not([hidden])');
    none.hidden = found > 0;
    count.textContent = `${found} ${found === 1 ? 'template' : 'templates'}, ${renewed} with a new version`;
  };

  form.hidden = false;
  form.addEventListener('input', show);
  form.addEventListener('submit', (event) => event.preventDefault());
  show();
})();
