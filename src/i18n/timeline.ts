// Turns the written periods of src/data/professional.ts ("Aug – Sep 2025",
// "Apr 2025; Jul – Oct 2025", "Jul 2026 – Present") into month positions, so the
// home chart always draws the same dates the text shows.
import { EMPLOYERS, PROFESSIONAL_PROJECTS } from '../data/professional';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** Grid columns: 1 is January of the first year; `end` is exclusive. */
export type Span = { start: number; end: number };

const now = new Date();
const periods = [...EMPLOYERS, ...PROFESSIONAL_PROJECTS].map((item) => item.period ?? '');
export const FIRST_YEAR = Math.min(...periods.join(' ').match(/\d{4}/g)!.map(Number));
export const LAST_YEAR = now.getFullYear();
export const MONTH_COUNT = (LAST_YEAR - FIRST_YEAR + 1) * 12;

function parsePoint(text: string, fallbackYear?: string): number {
  if (text === 'Present') return (LAST_YEAR - FIRST_YEAR) * 12 + now.getMonth() + 1;
  const [name, year = fallbackYear] = text.split(' ');
  const month = MONTHS.indexOf(name);
  if (month < 0 || !year) throw new Error(`Unreadable period: "${text}"`);
  return (Number(year) - FIRST_YEAR) * 12 + month + 1;
}

export function parsePeriod(period: string): Span[] {
  return period.split('; ').map((range) => {
    const [from, to = from] = range.split(' – ');
    return { start: parsePoint(from, to.split(' ')[1]), end: parsePoint(to) + 1 };
  });
}
