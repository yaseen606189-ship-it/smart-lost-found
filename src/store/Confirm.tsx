import { createContext, useCallback, useContext, useState, type ReactNode } from 'react';
import Modal from '../components/ui/Modal';
import { cx } from '../lib/utils';

interface Options {
  title: string;
  message: string;
  confirmLabel?: string;
  danger?: boolean;
}
type ConfirmFn = (options: Options) => Promise<boolean>;

const Ctx = createContext<ConfirmFn | null>(null);

export function ConfirmProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<{ options: Options; resolve: (v: boolean) => void } | null>(null);

  const confirm = useCallback<ConfirmFn>(
    (options) => new Promise<boolean>((resolve) => setState({ options, resolve })),
    [],
  );
  const close = (value: boolean) => {
    state?.resolve(value);
    setState(null);
  };

  return (
    <Ctx.Provider value={confirm}>
      {children}
      <Modal open={!!state} onClose={() => close(false)} title={state?.options.title ?? ''} size="sm">
        <p className="confirm-text">{state?.options.message}</p>
        <div className="modal-actions">
          <button type="button" className="btn btn-ghost" onClick={() => close(false)}>
            Cancel
          </button>
          <button type="button" className={cx('btn', state?.options.danger ? 'btn-danger' : 'btn-primary')} onClick={() => close(true)}>
            {state?.options.confirmLabel ?? 'Confirm'}
          </button>
        </div>
      </Modal>
    </Ctx.Provider>
  );
}

export function useConfirm() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useConfirm must be used inside ConfirmProvider');
  return ctx;
}
