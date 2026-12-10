import { Link, useNavigate } from 'react-router-dom';
import { Bell, Check } from 'lucide-react';
import { usePageTitle } from '../lib/hooks';
import { useStore } from '../store/AppStore';
import { cx, timeAgo } from '../lib/utils';
import PageHeader from '../components/ui/PageHeader';
import EmptyState from '../components/ui/EmptyState';

export default function Notifications() {
  usePageTitle('Notifications');
  const { notices, unread, markNoticeRead, markAllNoticesRead } = useStore();
  const navigate = useNavigate();

  return (
    <div className="content narrow">
      <PageHeader
        eyebrow="Updates"
        title="Notifications"
        subtitle="Recent activity in your workspace."
        actions={
          <button type="button" className="btn btn-secondary" onClick={markAllNoticesRead} disabled={!unread}>
            <Check size={16} aria-hidden="true" /> Mark all read
          </button>
        }
      />
      {notices.length ? (
        <ul className="notices">
          {notices.map((n) => (
            <li key={n.id}>
              <button
                type="button"
                className={cx('notice', !n.read && 'unread')}
                onClick={() => {
                  markNoticeRead(n.id);
                  if (n.itemId) navigate(`/app/items/${n.itemId}`);
                }}
              >
                <span className="notice-icon">
                  <Bell size={16} aria-hidden="true" />
                </span>
                <span className="notice-text">
                  <b>{n.title}</b>
                  <small>{n.body}</small>
                  {n.created && <em>{timeAgo(n.created)}</em>}
                </span>
                {!n.read && <i className="unread-dot" aria-label="Unread" />}
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState
          icon={<Bell size={26} />}
          title="You’re all caught up"
          text="Updates appear here as you add reports and submit claims."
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
