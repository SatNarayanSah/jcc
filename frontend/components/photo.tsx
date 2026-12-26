import type { ImageInfo } from '@/lib/types';

/** An uploaded image with the API's two sizes. Width and height reserve its space. */
export function Photo({ image, sizes, className, eager = false, alt, edit: path }: {
  image: ImageInfo; sizes: string; className?: string; eager?: boolean; alt?: string;
  /** The field this picture comes from. */
  edit?: string;
}) {
  const thumbnailWidth = Math.round(image.width * Math.min(1, 640 / Math.max(image.width, image.height)));
  return (
    <img
      src={image.thumbnailUrl}
      srcSet={thumbnailWidth < image.width ? `${image.thumbnailUrl} ${thumbnailWidth}w, ${image.url} ${image.width}w` : undefined}
      sizes={thumbnailWidth < image.width ? sizes : undefined}
      width={image.width} height={image.height}
      alt={alt ?? image.altText}
      loading={eager ? 'eager' : 'lazy'} decoding="async"
      className={className} data-edit={path}
    />
  );
}
