'use client';

import { RetryNotice } from '@/components/retry';

export default function AdminError({ reset }: { reset: () => void }) {
  return (
    <main className="mx-auto max-w-lg p-4">
      <h1 className="text-section font-bold text-forest">Something went wrong</h1>
      <RetryNotice what="The staff area" onRetry={reset} />
    </main>
  );
}
