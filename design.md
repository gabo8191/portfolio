# Design

The site shows two things first: who Gabriel is and what he has worked on. Everything else is secondary.

## Color

| Token | Value | Use |
|---|---|---|
| `--yellow` | `#ffd93d` | First screen, selected filter, open row |
| `--ink` | `#0d0d0d` | Text, header, work log background, buttons |
| `--paper` | `#fffdf5` | Reading background, text on ink |
| `--muted` | `#45443f` | Secondary text on paper |
| `--pink` | `#ff6fb5` | Contact only: home closing and contact page |

Contrast: ink on yellow 14:1, ink on pink 7.6:1, muted on paper 9:1.

## Type

- **Archivo Black** for names and headings, **Space Grotesk** 400 and 700 for everything else. Both are self-hosted by Astro at build time.
- Four sizes: `--text-display`, `--text-title`, `--text-lead`, `--text-base`. Do not add a fifth.

## Layout

- Full-bleed color fields separate sections. No dividers, frames, offset shadows or rounded labels.
- The home page opens with the name and the pixel art portrait standing on the work log.
- The work log is a dense list: project, employer, dates. A row opens in place with `<details>`.
- `.split` puts the name on the left and the detail on the right. It is used by every reading page.

## Filters

`src/scripts/filter.ts` filters any `[data-filterable]` list. Without JavaScript the filters are hidden and the full list stays visible.

## Motion

Only as an answer to an action, 150 ms: hover and selected colors, and the cross-fade between pages. Nothing moves on load, on scroll or on a timer. `prefers-reduced-motion` turns it off.

## Copy

Say what was built and for whom. No slogans, no numbered labels, no em dashes. Never publish private code, client names that are not already public or metrics without a source.
