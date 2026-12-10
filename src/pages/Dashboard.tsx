import { Link } from 'react-router-dom';
import { ArrowRight, Bell, CheckCircle2, Clock3, Eye, HeartHandshake, Package, Plus, Search } from 'lucide-react';
import { usePageTitle } from '../lib/hooks';
import { useStore } from '../store/AppStore';
import { timeAgo } from '../lib/utils';
import PageHeader from '../components/ui/PageHeader';
import StatCard from '../components/ui/StatCard';
import ItemCard from '../components/ItemCard';
import EmptyState from '../components/ui/EmptyState';
import { ActivityChart, CategoryBars } from '../components/Charts';

export default function Dashboard() {
  usePageTitle('Dashboard');
  const { items, notices, recent } = useStore();
  const lost = items.filter((i) => i.kind === 'Lost').length;
  const found = items.filter((i) => i.kind === 'Found').length;
  const returned = items.filter((i) => i.status === 'Returned').length;
  const pending = items.filter((i) => i.status === 'Claim pending').length;
  const latest = [...items].sort((a, b) => b.created - a.created).slice(0, 3);
  const viewed = recent.map((id) => items.find((i) => i.id === id)).filter((i): i is NonNullable<typeof i> => !!i).slice(0, 4);

  return (
    <div className="content">
      <PageHeader
        eyebrow="Overview"
        title="Dashboard"
        subtitle="A snapshot of lost and found activity in your workspace."
        actions={
          <>
            <Link to="/app/report/found" className="btn btn-secondary">
              <HeartHandshake size={16} aria-hidden="true" /> Report found
            </Link>
            <Link to="/app/report/lost" className="btn btn-primary">
              <Search size={16} aria-hidden="true" /> Report lost
            </Link>
          </>
        }
      />

      <div className="stats">
        <StatCard icon={Search} label="Total lost items" value={lost} tone="blue" hint="Reported as lost" />
        <StatCard icon={Package} label="Total found items" value={found} tone="cyan" hint="Reported as found" />
        <StatCard icon={CheckCircle2} label="Recovered items" value={returned} tone="green" hint="Marked returned" />
        <StatCard icon={Clock3} label="Pending claims" value={pending} tone="amber" hint="Awaiting hand-over" />
      </div>

      <div className="grid-2-1">
        <section className="card panel">
          <div className="panel-head">
            <div>
              <h2>Report activity</h2>
              <p>New reports per day, last 14 days</p>
            </div>
          </div>
          <ActivityChart items={items} />
        </section>
        <section className="card panel">
          <div className="panel-head">
            <div>
              <h2>By category</h2>
              <p>All reports</p>
            </div>
          </div>
          <CategoryBars items={items} />
        </section>
      </div>

      <div className="grid-2-1">
        <section>
          <div className="section-row">
            <h2>Recent lost &amp; found items</h2>
            <Link to="/app/browse" className="link-arrow">
              View all <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
          {latest.length ? (
            <div className="cards cards-3">
              {latest.map((i) => (
                <ItemCard key={i.id} item={i} />
              ))}
            </div>
          ) : (
            <EmptyState
              icon={<Package size={26} />}
              title="Your campus board starts here"
              text="No reports yet. Create the first report to see activity, charts and matches."
              action={
                <Link to="/app/report/lost" className="btn btn-primary">
                  <Plus size={16} aria-hidden="true" /> Create first report
                </Link>
              }
            />
          )}
        </section>
        <aside className="side-stack">
          <section className="card panel">
            <div className="panel-head">
              <h2>Recent activity</h2>
              <Link to="/app/notifications" className="link-arrow">
                All
              </Link>
            </div>
            {notices.length ? (
              <ul className="activity">
                {notices.slice(0, 5).map((n) => (
                  <li key={n.id}>
                    <span className={n.read ? 'act-icon' : 'act-icon unread'}>
                      <Bell size={14} aria-hidden="true" />
                    </span>
                    <div>
                      {n.itemId ? <Link to={`/app/items/${n.itemId}`}>{n.title}</Link> : <b>{n.title}</b>}
                      <small>{n.body}</small>
                      {n.created && <em>{timeAgo(n.created)}</em>}
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="muted-text">Updates will appear here as reports and claims change.</p>
            )}
          </section>
          <section className="card panel">
            <div className="panel-head">
              <h2>Recently viewed</h2>
            </div>
            {viewed.length ? (
              <ul className="viewed">
                {viewed.map((i) => (
                  <li key={i.id}>
                    <Eye size={14} aria-hidden="true" />
                    <Link to={`/app/items/${i.id}`}>{i.title}</Link>
                    <small>{i.kind}</small>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="muted-text">Items you open will be listed here for quick access.</p>
            )}
          </section>
        </aside>
      </div>
    </div>
  );
}
