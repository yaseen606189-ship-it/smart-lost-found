import { useEffect, useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Logo from '../components/Logo';

export default function PublicLayout() {
  const [open, setOpen] = useState(false);
  const { pathname, hash } = useLocation();
  useEffect(() => setOpen(false), [pathname, hash]);

  return (
    <div className="public">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="navbar">
        <div className="container navbar-inner">
          <Link to="/" aria-label="Smart Lost & Found home">
            <Logo />
          </Link>
          <nav className={open ? 'navlinks open' : 'navlinks'} aria-label="Main">
            <a href="#how">How it works</a>
            <a href="#categories">Categories</a>
            <a href="#recent">Recent items</a>
            <Link to="/app/safety">Safety</Link>
            <div className="navlinks-cta">
              <Link to="/app/browse" className="btn btn-ghost btn-sm">
                Browse items
              </Link>
              <Link to="/app/report/lost" className="btn btn-primary btn-sm">
                Report lost item
              </Link>
            </div>
          </nav>
          <button type="button" className="icon-btn nav-toggle" onClick={() => setOpen((v) => !v)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </header>
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <footer className="footer">
        <div className="container footer-grid">
          <div>
            <Logo light />
            <p>A privacy-first way for the Thal University community to report, search and recover lost belongings.</p>
            <small>Thal University · Bhakkar Campus</small>
          </div>
          <div>
            <b>Explore</b>
            <Link to="/app">Dashboard</Link>
            <Link to="/app/browse">Browse items</Link>
            <Link to="/app/matches">Potential matches</Link>
          </div>
          <div>
            <b>Report</b>
            <Link to="/app/report/lost">Report lost item</Link>
            <Link to="/app/report/found">Report found item</Link>
            <Link to="/app/safety">Safety &amp; privacy</Link>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© 2026 Smart Lost &amp; Found · Thal University</span>
          <span>Prototype · reports are stored in your browser until the secure backend is connected.</span>
        </div>
      </footer>
    </div>
  );
}
