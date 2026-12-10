import { useMemo } from 'react';
import type { Item } from '../types';
import { CATEGORIES } from '../lib/constants';

/** Reports created per day (stacked Lost / Found) over the last N days — real data only. */
export function ActivityChart({ items, days = 14 }: { items: Item[]; days?: number }) {
  const { buckets, lost, found } = useMemo(() => {
    const out: { start: number; label: string; lost: number; found: number }[] = [];
    for (let i = days - 1; i >= 0; i--) {
      const d = new Date();
      d.setHours(0, 0, 0, 0);
      d.setDate(d.getDate() - i);
      out.push({ start: d.getTime(), label: d.toLocaleDateString(undefined, { day: 'numeric', month: 'short' }), lost: 0, found: 0 });
    }
    let lostTotal = 0;
    let foundTotal = 0;
    for (const it of items) {
      const t = new Date(it.created);
      t.setHours(0, 0, 0, 0);
      const b = out.find((x) => x.start === t.getTime());
      if (!b) continue;
      if (it.kind === 'Lost') {
        b.lost++;
        lostTotal++;
      } else {
        b.found++;
        foundTotal++;
      }
    }
    return { buckets: out, lost: lostTotal, found: foundTotal };
  }, [items, days]);

  const max = Math.max(1, ...buckets.map((b) => b.lost + b.found));
  return (
    <div>
      <div className="legend">
        <span>
          <i className="dot dot-lost" /> Lost ({lost})
        </span>
        <span>
          <i className="dot dot-found" /> Found ({found})
        </span>
      </div>
      <div className="bars" role="img" aria-label={`Reports per day over the last ${days} days: ${lost} lost and ${found} found.`}>
        {buckets.map((b, i) => {
          const total = b.lost + b.found;
          return (
            <div className="bar-slot" key={b.start} title={`${b.label}: ${b.lost} lost, ${b.found} found`}>
              <div className={total ? 'bar-stack' : 'bar-stack bar-empty'} style={{ height: total ? `${(total / max) * 100}%` : undefined }}>
                {b.found > 0 && <span className="seg seg-found" style={{ flex: b.found }} />}
                {b.lost > 0 && <span className="seg seg-lost" style={{ flex: b.lost }} />}
              </div>
              <small aria-hidden="true">{i % 3 === 0 ? b.label : ''}</small>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function CategoryBars({ items }: { items: Item[] }) {
  const rows = CATEGORIES.map((c) => ({ ...c, count: items.filter((i) => i.category === c.name).length }))
    .filter((r) => r.count > 0)
    .sort((a, b) => b.count - a.count);
  const max = Math.max(1, ...rows.map((r) => r.count));
  if (!rows.length) return <p className="muted-text">Category breakdown appears once reports are added.</p>;
  return (
    <ul className="cat-bars">
      {rows.map((r) => (
        <li key={r.name}>
          <span className="cat-name">
            <r.icon size={15} aria-hidden="true" />
            {r.name}
          </span>
          <span className="cat-track" aria-hidden="true">
            <span style={{ width: `${(r.count / max) * 100}%` }} />
          </span>
          <b>{r.count}</b>
        </li>
      ))}
    </ul>
  );
}
