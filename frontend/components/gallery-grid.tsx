'use client';

import { type KeyboardEvent, useEffect, useRef, useState } from 'react';
import type { Photo as PhotoItem } from '@/lib/types';
import { ArrowLeft, ArrowRight, CloseIcon } from './icons';
import { Photo } from './photo';

export function GalleryGrid({ photos, compact = false }: { photos: PhotoItem[]; compact?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const current = index === null ? null : photos[index];
  const isOpen = current !== null && current !== undefined;

  useEffect(() => {
    if (!isOpen) return;
    // showModal keeps focus inside and gives it back to the thumbnail on close.
    dialog.current?.showModal();
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, [isOpen]);

  const move = (step: number) =>
    setIndex((value) => (value === null ? null : (value + step + photos.length) % photos.length));
  const onKeyDown = (event: KeyboardEvent) => {
    if (photos.length < 2) return;
    if (event.key === 'ArrowLeft') move(-1);
    if (event.key === 'ArrowRight') move(1);
  };

  const control = 'btn min-w-11 border-white/50 bg-black/40 px-3 text-white hover:bg-white hover:text-ink';
  return (
    <>
      <ul className={`grid grid-cols-2 gap-2 md:grid-cols-3 md:gap-3 ${compact ? 'lg:grid-cols-6' : 'lg:grid-cols-4'}`}>
        {photos.map((photo, position) => (
          <li key={photo.id}>
            <button type="button" onClick={() => setIndex(position)} className="group block w-full text-left" aria-haspopup="dialog">
              <span className="block aspect-4/3 overflow-hidden rounded-lg bg-leaf">
                <Photo
                  image={photo.image} eager={!compact && position < 4}
                  sizes={compact ? '(min-width: 1024px) 190px, (min-width: 768px) 33vw, 50vw' : '(min-width: 1024px) 280px, (min-width: 768px) 33vw, 50vw'}
                  className="size-full object-cover transition-transform duration-150 motion-safe:pointer-fine:group-hover:scale-[1.03]"
                />
              </span>
              {photo.caption && <span className="mt-1 block text-sm [overflow-wrap:anywhere]">{photo.caption}</span>}
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog} aria-label="Photo viewer" onClose={() => setIndex(null)} onKeyDown={onKeyDown}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-[#0b1510] text-white backdrop:bg-black open:flex open:flex-col motion-safe:open:animate-lightbox"
      >
        {current && index !== null && (
          <>
            <div className="flex items-center justify-between gap-3 p-3">
              <p aria-live="polite" className="tabular-nums">Photo {index + 1} of {photos.length}</p>
              <button type="button" className={control} onClick={() => dialog.current?.close()}><CloseIcon /> Close</button>
            </div>
            <figure className="flex min-h-0 flex-1 flex-col items-center gap-2 px-3">
              <img key={current.id} src={current.image.url} alt={current.image.altText} width={current.image.width} height={current.image.height}
                className="min-h-0 w-auto max-w-full flex-1 object-contain" />
              {current.caption && <figcaption className="max-w-[65ch] text-center [overflow-wrap:anywhere]">{current.caption}</figcaption>}
            </figure>
            <div className="flex min-h-17 justify-center gap-3 p-3">
              {photos.length > 1 && (
                <>
                  <button type="button" className={control} onClick={() => move(-1)}><ArrowLeft /> Previous</button>
                  <button type="button" className={control} onClick={() => move(1)}>Next <ArrowRight /></button>
                </>
              )}
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
