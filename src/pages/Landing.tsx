import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Clock3, FilePlus2, HeartHandshake, Package, Search, ShieldCheck, Sparkles } from 'lucide-react';
import { CATEGORIES } from '../lib/constants';
import { usePageTitle } from '../lib/hooks';
import { useStore } from '../store/AppStore';
import ItemCard from '../components/ItemCard';
import EmptyState from '../components/ui/EmptyState';

const STEPS = [
  { icon: FilePlus2, title: 'Report it', text: 'Describe what you lost or found with a category, approximate location, date and an optional photo.' },
  { icon: Sparkles, title: 'Review matches', text: 'Transparent suggestions compare category, brand, color, wording and dates to surface likely matches.' },
  { icon: ShieldCheck, title: 'Verify & return', text: 'Owners describe a private detail, then hand-over happens safely through a campus office or public place.' },
];

export default function Landing() {
  usePageTitle();
  const { items } = useStore();
  const recovered = items.filter((i) => i.status === 'Returned').length;
  const pending = items.filter((i) => i.status === 'Claim pending').length;
  const latest = [...items].sort((a, b) => b.created - a.created).slice(0, 4);

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="pill">
              <Sparkles size={14} aria-hidden="true" /> Thal University community portal
            </span>
            <h1>
              Lost Something? <span>Let’s Find It.</span>
            </h1>
            <p>Students and staff of Thal University can report lost belongings, browse what has been found, and reconnect items with their owners — safely and privately.</p>
            <div className="hero-cta">
              <Link to="/app/report/lost" className="btn btn-primary btn-lg">
                Report Lost Item <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link to="/app/browse?kind=Found" className="btn btn-secondary btn-lg">
                Browse Found Items
              </Link>
            </div>
            <ul className="hero-points">
              <li>
                <CheckCircle2 size={16} aria-hidden="true" /> Privacy-first reports
              </li>
              <li>
                <CheckCircle2 size={16} aria-hidden="true" /> Smart match suggestions
              </li>
              <li>
                <CheckCircle2 size={16} aria-hidden="true" /> Safe hand-over guidance
              </li>
            </ul>
          </div>
          <div className="hero-visual">
            <img src="/campus.jpg" alt="Thal University campus building with students walking" width={1200} height={675} fetchPriority="high" />
            <div className="float-chip chip-a">
              <ShieldCheck size={18} aria-hidden="true" />
              <div>
                <b>Privacy first</b>
                <small>Keep one detail private</small>
              </div>
            </div>
            <div className="float-chip chip-b">
              <Search size={18} aria-hidden="true" />
              <div>
                <b>Thal University</b>
                <small>Bhakkar Campus</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="band" aria-label="Campus statistics">
        <div className="container">
          <div className="band-grid">
            <div>
              <Package size={22} aria-hidden="true" />
              <strong>{items.length}</strong>
              <span>Items reported</span>
            </div>
            <div>
              <CheckCircle2 size={22} aria-hidden="true" />
              <strong>{recovered}</strong>
              <span>Items recovered</span>
            </div>
            <div>
              <Clock3 size={22} aria-hidden="true" />
              <strong>{pending}</strong>
              <span>Claims in progress</span>
            </div>
          </div>
          <p className="band-note">Live counts from reports saved in this browser. Campus-wide totals arrive once the shared backend is connected.</p>
        </div>
      </section>

      <section id="how" className="section">
        <div className="container">
          <div className="section-head center">
            <div className="eyebrow">How it works</div>
            <h2>From missing to found in three steps</h2>
            <p>A simple, transparent process that protects everyone’s belongings and privacy.</p>
          </div>
          <div className="steps">
            {STEPS.map((s, i) => (
              <div className="step card" key={s.title}>
                <span className="step-num">{i + 1}</span>
                <div className="step-icon">
                  <s.icon size={22} aria-hidden="true" />
                </div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="recent" className="section section-alt">
        <div className="container">
          <div className="section-head row">
            <div>
              <div className="eyebrow">Latest reports</div>
              <h2>Recently reported items</h2>
            </div>
            <Link to="/app/browse" className="link-arrow">
              View all <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
          {latest.length ? (
            <div className="cards cards-4">
              {latest.map((i) => (
                <ItemCard key={i.id} item={i} />
              ))}
            </div>
          ) : (
            <EmptyState
              icon={<Package size={26} />}
              title="No reports yet"
              text="Be the first to add a lost or found item. It only takes a minute."
              action={
                <Link to="/app/report/lost" className="btn btn-primary">
                  Create a report
                </Link>
              }
            />
          )}
        </div>
      </section>

      <section id="categories" className="section">
        <div className="container">
          <div className="section-head center">
            <div className="eyebrow">Categories</div>
            <h2>Browse by category</h2>
            <p>Jump straight to the kind of item you are looking for.</p>
          </div>
          <div className="cat-grid">
            {CATEGORIES.map(({ name, icon: Icon }) => {
              const count = items.filter((i) => i.category === name).length;
              return (
                <Link key={name} to={`/app/browse?category=${encodeURIComponent(name)}`} className="cat-tile card">
                  <span className="cat-icon">
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <b>{name}</b>
                  <small>
                    {count} report{count === 1 ? '' : 's'}
                  </small>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section cta-section">
        <div className="container">
          <div className="cta">
            <div>
              <h2>Found something on campus?</h2>
              <p>Help someone get their belongings back. Report it and keep it safe until the owner is verified.</p>
            </div>
            <div className="hero-cta">
              <Link to="/app/report/found" className="btn btn-white btn-lg">
                <HeartHandshake size={18} aria-hidden="true" /> Report found item
              </Link>
              <Link to="/app" className="btn btn-outline-light btn-lg">
                Open dashboard
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
