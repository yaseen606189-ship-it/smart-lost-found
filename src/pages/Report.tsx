import { useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { Loader2, LockKeyhole, Plus, Trash2, Upload } from 'lucide-react';
import { CATEGORIES } from '../lib/constants';
import { usePageTitle } from '../lib/hooks';
import { prepareImage } from '../lib/image';
import { cx, todayISO } from '../lib/utils';
import { useStore } from '../store/AppStore';
import { useToast } from '../store/Toast';
import type { Draft, Kind } from '../types';
import PageHeader from '../components/ui/PageHeader';
import Banner from '../components/ui/Banner';

const blank = (): Draft => ({ title: '', category: 'Electronics', location: '', date: todayISO(), description: '', color: '', brand: '' });
type Errors = Partial<Record<keyof Draft, string>>;

function validate(d: Draft): Errors {
  const e: Errors = {};
  if (d.title.trim().length < 3) e.title = 'Enter an item name of at least 3 characters.';
  if (!d.location.trim()) e.location = 'Add an approximate location, such as a building or area.';
  if (!d.date) e.date = 'Choose the date.';
  else if (d.date > todayISO()) e.date = 'The date cannot be in the future.';
  if (d.description.trim().length < 10) e.description = 'Describe the item in at least 10 characters.';
  return e;
}

export default function Report() {
  const { kind: param } = useParams();
  const navigate = useNavigate();
  const { addItem } = useStore();
  const toast = useToast();
  const [draft, setDraft] = useState<Draft>(blank);
  const [errors, setErrors] = useState<Errors>({});
  const [photo, setPhoto] = useState('');
  const [photoError, setPhotoError] = useState('');
  const [busy, setBusy] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const kind: Kind | null = param === 'lost' ? 'Lost' : param === 'found' ? 'Found' : null;
  usePageTitle(kind ? `Report ${kind.toLowerCase()} item` : 'Report an item');
  if (!kind) return <Navigate to="/app/report/lost" replace />;

  const set = <K extends keyof Draft>(key: K, value: Draft[K]) => {
    setDraft((d) => ({ ...d, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const onFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setBusy(true);
    setPhotoError('');
    try {
      setPhoto(await prepareImage(file));
    } catch (err) {
      setPhotoError(err instanceof Error ? err.message : 'That image could not be used.');
    } finally {
      setBusy(false);
    }
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const found = validate(draft);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      document.getElementById(`f-${first}`)?.focus();
      toast.error('Please fix the highlighted fields.');
      return;
    }
    const item = addItem(
      { ...draft, title: draft.title.trim(), location: draft.location.trim(), description: draft.description.trim(), color: draft.color.trim(), brand: draft.brand.trim() },
      kind,
      photo || undefined,
    );
    toast.success(`${kind} report created.`);
    navigate(`/app/items/${item.id}`);
  };

  const field = (key: keyof Draft, label: string, input: JSX.Element, hint?: string, wide?: boolean) => (
    <div className={cx('field', wide && 'wide')}>
      <label htmlFor={`f-${key}`}>{label}</label>
      {input}
      {hint && !errors[key] && <span className="field-hint">{hint}</span>}
      {errors[key] && (
        <span className="field-error" id={`e-${key}`}>
          {errors[key]}
        </span>
      )}
    </div>
  );
  const aria = (key: keyof Draft) => ({ 'aria-invalid': !!errors[key], 'aria-describedby': errors[key] ? `e-${key}` : undefined });

  return (
    <div className="content narrow">
      <PageHeader eyebrow="New campus report" title={kind === 'Lost' ? 'Report a lost item' : 'Report a found item'} subtitle="Share useful details, but keep unique identifiers private." />

      <div className="tabs" role="tablist" aria-label="Report type">
        <Link to="/app/report/lost" role="tab" aria-selected={kind === 'Lost'} className={cx(kind === 'Lost' && 'on')}>
          I lost an item
        </Link>
        <Link to="/app/report/found" role="tab" aria-selected={kind === 'Found'} className={cx(kind === 'Found' && 'on')}>
          I found an item
        </Link>
      </div>

      <form className="card form-card" onSubmit={onSubmit} noValidate>
        <div className="form-grid">
          {field('title', 'Item name *', <input id="f-title" maxLength={90} value={draft.title} onChange={(e) => set('title', e.target.value)} placeholder="e.g. Black laptop sleeve" {...aria('title')} />, undefined, true)}
          {field(
            'category',
            'Category',
            <select id="f-category" value={draft.category} onChange={(e) => set('category', e.target.value)}>
              {CATEGORIES.map((c) => (
                <option key={c.name}>{c.name}</option>
              ))}
            </select>,
          )}
          {field('date', `Date ${kind.toLowerCase()} *`, <input id="f-date" type="date" max={todayISO()} value={draft.date} onChange={(e) => set('date', e.target.value)} {...aria('date')} />)}
          {field('location', 'Approximate location *', <input id="f-location" maxLength={100} value={draft.location} onChange={(e) => set('location', e.target.value)} placeholder="e.g. Library, Block B" {...aria('location')} />, 'Use a campus building or area — never a home address.', true)}
          {field('color', 'Color', <input id="f-color" maxLength={40} value={draft.color} onChange={(e) => set('color', e.target.value)} placeholder="If known" />)}
          {field('brand', 'Brand', <input id="f-brand" maxLength={50} value={draft.brand} onChange={(e) => set('brand', e.target.value)} placeholder="If known" />)}
          {field(
            'description',
            'Description *',
            <textarea id="f-description" rows={4} maxLength={1000} value={draft.description} onChange={(e) => set('description', e.target.value)} placeholder="Describe visible features. Keep one unique detail private for verification." {...aria('description')} />,
            `${draft.description.length}/1000`,
            true,
          )}

          <div className="field wide">
            <span className="label">Photo (optional)</span>
            {photo ? (
              <div className="photo-preview">
                <img src={photo} alt="Selected item preview" />
                <button type="button" className="btn btn-secondary btn-sm" onClick={() => setPhoto('')}>
                  <Trash2 size={14} aria-hidden="true" /> Remove photo
                </button>
              </div>
            ) : (
              <button type="button" className="upload" onClick={() => fileRef.current?.click()} disabled={busy}>
                {busy ? <Loader2 size={22} className="spin" aria-hidden="true" /> : <Upload size={22} aria-hidden="true" />}
                <b>{busy ? 'Processing image…' : 'Choose an image'}</b>
                <small>PNG, JPG or WebP · up to 8 MB · resized automatically</small>
              </button>
            )}
            <input ref={fileRef} type="file" accept="image/png,image/jpeg,image/webp" onChange={onFile} className="sr-only" tabIndex={-1} aria-label="Upload item photo" />
            {photoError && <span className="field-error">{photoError}</span>}
          </div>
        </div>

        <Banner icon={<LockKeyhole size={18} />}>Prototype: this report is saved in this browser only, not in a shared secure database.</Banner>
        <div className="form-actions">
          <Link to="/app" className="btn btn-ghost">
            Cancel
          </Link>
          <button type="submit" className="btn btn-primary" disabled={busy}>
            <Plus size={16} aria-hidden="true" /> Save report
          </button>
        </div>
      </form>
    </div>
  );
}
