import { Link } from 'react-router-dom';
import { CalendarDays, MapPin } from 'lucide-react';
import type { Item } from '../types';
import { fmtDate } from '../lib/utils';
import ItemImage from './ItemImage';
import { KindBadge, StatusBadge } from './ui/Badge';

export default function ItemCard({ item, note }: { item: Item; note?: string }) {
  return (
    <Link to={`/app/items/${item.id}`} className="card item-card">
      <div className="item-card-media">
        <ItemImage item={item} />
        <KindBadge kind={item.kind} />
      </div>
      <div className="item-card-body">
        <div className="item-card-top">
          <small>{item.category}</small>
          <StatusBadge status={item.status} />
        </div>
        <h3>{item.title}</h3>
        <p>{item.description}</p>
        {note && <div className="match-note">{note}</div>}
        <div className="item-card-foot">
          <span>
            <MapPin size={13} aria-hidden="true" />
            {item.location}
          </span>
          <span>
            <CalendarDays size={13} aria-hidden="true" />
            {fmtDate(item.date)}
          </span>
        </div>
      </div>
    </Link>
  );
}
