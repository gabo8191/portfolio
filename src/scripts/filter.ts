// Filters every [data-item] of a [data-filterable] block by the values of its form.
// A field named "tech" matches against data-tech, whose values are joined with "|".
// Groups marked with [data-group] hide when none of their items match.
function setup(root: HTMLElement) {
  const form = root.querySelector('form');
  const items = [...root.querySelectorAll<HTMLElement>('[data-item]')];
  const groups = [...root.querySelectorAll<HTMLElement>('[data-group]')];
  const empty = root.querySelector<HTMLElement>('[data-empty]');
  if (!form) return;

  const apply = () => {
    const wanted = [...new FormData(form)].filter(([, value]) => value !== '');
    for (const item of items) {
      item.hidden = !wanted.every(([name, value]) =>
        (item.dataset[name] ?? '').split('|').includes(String(value)),
      );
    }
    for (const group of groups) {
      group.hidden = !group.querySelector('[data-item]:not([hidden])');
    }
    // The timeline always keeps one visible project open
    const open = root.querySelector<HTMLInputElement>('[data-item] input:checked');
    if (open?.closest<HTMLElement>('[data-item]')?.hidden) {
      const next = root.querySelector<HTMLInputElement>('[data-item]:not([hidden]) input');
      if (next) next.checked = true;
    }
    if (empty) empty.hidden = items.some((item) => !item.hidden);
  };

  form.addEventListener('change', apply);
  form.addEventListener('submit', (event) => event.preventDefault());
  // Browsers restore form values on reload: keep the list in step with them
  apply();
}

document.querySelectorAll<HTMLElement>('[data-filterable]').forEach(setup);
