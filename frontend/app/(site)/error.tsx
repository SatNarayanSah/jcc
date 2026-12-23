'use client';

import { RetryNotice } from '@/components/retry';

export default function PageError({ reset }: { reset: () => void }) {
  return (
    <div className="shell py-8">
      <h1 className="text-title font-bold text-forest">Something went wrong</h1>
      <div className="mt-4 rounded-lg border border-line bg-white"><RetryNotice what="This page" onRetry={reset} /></div>
    </div>
  );
}
