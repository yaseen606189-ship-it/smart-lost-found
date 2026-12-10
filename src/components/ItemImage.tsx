import { useState } from 'react';
import type { Item } from '../types';
import { categoryIcon } from '../lib/constants';
import { cx } from '../lib/utils';

/** Item photo with a skeleton shimmer while the image decodes, and a category icon fallback. */
export default function ItemImage({ item, className }: { item: Item; className?: string }) {
  const [loaded, setLoaded] = useState(false);
  const Icon = categoryIcon(item.category);

  if (!item.image) {
    return (
      <div className={cx('img-fallback', className)}>
        <Icon size={30} aria-hidden="true" />
        <span>No photo</span>
      </div>
    );
  }
  return (
    <div className={cx('img-wrap', !loaded && 'is-loading', className)}>
      <img
        src={item.image}
        alt={`Photo of ${item.title}`}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        ref={(el) => {
          if (el?.complete && !loaded) setLoaded(true);
        }}
      />
    </div>
  );
}
