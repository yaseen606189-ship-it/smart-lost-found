import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Plus, Search, SearchX, X } from 'lucide-react';
import { CATEGORIES, STATUSES } from '../lib/constants';
import { usePageTitle } from '../lib/hooks';
import { useStore } from '../store/AppStore';
import { cx } from '../lib/utils';
import PageHeader from '../components/ui/PageHeader';
import ItemCard from '../components/ItemCard';
import EmptyState from '../components/ui/EmptyState';

const PAGE_SIZE = 12;
const SORTS = ['Newest first', 'Oldest first', 'Title A–Z'] as const;

export default function Browse() {
  usePageTitle('Browse items');
  const { items } = useStore();
  const [params, setParams] = useSearchParams();
  const q = params.get('q') ?? '';
  const kind = params.get('kind') ?? 'All';
  const category = params.get('category') ?? 'All';
  const status = params.get('status') ?? 'All';
  const sort = params.get('sort') ?? SORTS[0];
  const [limit, setLimit] = useState(PAGE_SIZE);

  useEffect(() => setLimit(PAGE_SIZE), [q, kind, category, status, sort]);

  const set = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (!value || value === 'All' || (key === 'sort' && value === SORTS[0])) next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true });
  };

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    const list = items.filter(
      (i) =>
        (!term || [i.title, i.description, i.category, i.location, i.color, i.brand].some((s) => s.toLowerCase().includes(term))) &&
        (kind === 'All' || i.kind === kind) &&
        (category === 'All' || i.category === category) &&
        (status === 'All' || i.status === status),
    );
    return list.sort((a, b) => (sort === 'Oldest first' ? a.created - b.created : sort === 'Title A–Z' ? a.title.localeCompare(b.title) : b.created - a.created));
  }, [items, q, kind, category, status, sort]);

  const filtered = q || kind !== 'All' || category !== 'All' || status !== 'All';
  const clear = () => setParams(new URLSearchParams(), { replace: true });

  return (
    <div className="content">
      <PageHeader
        eyebrow="Discover"
        title="Browse items"
        subtitle="Search reports and narrow the list to what matters."
        actions={
          <Link to="/app/report/lost" className="btn btn-primary">
            <Plus size={16} aria-hidden="true" /> New report
          </Link>
        }
      />

      <div className="card filter-panel">
        <div className="search-field">
          <Search size={18} aria-hidden="true" />
          <input type="search" value={q} onChange={(e) => set('q', e.target.value)} placeholder="Search title, description, color, brand, location…" aria-label="Search items" />
        </div>
        <div className="filter-row">
          <div className="segmented" role="group" aria-label="Filter by type">
            {['All', 'Lost', 'Found'].map((k) => (
              <button key={k} type="button" className={cx(kind === k && 'on')} aria-pressed={kind === k} onClick={() => set('kind', k)}>
                {k === 'All' ? 'All items' : k}
              </button>
            ))}
          </div>
          <label className="select">
            <span className="sr-only">Category</span>
            <select value={category} onChange={(e) => set('category', e.target.value)}>
              <option value="All">All categories</option>
              {CATEGORIES.map((c) => (
                <option key={c.name}>{c.name}</option>
              ))}
            </select>
          </label>
          <label className="select">
            <span className="sr-only">Status</span>
            <select value={status} onChange={(e) => set('status', e.target.value)}>
              <option value="All">Any status</option>
              {STATUSES.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
          <label className="select">
            <span className="sr-only">Sort by</span>
            <select value={sort} onChange={(e) => set('sort', e.target.value)}>
              {SORTS.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
          {filtered && (
            <button type="button" className="link-btn" onClick={clear}>
              <X size={14} aria-hidden="true" /> Clear all
            </button>
          )}
        </div>
      </div>

      <div className="result-meta" aria-live="polite">
        <b>
          {results.length} report{results.length === 1 ? '' : 's'}
        </b>
        <span>Public-safe details only</span>
      </div>

      {results.length ? (
        <>
          <div className="cards">
            {results.slice(0, limit).map((i) => (
              <ItemCard key={i.id} item={i} />
            ))}
          </div>
          {results.length > limit && (
            <div className="load-more">
              <button type="button" className="btn btn-secondary" onClick={() => setLimit((l) => l + PAGE_SIZE)}>
                Load more ({results.length - limit} remaining)
              </button>
            </div>
          )}
        </>
      ) : (
        <EmptyState
          icon={<SearchX size={26} />}
          title={items.length ? 'No matching reports' : 'Nothing has been reported yet'}
          text={items.length ? 'Try another keyword or clear some filters.' : 'Reports you create will be listed here.'}
          action={
            filtered ? (
              <button type="button" className="btn btn-secondary" onClick={clear}>
                Clear filters
              </button>
            ) : (
              <Link to="/app/report/lost" className="btn btn-primary">
                Create a report
              </Link>
            )
          }
        />
      )}
    </div>
  );
}
