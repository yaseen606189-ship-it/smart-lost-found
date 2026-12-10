import type { Kind, Status } from '../../types';
import { cx } from '../../lib/utils';

export function StatusBadge({ status }: { status: Status }) {
  const tone = status === 'Open' ? 'blue' : status === 'Returned' ? 'green' : 'amber';
  return <span className={cx('badge', `badge-${tone}`)}>{status}</span>;
}

export function KindBadge({ kind }: { kind: Kind }) {
  return <span className={cx('kind-badge', kind === 'Lost' ? 'kind-lost' : 'kind-found')}>{kind}</span>;
}
