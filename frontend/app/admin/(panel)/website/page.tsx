import type { Metadata } from 'next';
import Link from 'next/link';
import { AdminHead } from '@/components/admin/ui';
import { ArrowRight } from '@/components/icons';
import { requireAdmin, staffRead } from '@/lib/session';
import type { ContentSectionInfo } from '@/lib/types';

export const metadata: Metadata = { title: 'Website' };

export default async function WebsitePage() {
  await requireAdmin();
  const sections = (await staffRead<ContentSectionInfo[]>('/admin/content')) ?? [];
  return (
    <>
      <AdminHead title="Website" />
      <p className="mb-4 text-lg">Change any words or pictures on the website. Changes show as soon as you save.</p>
      <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {sections.map(({ key, title, description }) => (
          <li key={key} className="panel group relative flex items-start gap-3 p-4">
            <div className="min-w-0 flex-1">
              <h2 className="text-xl font-bold leading-tight"><Link href={`/admin/website/${key}`} className="after:absolute after:inset-0 group-hover:underline">{title}</Link></h2>
              <p className="mt-1 leading-snug text-muted">{description}</p>
            </div>
            <span className="grid size-9 shrink-0 place-items-center bg-ember text-white leaf-[1rem] group-hover:bg-forest"><ArrowRight /></span>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-muted">Notices and gallery photos have their own pages in the menu.</p>
    </>
  );
}
