'use client';

import { type MouseEvent, useEffect, useState } from 'react';
import type { NoticeSummary, Page, Photo } from '@/lib/types';
import { part } from '@/lib/site';
import { GalleryGrid } from '../../gallery-grid';
import { NoticeCards } from '../../notices';
import { Footer, Header, PageBanner } from '../../site-frame';
import { AboutView } from '../../views/about-view';
import { AdmissionsView } from '../../views/admissions-view';
import { ContactView } from '../../views/contact-view';
import { CoursesView } from '../../views/courses-view';
import { FaqView } from '../../views/faq-view';
import { HomeView } from '../../views/home-view';
import { LoginView } from '../../views/login-view';
import { LoginForm } from '../login-form';
import type { PreviewMessage, PreviewState, Spot } from './preview-pane';

interface Lists { notices: Page<NoticeSummary> | null; gallery: Page<Photo> | null }

const post = (message: PreviewMessage) => window.parent.postMessage(message, window.location.origin);
const visible = (selector: string) => Array.from(document.querySelectorAll<HTMLElement>(selector)).find((element) => element.getClientRects().length);

/** The closest thing on the page to a spot: the field, what it belongs to, or its part of the page. */
function selectorFor(spot: Spot): string | null {
  for (let path = spot.path ?? ''; path; path = path.includes('.') ? path.slice(0, path.lastIndexOf('.')) : '') {
    const selector = `[data-edit="${path}"]`;
    if (visible(selector)) return selector;
  }
  const selector = `[data-part="${spot.part}"]`;
  return spot.part && visible(selector) ? selector : null;
}

const RULES = `
  [data-edit], [data-part] { cursor: pointer; }
  [data-edit]:hover, [data-part]:hover { outline: 3px dashed #de600c; outline-offset: -3px; }
  [data-edit]:has([data-edit]:hover), [data-part]:has([data-edit]:hover), [data-part]:has([data-part]:hover) { outline: none; }
  /* Links that cover a whole card would hide what is under them. */
  main h2 a::after, main h3 a::after { display: none !important; }
`;

/** Runs inside the frame of the editor. Draws what the form holds, and reports clicks instead of following links. */
export function PreviewPage({ notices, gallery }: Lists) {
  const [state, setState] = useState<PreviewState | null>(null);
  const [marked, setMarked] = useState<string | null>(null);

  useEffect(() => {
    const listen = (event: MessageEvent<PreviewState>) => {
      if (event.source === window.parent && event.origin === window.location.origin && event.data?.site) setState(event.data);
    };
    window.addEventListener('message', listen);
    post({ source: 'jcc-preview', ready: true });
    return () => window.removeEventListener('message', listen);
  }, []);

  const page = state?.page;
  const spot = state?.spot;
  const at = spot?.at;
  useEffect(() => {
    if (!spot) {
      window.scrollTo(0, 0);
      return;
    }
    // After the page has drawn, so the element is where it will stay.
    const timer = setTimeout(() => {
      const selector = selectorFor(spot);
      setMarked(selector);
      const element = selector && visible(selector);
      if (!element) return;
      const answer = element.closest('details');
      if (answer) answer.open = true;
      const { top, bottom, height } = element.getBoundingClientRect();
      // Not scrollIntoView: it would scroll the editor around the frame as well.
      if (top < 90 || bottom > window.innerHeight) window.scrollBy(0, top - Math.max(100, (window.innerHeight - height) / 2));
    }, 60);
    return () => clearTimeout(timer);
    // `at` says when to look again; typing must not move the page.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, at]);

  if (!state) return <p role="status" className="p-6 text-lg">Loading the preview…</p>;

  function pick(event: MouseEvent) {
    const target = event.target as HTMLElement;
    // Questions still open and close, so their answers can be reached.
    if (!target.closest('summary')) event.preventDefault();
    event.stopPropagation();
    const path = target.closest<HTMLElement>('[data-edit]')?.dataset.edit;
    const id = target.closest<HTMLElement>('[data-part]')?.dataset.part;
    if (path || id) post({ source: 'jcc-preview', path, part: id });
  }

  const { site } = state;
  const course = site.courses.items[Number(/^courses\.items\.(\d+)/.exec(spot?.path ?? '')?.[1] ?? 0)]?.slug;
  return (
    <div onClickCapture={pick} onSubmitCapture={(event) => event.preventDefault()}>
      <style>{RULES + (marked ? `${marked} { outline: 4px solid #de600c !important; outline-offset: -4px; box-shadow: 0 0 0 4px #fff !important; }` : '')}</style>
      {page === 'signin' ? <LoginView site={site}><LoginForm notice="" /></LoginView> : (
        <>
          <Header site={site} />
          <main aria-label="Page preview">
            {page === 'home' && <HomeView site={site} notices={notices} gallery={gallery} />}
            {page === 'courses' && <CoursesView site={site} wanted={course} />}
            {page === 'admissions' && <AdmissionsView site={site} />}
            {page === 'about' && <AboutView site={site} />}
            {page === 'faq' && <FaqView site={site} />}
            {page === 'contact' && <ContactView site={site} />}
            {(page === 'notices' || page === 'gallery') && (
              <>
                <PageBanner site={site} page={page} />
                <div {...part('list')} className="shell py-7">
                  {page === 'notices' && notices && notices.items.length > 0 ? <NoticeCards notices={notices.items} />
                    : page === 'gallery' && gallery && gallery.items.length > 0 ? <GalleryGrid photos={gallery.items} />
                      : <p className="panel-info p-5 text-lg">{page === 'notices' ? 'Your notices appear here.' : 'Your photos appear here.'}</p>}
                </div>
              </>
            )}
          </main>
          <Footer site={site} />
        </>
      )}
    </div>
  );
}
