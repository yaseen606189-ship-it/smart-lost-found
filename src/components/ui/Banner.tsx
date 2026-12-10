import type { ReactNode } from 'react';
import { cx } from '../../lib/utils';

export default function Banner({ icon, children, tone = 'info' }: { icon: ReactNode; children: ReactNode; tone?: 'info' | 'warn' }) {
  return (
    <div className={cx('banner', tone === 'warn' && 'banner-warn')}>
      <span aria-hidden="true">{icon}</span>
      <div>{children}</div>
    </div>
  );
}
