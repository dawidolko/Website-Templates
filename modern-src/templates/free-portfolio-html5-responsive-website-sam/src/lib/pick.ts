/*
 * Keeps the open tools in one place: the address. The knife, the list of jobs, the CV and the links between
 * the pages all read it, so a link can be sent with the right blades out.
 */
const all = <T extends Element = HTMLElement>(query: string, root: ParentNode = document) => [...root.querySelectorAll<T>(query)];
const boxes = all<HTMLInputElement>('[data-picker] input');
const asked = new URLSearchParams(location.search).get('tools');
if (asked !== null) for (const box of boxes) box.checked = asked.split(',').includes(box.value);

const words = (list: string[]) => (list.length < 2 ? list.join('') : `${list.slice(0, -1).join(', ')} and ${list.at(-1)}`);

const show = () => {
  const open = boxes.filter((box) => box.checked).map((box) => box.value);
  for (const tool of all('[data-knife] [data-tool]')) tool.toggleAttribute('data-open', open.includes(tool.dataset.tool!));
  for (const link of all<HTMLAnchorElement>('[data-keep]')) link.href = `${link.dataset.keep}?tools=${open.join(',')}`;

  for (const list of all('[data-jobs]')) {
    const jobs = all('[data-job]', list).map((job) => ({ job, year: Number(job.dataset.year), hits: job.dataset.job!.split(',').filter((id) => open.includes(id)) }));
    jobs.sort((a, b) => (list.hasAttribute('data-sort') ? b.hits.length - a.hits.length : 0) || b.year - a.year);
    for (const { job, hits } of jobs) {
      job.hidden = open.length > 0 && !hits.length;
      list.append(job);
      for (const icon of all('[data-uses]', job)) icon.toggleAttribute('data-on', !open.length || open.includes(icon.dataset.uses!));
    }
    const count = jobs.filter(({ hits }) => hits.length).length;
    for (const line of all('[data-count]')) {
      const names = boxes.filter((box) => box.checked).map((box) => box.closest('label')!.querySelector('i')!.textContent!.toLowerCase());
      line.textContent = !open.length ? 'The knife is shut. Here is everything.' : open.length === boxes.length ? 'All tools are out. Every job needed at least two.' : `${count} of ${jobs.length} jobs needed the ${words(names)}.`;
    }
  }
  for (const skill of all('[data-skill]')) skill.hidden = open.length > 0 && !open.includes(skill.dataset.skill!);
  history.replaceState(null, '', open.join() === boxes.filter((box) => box.defaultChecked).map((box) => box.value).join() ? location.pathname + location.hash : `?tools=${open.join(',')}${location.hash}`);
};

for (const box of boxes) box.addEventListener('change', show);
for (const button of all<HTMLButtonElement>('[data-every]')) button.addEventListener('click', () => {
  for (const box of boxes) box.checked = button.dataset.every === 'open';
  show();
});
for (const button of all('[data-print]')) button.addEventListener('click', () => print());
show();
