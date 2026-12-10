import { useEffect, useState, type FormEvent } from 'react';
import { LockKeyhole } from 'lucide-react';
import type { Item } from '../types';
import Modal from './ui/Modal';
import Banner from './ui/Banner';
import { useStore } from '../store/AppStore';
import { useToast } from '../store/Toast';

export default function ClaimDialog({ item, open, onClose }: { item: Item; open: boolean; onClose: () => void }) {
  const { submitClaim } = useStore();
  const toast = useToast();
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const isFound = item.kind === 'Found';

  useEffect(() => {
    if (open) {
      setText('');
      setError('');
    }
  }, [open]);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (text.trim().length < 10) {
      setError('Please add at least 10 characters so the details are useful.');
      return;
    }
    submitClaim(item.id, text.trim());
    toast.success('Claim submitted and saved in this browser.');
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isFound ? `Claim “${item.title}”` : `I found “${item.title}”`}
      description={isFound ? 'Describe something only the owner would know.' : 'Tell the owner how you can return it safely.'}
    >
      <form onSubmit={onSubmit} noValidate>
        <div className="field">
          <label htmlFor="claim-text">{isFound ? 'Ownership details' : 'Where is the item, and how can it be collected?'}</label>
          <textarea
            id="claim-text"
            rows={5}
            maxLength={1000}
            value={text}
            onChange={(e) => setText(e.target.value)}
            aria-invalid={!!error}
            aria-describedby={error ? 'claim-error' : undefined}
            placeholder={isFound ? 'Describe an identifying feature. Do not include passwords or full ID numbers.' : 'e.g. Handed to the library help desk, Block B.'}
          />
          {error && (
            <span className="field-error" id="claim-error">
              {error}
            </span>
          )}
        </div>
        <Banner icon={<LockKeyhole size={18} />}>Prototype: this claim is saved in this browser only. Secure staff review is added with the backend phase.</Banner>
        <div className="modal-actions">
          <button type="button" className="btn btn-ghost" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary">
            Submit claim
          </button>
        </div>
      </form>
    </Modal>
  );
}
