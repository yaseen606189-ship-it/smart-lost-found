import { Link, useNavigate } from 'react-router-dom';
import { ClipboardList, LockKeyhole, Plus, Trash2 } from 'lucide-react';
import { usePageTitle } from '../lib/hooks';
import { useStore } from '../store/AppStore';
import { useConfirm } from '../store/Confirm';
import { useToast } from '../store/Toast';
import { fmtDate } from '../lib/utils';
import PageHeader from '../components/ui/PageHeader';
import Banner from '../components/ui/Banner';
import EmptyState from '../components/ui/EmptyState';
import ItemImage from '../components/ItemImage';
import { KindBadge, StatusBadge } from '../components/ui/Badge';

export default function MyReports() {
  usePageTitle('My reports');
  const { items, deleteItem } = useStore();
  const confirm = useConfirm();
  const toast = useToast();
  const navigate = useNavigate();
  const sorted = [...items].sort((a, b) => b.created - a.created);

  const remove = async (id: string, title: string) => {
    if (await confirm({ title: 'Delete this report?', message: `“${title}” will be permanently removed from this browser.`, confirmLabel: 'Delete report', danger: true })) {
      deleteItem(id);
      toast.success('Report deleted.');
    }
  };

  return (
    <div className="content">
      <PageHeader
        eyebrow="Your activity"
        title="My reports"
        subtitle="Reports saved in this browser workspace."
        actions={
          <Link to="/app/report/lost" className="btn btn-primary">
            <Plus size={16} aria-hidden="true" /> New report
          </Link>
        }
      />
      <Banner icon={<LockKeyhole size={18} />}>Prototype: reports are not shared across users or devices yet.</Banner>

      {sorted.length ? (
        <div className="card table-card">
          <table className="table">
            <thead>
              <tr>
                <th scope="col">Item</th>
                <th scope="col">Type</th>
                <th scope="col">Date</th>
                <th scope="col">Status</th>
                <th scope="col">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {sorted.map((i) => (
                <tr key={i.id}>
                  <td data-label="Item">
                    <div className="row-item">
                      <ItemImage item={i} className="thumb" />
                      <div>
                        <Link to={`/app/items/${i.id}`} className="row-title">
                          {i.title}
                        </Link>
                        <small>
                          {i.category} · {i.location}
                        </small>
                      </div>
                    </div>
                  </td>
                  <td data-label="Type">
                    <KindBadge kind={i.kind} />
                  </td>
                  <td data-label="Date">{fmtDate(i.date)}</td>
                  <td data-label="Status">
                    <StatusBadge status={i.status} />
                  </td>
                  <td className="row-actions">
                    <button type="button" className="btn btn-secondary btn-sm" onClick={() => navigate(`/app/items/${i.id}`)}>
                      View
                    </button>
                    <button type="button" className="icon-btn danger" onClick={() => remove(i.id, i.title)} aria-label={`Delete ${i.title}`}>
                      <Trash2 size={16} aria-hidden="true" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <EmptyState
          icon={<ClipboardList size={26} />}
          title="No reports yet"
          text="Your reports will appear here when you add them."
          action={
            <Link to="/app/report/lost" className="btn btn-primary">
              Create a report
            </Link>
          }
        />
      )}
    </div>
  );
}
