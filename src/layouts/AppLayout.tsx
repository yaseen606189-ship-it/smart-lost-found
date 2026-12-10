import { Suspense, useEffect, useState, type FormEvent } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, Bell, ChevronDown, ClipboardList, Compass, GraduationCap, HeartHandshake, LayoutDashboard, Menu, Plus, Search, ShieldCheck, Sparkles, X } from 'lucide-react';
import Logo from '../components/Logo';
import { PageLoader } from '../components/ui/Skeleton';
import { useStore } from '../store/AppStore';
import { cx } from '../lib/utils';

const NAV = [
  { to: '/app', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/app/browse', label: 'Browse items', icon: Compass },
  { to: '/app/my-reports', label: 'My reports', icon: ClipboardList },
  { to: '/app/matches', label: 'Potential matches', icon: Sparkles },
  { to: '/app/claims', label: 'Claims', icon: HeartHandshake },
  { to: '/app/notifications', label: 'Notifications', icon: Bell },
  { to: '/app/safety', label: 'Safety & privacy', icon: ShieldCheck },
];

export default function AppLayout() {
  const { unread } = useStore();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const { pathname } = useLocation();
  const navigate = useNavigate();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const onSearch = (e: FormEvent) => {
    e.preventDefault();
    navigate(`/app/browse${q.trim() ? `?q=${encodeURIComponent(q.trim())}` : ''}`);
  };

  return (
    <div className="shell">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <aside id="sidebar" className={cx('sidebar', open && 'open')} aria-label="Primary">
        <div className="sidebar-top">
          <Link to="/" aria-label="Smart Lost & Found home">
            <Logo light />
          </Link>
          <button type="button" className="icon-btn sidebar-close" onClick={() => setOpen(false)} aria-label="Close menu">
            <X size={18} aria-hidden="true" />
          </button>
        </div>
        <div className="campus-chip">
          <GraduationCap size={18} aria-hidden="true" />
          <div>
            <b>Thal University</b>
            <small>Bhakkar Campus</small>
          </div>
          <ChevronDown size={15} aria-hidden="true" />
        </div>
        <nav className="nav" aria-label="Main">
          <span className="nav-label">Workspace</span>
          {NAV.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} className={({ isActive }) => cx('nav-link', isActive && 'active')}>
              <Icon size={18} aria-hidden="true" />
              {label}
              {to === '/app/notifications' && unread > 0 && <i className="count" aria-label={`${unread} unread`}>{unread}</i>}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="tip">
            <ShieldCheck size={20} aria-hidden="true" />
            <b>Keep your items safe</b>
            <p>Keep unique identifiers and personal contact details out of public reports.</p>
            <Link to="/app/safety">
              Safety guidelines <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
          <div className="user-chip">
            <div className="avatar" aria-hidden="true">
              TU
            </div>
            <div>
              <b>Campus guest</b>
              <small>Prototype workspace</small>
            </div>
          </div>
        </div>
      </aside>
      {open && <button type="button" className="scrim" aria-label="Close menu" onClick={() => setOpen(false)} />}

      <div className="main-col">
        <header className="topbar">
          <button type="button" className="icon-btn menu-btn" onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open} aria-controls="sidebar">
            <Menu size={20} aria-hidden="true" />
          </button>
          <form className="topsearch" onSubmit={onSearch} role="search">
            <Search size={16} aria-hidden="true" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search lost and found items…" aria-label="Search items" />
          </form>
          <div className="top-actions">
            <Link to="/app/report/lost" className="btn btn-primary btn-sm" aria-label="Report item">
              <Plus size={15} aria-hidden="true" />
              <span className="hide-sm">Report item</span>
            </Link>
            <Link to="/app/notifications" className="icon-btn bell" aria-label={unread ? `Notifications, ${unread} unread` : 'Notifications'}>
              <Bell size={19} aria-hidden="true" />
              {unread > 0 && <em />}
            </Link>
            <div className="avatar" aria-hidden="true">
              TU
            </div>
          </div>
        </header>
        <main id="main" tabIndex={-1}>
          <Suspense fallback={<PageLoader />}>
            <Outlet />
          </Suspense>
        </main>
        <footer className="app-footer">
          <span>© 2026 Smart Lost &amp; Found · Thal University, Bhakkar</span>
          <span>Prototype · reports are stored in this browser</span>
        </footer>
      </div>
    </div>
  );
}
