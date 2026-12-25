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

  // Rows that stay slide to their new place instead of jumping
  const applyMoving = () => {
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      apply();
      return;
    }
    const moving = [...items, ...groups.flatMap((group) => group.querySelector<HTMLElement>('h3') ?? [])];
    moving.forEach((element, index) => {
      element.style.viewTransitionName = `row-${index}`;
    });
    document.documentElement.dataset.filtering = '';
    document.startViewTransition(apply).finished.finally(() => {
      for (const element of moving) element.style.viewTransitionName = '';
      delete document.documentElement.dataset.filtering;
    });
  };

  form.addEventListener('change', applyMoving);
  form.addEventListener('submit', (event) => event.preventDefault());
  // Browsers restore form values on reload: keep the list in step with them
  apply();
}

document.querySelectorAll<HTMLElement>('[data-filterable]').forEach(setup);
