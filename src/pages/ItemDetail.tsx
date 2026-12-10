import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, CalendarDays, CheckCircle2, Clock3, HeartHandshake, MapPin, Palette, SearchX, ShieldCheck, Tag, Trash2, Undo2 } from 'lucide-react';
import { usePageTitle } from '../lib/hooks';
import { useStore } from '../store/AppStore';
import { useConfirm } from '../store/Confirm';
import { useToast } from '../store/Toast';
import { findMatches } from '../lib/matching';
import { fmtDate, timeAgo } from '../lib/utils';
import ItemImage from '../components/ItemImage';
import ItemCard from '../components/ItemCard';
import ClaimDialog from '../components/ClaimDialog';
import Banner from '../components/ui/Banner';
import EmptyState from '../components/ui/EmptyState';
import { KindBadge, StatusBadge } from '../components/ui/Badge';

export default function ItemDetail() {
  const { id = '' } = useParams();
  const navigate = useNavigate();
  const { getItem, items, trackView, deleteItem, markReturned, withdrawClaim } = useStore();
  const confirm = useConfirm();
  const toast = useToast();
  const [claimOpen, setClaimOpen] = useState(false);
  const item = getItem(id);
  usePageTitle(item?.title ?? 'Item not found');

  useEffect(() => {
    if (item) trackView(item.id);
  }, [item?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!item) {
    return (
      <div className="content">
        <EmptyState
          icon={<SearchX size={26} />}
          title="Report not found"
          text="This report may have been deleted, or it was saved in a different browser."
          action={
            <Link to="/app/browse" className="btn btn-primary">
              Browse items
            </Link>
          }
        />
      </div>
    );
  }

  const matches = findMatches(item, items);

  const onReturned = async () => {
    if (await confirm({ title: 'Mark as returned?', message: `“${item.title}” will be shown as returned to its owner.`, confirmLabel: 'Mark returned' })) {
      markReturned(item.id);
      toast.success('Marked as returned.');
    }
  };
  const onWithdraw = async () => {
    if (await confirm({ title: 'Withdraw this claim?', message: 'The claim details will be removed and the item will be open again.', confirmLabel: 'Withdraw claim', danger: true })) {
      withdrawClaim(item.id);
      toast.info('Claim withdrawn.');
    }
  };
  const onDelete = async () => {
    if (await confirm({ title: 'Delete this report?', message: 'This permanently removes the report from this browser. This cannot be undone.', confirmLabel: 'Delete report', danger: true })) {
      deleteItem(item.id);
      toast.success('Report deleted.');
      navigate('/app/browse');
    }
  };

  return (
    <div className="content">
      <Link to="/app/browse" className="back-link">
        <ArrowLeft size={15} aria-hidden="true" /> Back to items
      </Link>

      <div className="detail-grid">
        <div>
          <div className="card detail-media">
            <ItemImage item={item} className="detail-img" />
          </div>
          <section className="card panel">
            <h2>Description</h2>
            <p className="description">{item.description}</p>
            <div className="tags">
              {item.color && (
                <span>
                  <Palette size={13} aria-hidden="true" /> {item.color}
                </span>
              )}
              {item.brand && (
                <span>
                  <Tag size={13} aria-hidden="true" /> {item.brand}
                </span>
              )}
            </div>
          </section>
          <Banner icon={<ShieldCheck size={18} />}>Verify ownership privately. Never share passwords or full ID numbers, and arrange hand-over through a campus office or safe public place.</Banner>
        </div>

        <div className="detail-side">
          <section className="card panel">
            <div className="detail-badges">
              <KindBadge kind={item.kind} />
              <StatusBadge status={item.status} />
            </div>
            <h1>{item.title}</h1>
            <dl className="facts">
              <div>
                <dt>
                  <Tag size={14} aria-hidden="true" /> Category
                </dt>
                <dd>{item.category}</dd>
              </div>
              <div>
                <dt>
                  <MapPin size={14} aria-hidden="true" /> Location
                </dt>
                <dd>{item.location}</dd>
              </div>
              <div>
                <dt>
                  <CalendarDays size={14} aria-hidden="true" /> Date {item.kind.toLowerCase()}
                </dt>
                <dd>{fmtDate(item.date)}</dd>
              </div>
              <div>
                <dt>
                  <Clock3 size={14} aria-hidden="true" /> Reported
                </dt>
                <dd>{timeAgo(item.created)}</dd>
              </div>
            </dl>
          </section>

          {item.claim && (
            <section className="card panel claim-box">
              <h2>Claim details</h2>
              <p className="description">{item.claim.text}</p>
              <small>Submitted {timeAgo(item.claim.created)}</small>
            </section>
          )}

          <section className="card panel actions">
            {item.status === 'Open' && (
              <button type="button" className="btn btn-primary" onClick={() => setClaimOpen(true)}>
                <HeartHandshake size={16} aria-hidden="true" /> {item.kind === 'Found' ? 'Claim this item' : 'I found this item'}
              </button>
            )}
            {item.status === 'Claim pending' && (
              <button type="button" className="btn btn-secondary" onClick={onWithdraw}>
                <Undo2 size={16} aria-hidden="true" /> Withdraw claim
              </button>
            )}
            {item.status !== 'Returned' && (
              <button type="button" className="btn btn-secondary" onClick={onReturned}>
                <CheckCircle2 size={16} aria-hidden="true" /> Mark as returned
              </button>
            )}
            <button type="button" className="btn btn-danger-ghost" onClick={onDelete}>
              <Trash2 size={16} aria-hidden="true" /> Delete report
            </button>
          </section>
        </div>
      </div>

      <section className="matches-section">
        <div className="section-row">
          <h2>Potential matches</h2>
          <Link to="/app/matches" className="link-arrow">
            How matching works
          </Link>
        </div>
        {matches.length ? (
          <div className="cards cards-3">
            {matches.map((m) => (
              <ItemCard key={m.item.id} item={m.item} note={`${m.score}% similar · ${m.reasons.join(', ')}`} />
            ))}
          </div>
        ) : (
          <p className="muted-text">No similar {item.kind === 'Lost' ? 'found' : 'lost'} reports yet. Suggestions appear automatically as new reports are added.</p>
        )}
      </section>

      <ClaimDialog item={item} open={claimOpen} onClose={() => setClaimOpen(false)} />
    </div>
  );
}
