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
      <PageHead title="Gallery" art="lotus">Photos from the college.</PageHead>
      <div className="shell pb-12 lg:pb-16">
        {result.items.length ? <GalleryGrid key={result.page} photos={result.items} /> : (
          <p className="rounded-md bg-leaf p-5 text-lg lg:p-7">
            {result.total ? <>This page is empty. <Link href="/gallery" className="link">Go to the first page</Link>.</> : 'No photos yet. Photos will appear here once the college adds them.'}
          </p>
        )}
        <Pagination {...result} hrefFor={(page) => (page > 1 ? `/gallery?page=${page}` : '/gallery')} />
      </div>
    </>
  );
}
