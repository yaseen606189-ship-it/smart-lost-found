import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';
import { usePageTitle } from '../lib/hooks';
import EmptyState from '../components/ui/EmptyState';

export default function NotFound({ inApp }: { inApp?: boolean }) {
  usePageTitle('Page not found');
  const body = (
    <EmptyState
      icon={<Compass size={26} />}
      title="Page not found"
      text="The page you are looking for doesn’t exist or may have moved."
      action={
        <Link to={inApp ? '/app' : '/'} className="btn btn-primary">
          {inApp ? 'Back to dashboard' : 'Back to home'}
        </Link>
      }
    />
  );
  return inApp ? <div className="content">{body}</div> : <div className="container" style={{ padding: '96px 20px' }}>{body}</div>;
}
