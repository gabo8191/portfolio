// The home level: a side-scrolling pixel world drawn at low resolution on a canvas and
// scaled without smoothing. Scrolling walks Gabriel from one machine to the next, and each
// machine starts working when he arrives. The copy lives in the HTML (level.astro).
import type { Machine } from '../i18n/level';

const INK = '#0d0d0d';
const PAPER = '#f3f3f0';
const YELLOW = '#ffd93d';
const HILL = '#f2c21c';

const PALETTE: Record<string, string> = {
  K: INK,
  H: '#2a3145',
  S: '#d9ad79',
  D: '#c6864f',
  J: '#33333a',
  P: '#3d4a6b',
  W: PAPER,
};

const BODY = [
  '....KKKKKKKK....',
  '...KHHHHHHHHK...',
  '..KHHHHHHHHHHK..',
  '..KHHHHHHHHHHK..',
  '..KHHHHSSSSSSK..',
  '..KHHHSSSSSSSK..',
  '..KHSHSSKSSKSK..',
  '..KSSSSSKSSKSK..',
  '..KDSSSSSSSDSK..',
  '...KDSSSSSSSK...',
  '....KKSSSDKK....',
  '...KJJKKKKJJK...',
  '..KJJJJJJJJJJK..',
  '..KJJJWJJWJJJK..',
  '..KJJJWWWWJJJK..',
  '..KJKJWKWKJKJK..',
  '..KJKJWWWWJKJK..',
  '..KSKJJJJJJKSK..',
  '...KKJJJJJJKK...',
];
const LEGS = {
  stand: ['....KPPPPPPK....', '....KPPKKPPK....', '....KPPKKPPK....', '....KPPKKPPK....', '....KWWKKWWK....', '....KKKKKKKK....'],
  stride: ['....KPPPPPPK....', '...KPPPKKPPPK...', '..KPPPK..KPPPK..', '..KPPK....KPPK..', '..KWWWK...KWWWK.', '..KKKKK...KKKKK.'],
  pass: ['....KPPPPPPK....', '....KPPPPPK.....', '.....KPPPK......', '.....KPPPK......', '.....KWWWK......', '.....KKKKK......'],
};
const SPRITE_WIDTH = 16;
const SPRITE_HEIGHT = BODY.length + LEGS.stand.length;

const SPACING = 210; // world pixels between machines
const APPROACH = 26; // he stops this far before the machine
const GROUND = 26; // height of the floor
const WALK = 0.6; // share of each stretch spent walking; the rest is reading time

type Paint = (x: number, y: number, width: number, height: number, color: string) => void;

// Every machine draws upwards from the floor: y = 0 is the floor. `beat` counts time in
// steps, and stops at 0 while the machine is off.
const MACHINES: Record<Machine, (paint: Paint, on: boolean, beat: number) => void> = {
  queue(paint, on, beat) {
    paint(0, 0, 4, 14, INK);
    paint(80, 0, 4, 14, INK);
    paint(-4, 14, 92, 6, INK);
    for (let index = 0; index < 11; index += 1) paint(-1 + index * 8 + (beat % 4), 16, 2, 2, PAPER);
    for (let index = 0; index < 4; index += 1) {
      const x = ((index * 23 + beat) % 92) - 4;
      paint(x, 20, 12, 12, INK);
      paint(x + 1, 21, 10, 10, x > 40 ? PAPER : HILL);
      if (x > 40) {
        paint(x + 3, 24, 2, 2, INK);
        paint(x + 5, 26, 2, 2, INK);
        paint(x + 7, 28, 1, 1, INK);
      } else paint(x + 5, 21, 2, 10, INK);
    }
    const drop = on && beat % 23 < 5 ? 0 : 7;
    paint(26, 20, 4, 46, INK);
    paint(54, 20, 4, 46, INK);
    paint(26, 58, 32, 12, INK);
    paint(30, 61, 24, 3, on ? PAPER : HILL);
    paint(39, 40 + drop, 6, 20, INK);
    paint(33, 34 + drop, 18, 7, INK);
  },
  servers(paint, on, beat) {
    for (let rack = 0; rack < 3; rack += 1) {
      const x = rack * 27;
      paint(x, 0, 24, 58 + (rack === 1 ? 10 : 0), INK);
      for (let row = 0; row < 6 + (rack === 1 ? 1 : 0); row += 1) {
        const y = 5 + row * 9;
        paint(x + 3, y, 18, 6, on ? PAPER : '#3a3a38');
        paint(x + 5, y + 2, 5, 2, INK);
        if (on && (row * 3 + rack + Math.floor(beat / 3)) % 4) paint(x + 16, y + 2, 2, 2, HILL);
      }
    }
    // Until he fixes it, the tall one smokes
    if (!on) {
      for (let puff = 0; puff < 4; puff += 1) {
        const rise = (beat / 2 + puff * 9) % 36;
        paint(36 + ((puff * 5) % 9), 70 + rise, 6 - rise / 9, 6 - rise / 9, INK);
      }
    }
  },
  printer(paint, on, beat) {
    paint(0, 0, 76, 30, INK);
    paint(6, 30, 64, 8, INK);
    paint(6, 8, 30, 14, on ? PAPER : '#3a3a38');
    for (let row = 0; row < 3; row += 1) paint(9, 11 + row * 4, 8 + ((row * 7) % 14), 2, INK);
    for (let key = 0; key < 3; key += 1) paint(44 + key * 9, 12, 6, 6, on && beat % 12 >> 2 === key ? YELLOW : PAPER);
    const length = on ? Math.min(58, 14 + (beat % 90)) : 12;
    paint(17, 36, 42, length + 2, INK);
    paint(18, 36, 40, length, PAPER);
    for (let line = 0; line * 6 + 4 < length; line += 1) {
      paint(22, 36 + length - 5 - line * 6, line % 4 === 3 ? 12 : 24 - ((line * 5) % 11), 2, INK);
      paint(50, 36 + length - 5 - line * 6, 4, 2, INK);
    }
    paint(12, 32, 52, 5, INK);
  },
  bank(paint, on, beat) {
    paint(-4, 0, 84, 5, INK);
    paint(0, 5, 76, 4, INK);
    paint(4, 9, 68, 32, INK);
    for (let column = 0; column < 5; column += 1) paint(8 + column * 13, 9, 7, 30, on ? PAPER : '#3a3a38');
    paint(-2, 41, 80, 5, INK);
    for (let step = 0; step < 7; step += 1) paint(3 + step * 5, 46 + step * 3, 70 - step * 10, 3, INK);
    paint(35, 49, 6, 6, on ? YELLOW : '#3a3a38');
    paint(37, 66, 2, 16, INK);
    // Messages leave in one shape and arrive in another
    if (on) {
      for (let message = 0; message < 4; message += 1) {
        const travel = (beat * 1.5 + message * 26) % 104;
        const y = 84 + Math.round(Math.sin((travel / 104) * Math.PI) * 14);
        const x = 38 - 52 + travel;
        if (travel < 52) {
          paint(x, y, 8, 6, INK);
          paint(x + 1, y + 1, 6, 4, PAPER);
        } else {
          paint(x, y - 1, 7, 8, INK);
          paint(x + 2, y + 1, 3, 4, YELLOW);
        }
      }
    }
  },
  warehouse(paint, on, beat) {
    for (let post = 0; post < 4; post += 1) paint(post * 27, 0, 3, 68, INK);
    const filled = on ? Math.min(9, Math.floor((beat % 90) / 5) + 3) : 3;
    for (let shelf = 0; shelf < 3; shelf += 1) {
      paint(0, 2 + shelf * 22, 84, 3, INK);
      for (let bay = 0; bay < 3; bay += 1) {
        if (shelf * 3 + bay >= filled) continue;
        const x = 6 + bay * 27;
        const y = 5 + shelf * 22;
        paint(x, y, 18, 15, INK);
        paint(x + 1, y + 1, 16, 13, on ? PAPER : HILL);
        paint(x + 4, y + 4, 3, 3, INK);
        paint(x + 11, y + 4, 3, 3, INK);
        paint(x + 4, y + 9, 3, 3, INK);
        paint(x + 9, y + 9, 2, 2, INK);
      }
    }
    if (on) paint(-3, 4 + Math.abs(((beat * 2) % 120) - 60), 90, 2, PAPER);
  },
  monitor(paint, on, beat) {
    paint(28, 0, 28, 4, INK);
    paint(37, 4, 10, 10, INK);
    paint(-4, 14, 92, 60, INK);
    paint(0, 18, 84, 52, on ? PAPER : '#3a3a38');
    if (!on) return;
    const heights = [12, 20, 16, 28, 24, 40];
    heights.forEach((height, index) => {
      const grown = Math.min(height, Math.max(0, (beat % 110) * 2 - index * 7));
      paint(6 + index * 13, 22, 9, grown, index === heights.length - 1 ? YELLOW : INK);
    });
    paint(6, 62, 30, 3, INK);
    // Finish flag
    paint(104, 0, 3, 66, INK);
    const wave = (beat >> 2) % 2;
    for (let row = 0; row < 4; row += 1) {
      for (let column = 0; column < 6; column += 1) {
        paint(107 + column * 5, 46 + row * 5 + (column % 2 ? wave : 0), 5, 5, (row + column) % 2 ? INK : PAPER);
      }
    }
  },
};

function setup(root: HTMLElement) {
  const canvas = root.querySelector('canvas');
  const context = canvas?.getContext('2d');
  if (!canvas || !context) return;

  const stations = [...root.querySelectorAll<HTMLElement>('[data-machine]')];
  const jumps = [...root.querySelectorAll<HTMLButtonElement>('[data-jump]')];
  const steps = [...root.querySelectorAll<HTMLButtonElement>('[data-step]')];
  const year = root.querySelector<HTMLElement>('[data-year]');
  const machines = stations.map((station) => station.dataset.machine as Machine);
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  let width = 0;
  let height = 0;
  let hero = still ? SPACING * (machines.length - 1) - APPROACH : -APPROACH - 150;
  let target = hero;
  let facing: number = 1;
  let lift = 0;
  let speed = 0;
  let active = -1;
  let frame = 0;
  let last = 0;
  const startedAt = machines.map(() => (still ? 0 : -1));

  const resize = () => {
    const scale = Math.max(3, Math.round(canvas.clientHeight / 165));
    width = Math.ceil(canvas.clientWidth / scale);
    height = Math.ceil(canvas.clientHeight / scale);
    canvas.width = width;
    canvas.height = height;
  };

  // Each machine owns a stretch of the scroll: he walks first and then stays while it is read
  const measure = () => {
    const box = root.getBoundingClientRect();
    const stretch = Math.max(0, Math.min(0.999, -box.top / (box.height - innerHeight))) * machines.length;
    const index = Math.floor(stretch);
    const walked = Math.min(1, (stretch - index) / WALK);
    target = (index - 1 + walked) * SPACING - APPROACH + (index === 0 ? (1 - walked) * 60 : 0);
  };

  const goTo = (index: number) => {
    const travel = root.offsetHeight - innerHeight;
    const top = root.getBoundingClientRect().top + scrollY + ((index + 0.8) / machines.length) * travel;
    scrollTo({ top, behavior: 'smooth' });
  };

  const show = (index: number) => {
    if (index === active) return;
    active = index;
    stations.forEach((station, position) => station.toggleAttribute('data-on', position === index));
    jumps.forEach((jump, position) => {
      if (position === index) jump.setAttribute('aria-current', 'step');
      else jump.removeAttribute('aria-current');
    });
    steps.forEach((step) => {
      step.disabled = !stations[index + Number(step.dataset.step)];
    });
    if (year) year.textContent = stations[index].dataset.when ?? '';
  };

  const draw = (now: number) => {
    const floor = height - GROUND;
    const anchor = Math.round(width * (width < 140 ? 0.06 : 0.42));
    const camera = Math.round(hero) - anchor;
    const paint = (x: number, y: number, w: number, h: number, color: string) => {
      context.fillStyle = color;
      context.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
    };
    paint(0, 0, width, height, YELLOW);

    // Far hills and clouds move slower than the floor
    for (let index = -1; index < width / 74 + 2; index += 1) {
      const offset = Math.floor((camera * 0.3) / 74) + index;
      const x = offset * 74 - camera * 0.3;
      const tall = 26 + Math.abs((offset * 37) % 30);
      for (let step = 0; step * 4 < tall; step += 1) paint(x + step * 3, floor - step * 4 - 4, 96 - step * 6, 4, HILL);
    }
    for (let index = -1; index < width / 120 + 2; index += 1) {
      const drift = camera * 0.12 + now / 400;
      const offset = Math.floor(drift / 120) + index;
      const x = offset * 120 - drift;
      const y = height * 0.1 + Math.abs((offset * 23) % 34);
      paint(x + 6, y, 18, 4, PAPER);
      paint(x, y + 4, 36, 5, PAPER);
    }

    paint(0, floor, width, GROUND, INK);
    for (let x = -(((camera % 16) + 16) % 16); x < width; x += 16) paint(x, floor + 4, 6, 2, '#3a3a38');

    machines.forEach((machine, index) => {
      const left = index * SPACING - camera;
      if (left > width + 60 || left < -160) return;
      const begun = startedAt[index];
      const on = begun >= 0;
      const beat = on ? (still ? 40 : Math.floor((now - begun) / 90)) : machine === 'servers' ? Math.floor(now / 90) : 0;
      MACHINES[machine]((x, y, w, h, color) => paint(left + x, floor - y - h, w, h, color), on, beat);
    });

    // Coins between machines
    for (let index = 0; index < machines.length - 1; index += 1) {
      for (let coin = 0; coin < 3; coin += 1) {
        const x = index * SPACING + 112 + coin * 18;
        if (hero + SPRITE_WIDTH > x) continue;
        const y = floor - 20 - ((Math.floor(now / 220) + coin) % 2) * 2;
        paint(x - camera, y, 7, 9, INK);
        paint(x - camera + 1, y + 1, 5, 7, PAPER);
        paint(x - camera + 3, y + 3, 1, 3, INK);
      }
    }

    const moving = Math.abs(target - hero) > 0.6;
    const legs = lift > 0 ? LEGS.stride : moving ? (Math.floor(Math.abs(hero) / 9) % 2 ? LEGS.stride : LEGS.pass) : LEGS.stand;
    const bounce = moving && legs === LEGS.pass ? 1 : 0;
    const top = floor - SPRITE_HEIGHT - Math.round(lift) - bounce;
    [...BODY, ...legs].forEach((row, y) => {
      [...row].forEach((code, x) => {
        if (code === '.') return;
        paint(anchor + (facing > 0 ? x : SPRITE_WIDTH - 1 - x), top + y, 1, 1, PALETTE[code]);
      });
    });
  };

  const tick = (now: number) => {
    frame = requestAnimationFrame(tick);
    const pace = Math.min(3, (now - last) / 16.7);
    last = now;
    const gap = target - hero;
    if (Math.abs(gap) > 0.6) facing = Math.sign(gap);
    hero += Math.abs(gap) < 0.3 ? gap : gap * 0.09 * pace;
    if (lift > 0 || speed > 0) {
      lift = Math.max(0, lift + speed * pace);
      speed = lift > 0 ? speed - 0.32 * pace : 0;
    }
    machines.forEach((_, index) => {
      if (startedAt[index] < 0 && hero > index * SPACING - APPROACH - 34) startedAt[index] = now;
    });
    show(Math.max(0, Math.min(machines.length - 1, Math.floor((hero + APPROACH + 70) / SPACING))));
    draw(now);
  };

  resize();
  new ResizeObserver(() => {
    resize();
    if (still) draw(0);
  }).observe(canvas);
  if (still) {
    draw(0);
    return;
  }

  measure();
  hero = target;
  addEventListener('scroll', measure, { passive: true });
  jumps.forEach((jump, index) => jump.addEventListener('click', () => goTo(index)));
  steps.forEach((step) => step.addEventListener('click', () => goTo(active + Number(step.dataset.step))));

  const jump = () => {
    if (lift === 0) speed = 5.2;
  };
  canvas.addEventListener('pointerdown', jump);

  let visible = false;
  addEventListener('keydown', (event) => {
    if (!visible || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      const next = active + (event.key === 'ArrowRight' ? 1 : -1);
      if (stations[next]) goTo(next);
    } else if (event.key === 'ArrowUp' && root.getBoundingClientRect().top <= 0) jump();
  });
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    cancelAnimationFrame(frame);
    if (!visible) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  }).observe(canvas);
}

document.querySelectorAll<HTMLElement>('[data-level]').forEach(setup);
