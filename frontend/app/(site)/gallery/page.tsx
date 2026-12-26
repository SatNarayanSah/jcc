import Link from 'next/link';
import { GalleryGrid } from '@/components/gallery-grid';
import { Pagination } from '@/components/pagination';
import { PageHead } from '@/components/site-shell';
import { getGallery, pageParam } from '@/lib/api';
import { pageMetadata } from '@/lib/content';

export const generateMetadata = () => pageMetadata('gallery');

export default async function Gallery({ searchParams }: PageProps<'/gallery'>) {
  const result = await getGallery(pageParam((await searchParams).page), 24);
  return (
    <>
      <PageHead page="gallery" />
      <div className="shell py-7 lg:py-11">
        {result.items.length ? <GalleryGrid key={result.page} photos={result.items} /> : (
          <p className="panel-info p-5 text-lg">
            {result.total ? <>This page is empty. <Link href="/gallery" className="link">Go to the first page</Link>.</> : 'No photos yet. Photos will appear here once the college adds them.'}
          </p>
        )}
        <Pagination {...result} hrefFor={(page) => (page > 1 ? `/gallery?page=${page}` : '/gallery')} />
      </div>
    </>
  );
}
