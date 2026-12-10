import { PackageSearch } from 'lucide-react';
import { cx } from '../lib/utils';

export default function Logo({ light }: { light?: boolean }) {
  return (
    <span className={cx('logo', light && 'logo-light')}>
      <span className="logo-mark">
        <PackageSearch size={20} aria-hidden="true" />
      </span>
      <span className="logo-text">
        <b>Smart Lost &amp; Found</b>
        <small>Thal University</small>
      </span>
    </span>
  );
}
