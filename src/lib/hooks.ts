import { useEffect } from 'react';
import { BRAND } from './constants';

export function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} · ${BRAND}` : `${BRAND} · Thal University`;
  }, [title]);
}
