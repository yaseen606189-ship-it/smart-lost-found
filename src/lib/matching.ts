import type { Item } from '../types';

export interface Match {
  item: Item;
  score: number;
  reasons: string[];
}

export const MIN_MATCH_SCORE = 40;

const STOP = new Set(['the', 'and', 'with', 'for', 'from', 'near', 'item', 'lost', 'found', 'this', 'that', 'was', 'are', 'has', 'have', 'you', 'your', 'small', 'large']);

const tokens = (s: string) =>
  Array.from(
    new Set(
      s
        .toLowerCase()
        .split(/[^a-z0-9]+/)
        .filter((t) => t.length > 2 && !STOP.has(t)),
    ),
  );

const same = (a: string, b: string) => !!a.trim() && a.trim().toLowerCase() === b.trim().toLowerCase();
const dayGap = (a: string, b: string) =>
  Math.abs(Math.round((Date.parse(a + 'T12:00:00') - Date.parse(b + 'T12:00:00')) / 86_400_000));

/** Transparent, rule-based similarity between two reports (0-100). Not identity verification. */
export function scorePair(a: Item, b: Item): { score: number; reasons: string[] } {
  let score = 0;
  const reasons: string[] = [];

  if (a.category === b.category) {
    score += 30;
    reasons.push('Same category');
  }
  if (same(a.brand, b.brand)) {
    score += 20;
    reasons.push('Same brand');
  }
  if (same(a.color, b.color)) {
    score += 15;
    reasons.push('Same color');
  }
  const bTitle = new Set(tokens(b.title));
  const titleShared = tokens(a.title).filter((t) => bTitle.has(t));
  if (titleShared.length) {
    score += Math.min(25, titleShared.length * 12);
    reasons.push('Similar title');
  }
  const bDesc = new Set(tokens(b.description));
  const descShared = tokens(a.description).filter((t) => bDesc.has(t));
  if (descShared.length >= 2) {
    score += Math.min(10, descShared.length * 3);
    reasons.push('Similar description');
  }
  const bLoc = new Set(tokens(b.location));
  if (tokens(a.location).some((t) => bLoc.has(t))) {
    score += 10;
    reasons.push('Nearby location');
  }
  if (a.date && b.date && dayGap(a.date, b.date) <= 7) {
    score += 5;
    reasons.push('Close dates');
  }
  return { score: Math.min(100, score), reasons };
}

export function findMatches(item: Item, all: Item[], limit = 3): Match[] {
  const opposite = item.kind === 'Lost' ? 'Found' : 'Lost';
  return all
    .filter((x) => x.kind === opposite && x.status !== 'Returned' && x.id !== item.id)
    .map((x) => ({ item: x, ...scorePair(item, x) }))
    .filter((m) => m.score >= MIN_MATCH_SCORE)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}
