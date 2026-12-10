import { Link } from 'react-router-dom';
import { Check, HeartHandshake, LockKeyhole } from 'lucide-react';
import { usePageTitle } from '../lib/hooks';
import { useStore } from '../store/AppStore';
import { cx, fmtDate, timeAgo } from '../lib/utils';
import PageHeader from '../components/ui/PageHeader';
import Banner from '../components/ui/Banner';
import EmptyState from '../components/ui/EmptyState';
import { StatusBadge } from '../components/ui/Badge';
import type { Item } from '../types';

function Tracker({ item }: { item: Item }) {
  const returned = item.status === 'Returned';
  const steps = [
    { label: 'Reported', done: true },
    { label: 'Claim submitted', done: !!item.claim || returned },
    { label: 'Returned', done: returned },
  ];
  return (
    <ol className="tracker" aria-label="Claim progress">
      {steps.map((s) => (
        <li key={s.label} className={cx(s.done && 'done')}>
          <span>{s.done ? <Check size={13} aria-hidden="true" /> : null}</span>
          {s.label}
        </li>
      ))}
    </ol>
  );
}

export default function Claims() {
  usePageTitle('Claims');
  const { items } = useStore();
  const tracked = items.filter((i) => i.status !== 'Open').sort((a, b) => (b.claim?.created ?? b.created) - (a.claim?.created ?? a.created));

  return (
    <div className="content">
      <PageHeader eyebrow="Safe hand-over" title="Claim tracking" subtitle="Follow items with a claim pending or marked as returned." />
      <Banner icon={<LockKeyhole size={18} />}>Prototype: claims are stored in this browser. Production claims must be kept private and reviewed by authorized staff.</Banner>

      {tracked.length ? (
        <div className="claim-list">
          {tracked.map((i) => (
            <article className="card claim-row" key={i.id}>
              <div className="claim-main">
                <div className="claim-title">
                  <h3>
                    <Link to={`/app/items/${i.id}`}>{i.title}</Link>
                  </h3>
                  <StatusBadge status={i.status} />
                </div>
                <small>
                  {i.kind} · {fmtDate(i.date)}
                  {i.claim ? ` · claim submitted ${timeAgo(i.claim.created)}` : ''}
                </small>
                <Tracker item={i} />
              </div>
              <Link to={`/app/items/${i.id}`} className="btn btn-secondary btn-sm">
                Details
              </Link>
            </article>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={<HeartHandshake size={26} />}
          title="No claims to track"
          text="When someone submits a claim, its progress appears here."
          action={
            <Link to="/app/browse" className="btn btn-primary">
              Browse items
            </Link>
          }
        />
      )}
    </div>
  );
}
