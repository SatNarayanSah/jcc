'use client';

import { RetryNotice } from '@/components/retry';

export default function PageError({ reset }: { reset: () => void }) {
  return (
    <div className="shell py-5">
      <h1 className="text-title font-bold text-forest">Something went wrong</h1>
      <div className="panel-info mt-3"><RetryNotice what="This page" onRetry={reset} /></div>
    </div>
  );
}
