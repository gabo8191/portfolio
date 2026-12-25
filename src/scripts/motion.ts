// Everything that moves because of the reader: the portrait looks at the pointer, the
// timeline shows the month under it and the pixel scenes play when they come into view.
const still = matchMedia('(prefers-reduced-motion: reduce)');

// The glint sits on a grid of three columns and three rows inside each eye
function followPointer(portrait: HTMLElement) {
  const lid = portrait.querySelector<SVGElement>('.portrait__lid');
  addEventListener('pointermove', (event) => {
    if (still.matches) return;
    const box = portrait.getBoundingClientRect();
    const toStep = (distance: number) => Math.max(-1, Math.min(1, Math.round(distance / 160)));
    const x = toStep(event.clientX - (box.left + box.width * 0.35));
    const y = toStep(event.clientY - (box.top + box.height * 0.4));
    portrait.style.setProperty('--look-x', String(x));
    portrait.style.setProperty('--look-y', String(y));
  });
  addEventListener('click', () => {
    if (!still.matches) lid?.animate({ opacity: [1, 1] }, 130);
  });
}

function trackMonths(chart: HTMLElement) {
  const years = chart.querySelector<HTMLElement>('.timeline__years');
  const head = chart.querySelector<HTMLElement>('.timeline__head');
  const bars = [...chart.querySelectorAll<HTMLElement>('.timeline__bar')];
  if (!years || !head) return;

  const { months, firstYear } = chart.dataset;
  const total = Number(months);
  const format = new Intl.DateTimeFormat(document.documentElement.lang, { month: 'short', year: 'numeric' });
  let current = -1;

  const show = (month: number) => {
    if (month === current) return;
    current = month;
    const inside = month >= 0 && month < total;
    head.toggleAttribute('data-on', inside);
    for (const bar of bars) {
      const { start, end } = bar.dataset;
      bar.toggleAttribute('data-live', inside && Number(start) <= month + 1 && month + 1 < Number(end));
    }
    if (!inside) return;
    head.style.setProperty('--month', String(month));
    head.toggleAttribute('data-flip', month > total * 0.8);
    head.firstElementChild!.textContent = format.format(new Date(Number(firstYear), month));
  };

  chart.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse') return;
    const box = years.getBoundingClientRect();
    show(Math.floor(((event.clientX - box.left) / box.width) * total));
  });
  chart.addEventListener('pointerleave', () => show(-1));
}

function playScenes(scenes: SVGElement[]) {
  const play = (scene: Element) => {
    scene.removeAttribute('data-play');
    // Reading the layout makes the browser restart the animations
    scene.getBoundingClientRect();
    scene.setAttribute('data-play', '');
  };
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        play(entry.target);
        observer.unobserve(entry.target);
      }
    },
    { threshold: 0.8 },
  );
  for (const scene of scenes) {
    observer.observe(scene);
    scene.parentElement?.addEventListener('pointerenter', () => play(scene));
  }
}

document.querySelectorAll<HTMLElement>('.portrait').forEach(followPointer);
document.querySelectorAll<HTMLElement>('.timeline__chart').forEach(trackMonths);
playScenes([...document.querySelectorAll<SVGElement>('[data-scene]')]);
