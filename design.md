# Design

The site reads like the console of a person who debugs systems: a fixed side bar, one working column and a timeline drawn with the real dates of each project.

## Color

| Token | Value | Use |
|---|---|---|
| `--ink` | `#0d0d0d` | Text, side bar, timeline bars, buttons |
| `--paper` | `#f3f3f0` | Background of every page |
| `--muted` | `#52524d` | Secondary text on paper |
| `--yellow` | `#ffd93d` | What is selected or under the pointer, and the portrait |

Yellow never fills a section. Contrast: ink on yellow 14:1, muted on paper 7:1.

## Type

- **Space Grotesk** 400 and 700 for everything, **Archivo Black** only for the name in the side bar. Both are self-hosted by Astro at build time.
- Four sizes: `--text-display`, `--text-title`, `--text-lead`, `--text-base`. Do not add a fifth.

## Layout

- From 60rem the side bar stays fixed on the left with the portrait and the navigation. Below that it becomes a compact block at the top, with every link visible and no menu button.
- No heroes, color bands or closing calls to action. Contact lives in the footer and on its own page.
- No dividers, frames, shadows or rounded corners.

## Timeline

`src/components/work-timeline.astro` draws one row per project and one column per month. `src/i18n/timeline.ts` reads the positions from the written periods in `src/data/professional.ts`, so chart and text cannot disagree; an unreadable period fails the build.

Each row is a radio button: arrow keys work and there is no script for the selection. The detail opens in a side panel from 72rem and under the row below that.

## Filters

`src/scripts/filter.ts` filters any `[data-filterable]` list and keeps one visible project open. Without JavaScript the filters are hidden and the full list stays visible.

## Motion

Only as an answer to an action, 150 ms: hover and selected colors, the detail of a chosen project and the cross-fade between pages. Nothing moves on load, on scroll or on a timer. `prefers-reduced-motion` turns it off.

## Copy

Say what was built and for whom. No slogans, no numbered labels, no em dashes. Never publish private code, client names that are not already public or metrics without a source.
