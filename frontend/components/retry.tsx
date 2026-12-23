'use client';

import { useRouter } from 'next/navigation';
import { useTransition } from 'react';

export function RetryNotice({ what, onRetry }: { what: string; onRetry?: () => void }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const retry = () => start(() => {
    router.refresh();
    onRetry?.();
  });
  return (
    <div role="status" className="p-4">
      <p>{what} could not be loaded. Check your connection and try again.</p>
      <button type="button" className="btn btn-secondary mt-3" disabled={pending} onClick={retry}>
        {pending ? 'Trying…' : 'Try again'}
      </button>
    </div>
  );
}
