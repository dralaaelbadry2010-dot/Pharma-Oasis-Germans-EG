import { Drug } from '../types';

/**
 * Picks the drug that should be featured ("drug of the day") for a given date.
 *
 * The previous implementation relied on a hardcoded `isFeaturedToday: true`
 * flag set on exactly one drug in the data file, which meant the same drug
 * was shown forever regardless of the actual date. This version rotates
 * deterministically through the full drug list based on the real calendar
 * date, while still honoring an explicit `dateFeatured` pin (an editor can
 * force a specific drug to appear on a specific date, e.g. to spotlight a
 * newly-added entry).
 */
export function getFeaturedDrug(drugs: Drug[], now: Date = new Date()): Drug | undefined {
  if (drugs.length === 0) return undefined;

  const todayStr = toDateKey(now);
  const pinned = drugs.find(d => d.dateFeatured === todayStr);
  if (pinned) return pinned;

  const dayIndex = Math.floor(now.getTime() / 86_400_000);
  const index = ((dayIndex % drugs.length) + drugs.length) % drugs.length;
  return drugs[index];
}

export function toDateKey(date: Date): string {
  return date.toISOString().slice(0, 10);
}
