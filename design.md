# Design

The home page is a video game level. Gabriel, in pixel art, walks from 2023 to today and finds a machine for each kind of work he has done. The rest of the site keeps the same poster scale and the same yellow.

## Color

| Token | Value | Use |
|---|---|---|
| `--ink` | `#0d0d0d` | Text, ground of the level, timeline bars, buttons |
| `--paper` | `#f3f3f0` | Reading sections |
| `--muted` | `#52524d` | Secondary text on paper |
| `--yellow` | `#ffd93d` | Opening, level, page headings and footer, and what is selected |

Each section is one flat color from edge to edge. Contrast: ink on yellow 14:1, muted on paper 7:1.

## Type

- **Space Grotesk** 400 and 700 for everything, **Archivo Black** for headlines, titles and the name. Both are self-hosted by Astro at build time.
- Four sizes: `--text-display`, `--text-title`, `--text-lead`, `--text-base`. Do not add a fifth.

## Layout

- A top bar with the portrait, the name and every link, at all widths. No menu button.
- Headlines are as wide as the window allows. The portrait stands beside the opening headline and never under it.
- No dividers, blurred shadows or rounded corners. Frames only around the signs of the level.

## Level

`src/components/level.astro` holds the texts, from `src/i18n/level.ts`, and `src/scripts/level.ts` draws the world on a low-resolution canvas scaled without smoothing.

- The scroll moves the character. "Next", "Previous", the arrow keys and the dots go to a station; the up arrow and a click make it jump.
- A new station needs its text in both languages and its machine in `level.ts`.
- With `prefers-reduced-motion` or without JavaScript, the stations are a plain list.

## Timeline

`src/components/work-timeline.astro` draws one row per project and one column per month. `src/i18n/timeline.ts` reads the positions from the written periods in `src/data/professional.ts`, so chart and text cannot disagree; an unreadable period fails the build.

Each row is a radio button: arrow keys work and there is no script for the selection. The detail opens in a side panel from 72rem and under the row below that.

## Filters

`src/scripts/filter.ts` filters any `[data-filterable]` list and keeps one visible project open. Without JavaScript the filters are hidden and the full list stays visible.

## Motion

Pixel art moves in steps, so the motion uses `steps()` instead of smooth curves. Outside the level nothing loops.

- **Level:** the character walks only while the page scrolls; each machine works while it is in view.
- **Portrait:** the eyes look at the pointer and blink on load and on click (`src/scripts/motion.ts`).
- **Timeline:** on load a playhead crosses the four years while the bars grow in order. After that, the pointer moves the playhead: it names the month and the projects active in it get thicker.
- **Filters:** the rows that stay slide to their new place (View Transitions).
- **Pixel scenes** (`src/components/pixel-scene.astro`): one drawing per kind of work. Each plays when it comes into view and again under the pointer.
- **Pages:** the top bar stays, its mark slides to the new link and the page is drawn from left to right. List items are drawn the same way on scroll.

With `prefers-reduced-motion` everything stays in its final state.

## Depth

A hard, unblurred offset of 0.3rem under buttons. Pressing the button closes it.

## Copy

Say what was built and for whom. No slogans, no numbered labels, no em dashes. Never publish private code, client names that are not already public or metrics without a source.
