import type { ReactNode } from 'react';
import { AdminNav } from '@/components/admin/admin-nav';
import { SkipLink } from '@/components/site-shell';
import { requireAdmin } from '@/lib/session';

export default async function PanelLayout({ children }: { children: ReactNode }) {
  const { admin } = await requireAdmin();
  return (
    <div className="min-h-dvh lg:flex">
      <SkipLink />
      <AdminNav email={admin.email} />
      <main id="main" tabIndex={-1} className="min-w-0 flex-1 px-4 py-6 outline-none lg:px-10 lg:py-9">
        <div className="mx-auto max-w-[1160px]">{children}</div>
      </main>
    </div>
  );
}
