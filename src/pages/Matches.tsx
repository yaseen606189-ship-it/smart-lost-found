import { Link } from 'react-router-dom';
import { ShieldCheck, Sparkles } from 'lucide-react';
import { usePageTitle } from '../lib/hooks';
import { useStore } from '../store/AppStore';
import { findMatches } from '../lib/matching';
import PageHeader from '../components/ui/PageHeader';
import Banner from '../components/ui/Banner';
import EmptyState from '../components/ui/EmptyState';
import ItemCard from '../components/ItemCard';

export default function Matches() {
  usePageTitle('Potential matches');
  const { items } = useStore();
  const lost = items.filter((i) => i.kind === 'Lost' && i.status !== 'Returned');
  const groups = lost.map((item) => ({ item, matches: findMatches(item, items, 3) })).filter((g) => g.matches.length);

  return (
    <div className="content">
      <PageHeader eyebrow="Smart suggestions" title="Potential matches" subtitle="Found items that look similar to your open lost reports." />
      <Banner icon={<ShieldCheck size={18} />}>
        Matches are suggestions, not proof of ownership. Scores compare category, brand, color, title and description words, location and dates. Image recognition is not used.
      </Banner>

      {groups.length ? (
        groups.map(({ item, matches }) => (
          <section className="match-group" key={item.id}>
            <div className="section-row">
              <h2>
                Matches for <Link to={`/app/items/${item.id}`}>{item.title}</Link>
              </h2>
              <span className="pill">
                <Sparkles size={14} aria-hidden="true" /> {matches.length} suggestion{matches.length === 1 ? '' : 's'}
              </span>
            </div>
            <div className="cards cards-3">
              {matches.map((m) => (
                <ItemCard key={m.item.id} item={m.item} note={`${m.score}% similar · ${m.reasons.join(', ')}`} />
              ))}
            </div>
          </section>
        ))
      ) : (
        <EmptyState
          icon={<Sparkles size={26} />}
          title="No potential matches yet"
          text={lost.length ? 'No found item looks similar to your lost reports yet. New suggestions appear automatically.' : 'Report a lost item and any similar found items will be suggested here.'}
          action={
            <Link to={lost.length ? '/app/browse?kind=Found' : '/app/report/lost'} className="btn btn-primary">
              {lost.length ? 'Browse found items' : 'Report a lost item'}
            </Link>
          }
        />
      )}
    </div>
  );
}
