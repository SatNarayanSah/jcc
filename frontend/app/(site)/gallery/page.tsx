import type { Metadata } from 'next';
import Link from 'next/link';
import { GalleryGrid } from '@/components/gallery-grid';
import { Pagination } from '@/components/pagination';
import { PageHead } from '@/components/site-shell';
import { getGallery, pageParam } from '@/lib/api';

export const metadata: Metadata = {
  title: 'Gallery',
  description: 'Photos from Janakpur Community College.',
  alternates: { canonical: '/gallery' },
};

export default async function Gallery({ searchParams }: PageProps<'/gallery'>) {
  const result = await getGallery(pageParam((await searchParams).page), 24);
  return (
    <>
      <PageHead title="Gallery">Photos from the college.</PageHead>
      <div className="shell py-4 lg:py-5">
        {result.items.length ? <GalleryGrid key={result.page} photos={result.items} /> : (
          <p className="panel-info p-4 text-lg">
            {result.total ? <>This page is empty. <Link href="/gallery" className="link">Go to the first page</Link>.</> : 'No photos yet. Photos will appear here once the college adds them.'}
          </p>
        )}
        <Pagination {...result} hrefFor={(page) => (page > 1 ? `/gallery?page=${page}` : '/gallery')} />
      </div>
    </>
  );
}
