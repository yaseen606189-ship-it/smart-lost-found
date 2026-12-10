import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import type { Draft, Item, Kind, Notice } from '../types';
import { STATUSES } from '../lib/constants';
import { useToast } from './Toast';

// Storage keys are unchanged from the original app so reports saved in a browser keep working.
const ITEMS_KEY = 'foundly.items.v1';
const NOTICES_KEY = 'foundly.notices.v1';
const RECENT_KEY = 'smartlostfound.recent.v1';

const str = (v: unknown) => (typeof v === 'string' ? v : '');

function normalizeItem(x: any): Item | null {
  if (!x || typeof x !== 'object' || typeof x.id !== 'string' || typeof x.title !== 'string') return null;
  return {
    id: x.id,
    title: x.title,
    kind: x.kind === 'Found' ? 'Found' : 'Lost',
    category: str(x.category) || 'Other',
    status: STATUSES.includes(x.status) ? x.status : 'Open',
    location: str(x.location),
    date: str(x.date),
    description: str(x.description),
    color: str(x.color),
    brand: str(x.brand),
    image: str(x.image) || undefined,
    created: typeof x.created === 'number' ? x.created : Date.now(),
    claim: x.claim && typeof x.claim.text === 'string' ? { text: x.claim.text, created: Number(x.claim.created) || Date.now() } : undefined,
  };
}

function normalizeNotice(x: any): Notice | null {
  if (!x || typeof x !== 'object' || typeof x.id !== 'string') return null;
  return {
    id: x.id,
    title: str(x.title),
    body: str(x.body),
    read: !!x.read,
    created: typeof x.created === 'number' ? x.created : undefined,
    itemId: str(x.itemId) || undefined,
  };
}

function load<T>(key: string, map: (x: any) => T | null): T[] {
  try {
    const raw = JSON.parse(localStorage.getItem(key) || '[]');
    return Array.isArray(raw) ? raw.map(map).filter((x): x is T => x !== null) : [];
  } catch {
    return [];
  }
}

interface Store {
  items: Item[];
  notices: Notice[];
  recent: string[];
  unread: number;
  getItem: (id: string) => Item | undefined;
  addItem: (draft: Draft, kind: Kind, image?: string) => Item;
  deleteItem: (id: string) => void;
  submitClaim: (id: string, text: string) => void;
  withdrawClaim: (id: string) => void;
  markReturned: (id: string) => void;
  markNoticeRead: (id: string) => void;
  markAllNoticesRead: () => void;
  trackView: (id: string) => void;
}

const Ctx = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const toast = useToast();
  const [items, setItems] = useState<Item[]>(() => load(ITEMS_KEY, normalizeItem));
  const [notices, setNotices] = useState<Notice[]>(() => load(NOTICES_KEY, normalizeNotice));
  const [recent, setRecent] = useState<string[]>(() => load<string>(RECENT_KEY, (x) => (typeof x === 'string' ? x : null)));
  const warned = useRef(false);

  const persist = useCallback(
    (key: string, value: unknown) => {
      try {
        localStorage.setItem(key, JSON.stringify(value));
        warned.current = false;
      } catch {
        if (!warned.current) {
          warned.current = true;
          toast.error('Could not save to this browser — storage may be full. Try removing a photo or an old report.');
        }
      }
    },
    [toast],
  );

  useEffect(() => persist(ITEMS_KEY, items), [items, persist]);
  useEffect(() => persist(NOTICES_KEY, notices), [notices, persist]);
  useEffect(() => persist(RECENT_KEY, recent), [recent, persist]);

  const notify = useCallback((title: string, body: string, itemId?: string) => {
    setNotices((v) => [{ id: crypto.randomUUID(), title, body, read: false, created: Date.now(), itemId }, ...v].slice(0, 60));
  }, []);

  const patch = useCallback((id: string, fn: (i: Item) => Item) => setItems((v) => v.map((i) => (i.id === id ? fn(i) : i))), []);

  const value = useMemo<Store>(
    () => ({
      items,
      notices,
      recent,
      unread: notices.filter((n) => !n.read).length,
      getItem: (id) => items.find((i) => i.id === id),
      addItem: (draft, kind, image) => {
        const item: Item = { ...draft, id: crypto.randomUUID(), kind, status: 'Open', image, created: Date.now() };
        setItems((v) => [item, ...v]);
        notify(`${kind} report created`, `“${item.title}” was added to your workspace.`, item.id);
        return item;
      },
      deleteItem: (id) => {
        setItems((v) => v.filter((i) => i.id !== id));
        setRecent((v) => v.filter((x) => x !== id));
      },
      submitClaim: (id, text) => {
        const title = items.find((i) => i.id === id)?.title ?? 'item';
        patch(id, (i) => ({ ...i, status: 'Claim pending', claim: { text, created: Date.now() } }));
        notify('Claim submitted', `Your claim on “${title}” was saved. Verify privately before any handover.`, id);
      },
      withdrawClaim: (id) => {
        const title = items.find((i) => i.id === id)?.title ?? 'item';
        patch(id, (i) => ({ ...i, status: 'Open', claim: undefined }));
        notify('Claim withdrawn', `The claim on “${title}” was withdrawn and the item is open again.`, id);
      },
      markReturned: (id) => {
        const title = items.find((i) => i.id === id)?.title ?? 'item';
        patch(id, (i) => ({ ...i, status: 'Returned' }));
        notify('Item returned', `“${title}” was marked as returned.`, id);
      },
      markNoticeRead: (id) => setNotices((v) => v.map((n) => (n.id === id ? { ...n, read: true } : n))),
      markAllNoticesRead: () => setNotices((v) => v.map((n) => ({ ...n, read: true }))),
      trackView: (id) => setRecent((v) => (v[0] === id ? v : [id, ...v.filter((x) => x !== id)].slice(0, 8))),
    }),
    [items, notices, recent, notify, patch],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
