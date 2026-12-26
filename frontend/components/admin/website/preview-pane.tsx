'use client';

import { useEffect, useRef, useState } from 'react';
import type { SiteContent } from '@/lib/types';
import type { WebsitePageId } from '@/lib/website-parts';

/** What to draw attention to. `at` changes with every request, so the same place can be shown twice. */
export interface Spot { path?: string; part?: string; at: number }
export interface PreviewState { site: SiteContent; page: WebsitePageId; spot: Spot | null }
/** Sent by the preview: it is ready, or something in it was clicked. */
export type PreviewMessage = { source: 'jcc-preview'; ready: true } | { source: 'jcc-preview'; ready?: false; path?: string; part?: string };

const WIDTHS = { computer: 1100, phone: 390 };
type Device = keyof typeof WIDTHS;

/** The real page in a frame, scaled to fit, so its layout is exactly what visitors get. */
export function PreviewPane({ state, onPick }: { state: PreviewState; onPick: (spot: Omit<Spot, 'at'>) => void }) {
  const frame = useRef<HTMLIFrameElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [chosen, setChosen] = useState<Device | null>(null);
  const [ready, setReady] = useState(0);

  useEffect(() => {
    const observer = new ResizeObserver(([{ contentRect: { width, height } }]) => setSize({ width, height }));
    observer.observe(box.current!);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const listen = (event: MessageEvent<PreviewMessage>) => {
      if (event.source !== frame.current?.contentWindow || event.data?.source !== 'jcc-preview') return;
      if (event.data.ready) setReady((count) => count + 1);
      else onPick({ path: event.data.path, part: event.data.part });
    };
    window.addEventListener('message', listen);
    return () => window.removeEventListener('message', listen);
  }, [onPick]);

  // Sent at once as well as when the preview says it is ready: either of the two can be the first to start.
  useEffect(() => {
    frame.current?.contentWindow?.postMessage(state, window.location.origin);
  }, [state, ready]);

  const device = chosen ?? (size.width && size.width < 480 ? 'phone' : 'computer');
  const scale = size.width ? Math.min(1, size.width / WIDTHS[device]) : 1;
  return (
    <section aria-label="Preview" className="flex h-full flex-col">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <p className="min-w-0 flex-1 basis-48 leading-snug"><strong>Click anything in the preview</strong> to change it. Visitors see changes only after you save.</p>
        <div role="group" aria-label="Preview size" className="flex gap-1">
          {(['computer', 'phone'] as const).map((name) => (
            <button key={name} type="button" aria-pressed={device === name} onClick={() => setChosen(name)}
              className="btn btn-secondary px-3 aria-pressed:border-forest aria-pressed:bg-forest aria-pressed:text-white">{name === 'computer' ? 'Computer' : 'Phone'}</button>
          ))}
        </div>
      </div>
      <div ref={box} className="relative min-h-0 flex-1 overflow-hidden rounded-lg border-2 border-forest bg-mint">
        <iframe ref={frame} src="/admin/preview" title="Preview of the page" className="absolute left-1/2 top-0 origin-top bg-white"
          style={{ width: WIDTHS[device], height: size.height / scale, transform: `translateX(-50%) scale(${scale})` }} />
      </div>
    </section>
  );
}
