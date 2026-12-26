'use client';

import { type FormEvent, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { type RequestError, staffSend } from '@/lib/client-api';
import type { ContentSection } from '@/lib/types';
import { EVERYWHERE, PAGES, type WebsitePage, type WebsitePageId, type WebsitePart } from '@/lib/website-parts';
import { ChevronDown, ExternalIcon } from '../../icons';
import { describeError } from '../hooks';
import { AdminHead, Feedback } from '../ui';
import { AnyField, type Tools } from './fields';
import { type Errors, expand, fieldAt, type Item, replaceAt, type Root, toData, toForm, toSite, uploadAll, valueAt } from './form';
import { PreviewPane, type Spot } from './preview-pane';

const inside = (path: string, parent: string) => path === parent || path.startsWith(`${parent}.`);
const partsOf = (page: WebsitePage, only: boolean) => (only || page.id === 'signin' ? page.parts : [...page.parts, ...EVERYWHERE]);
const holds = (part: WebsitePart, path: string, root: Root) => part.fields.some((field) => expand(field, root).some((own) => inside(path, own)));
const start = (sections: ContentSection[]): Root => Object.fromEntries(sections.map(({ key, fields, data }) => [key, toForm(fields, data)]));

/** The form on the left, the real page on the right. `only` keeps it to one page, as on the Courses page of the staff area. */
export function WebsiteEditor({ sections, title, initialPage = 'home', only = false }: {
  sections: ContentSection[]; title: string; initialPage?: WebsitePageId; only?: boolean;
}) {
  const form = useRef<HTMLFormElement>(null);
  const previews = useRef(new Set<string>());
  /** The field to move to once it is on the page. */
  const goal = useRef<string | null>(null);
  const [saved, setSaved] = useState(() => start(sections));
  const [root, setRoot] = useState(saved);
  const [versions, setVersions] = useState(() => Object.fromEntries(sections.map(({ key, version }) => [key, version])));
  const [changed, setChanged] = useState<string[]>([]);
  const [errors, setErrors] = useState<Errors>({});
  const [message, setMessage] = useState('');
  const [failure, setFailure] = useState('');
  const [busy, setBusy] = useState(false);
  const [pageId, setPageId] = useState(initialPage);
  const [openPart, setOpenPart] = useState<string | null>(only ? PAGES.find(({ id }) => id === initialPage)!.parts[0].id : null);
  const [spot, setSpot] = useState<Spot | null>(null);
  /** Below 1280px the form and the preview take turns. */
  const [showing, setShowing] = useState<'form' | 'preview'>('form');

  const page = PAGES.find(({ id }) => id === pageId)!;
  const dirty = changed.length > 0;
  const site = useMemo(() => toSite(sections, root), [sections, root]);
  const state = useMemo(() => ({ site, page: pageId, spot }), [site, pageId, spot]);

  useEffect(() => {
    const urls = previews.current;
    return () => urls.forEach((url) => URL.revokeObjectURL(url));
  }, []);
  useEffect(() => {
    if (!dirty) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);

  // After a click in the preview or a refused save, the field may have to appear before it can take the focus.
  useEffect(() => {
    if (!goal.current) return;
    for (let path = goal.current; path.includes('.'); path = path.slice(0, path.lastIndexOf('.'))) {
      const box = form.current?.querySelector<HTMLElement>(`[data-path="${path}"]`);
      const control = box?.querySelector<HTMLElement>('input, textarea, [role="combobox"], summary');
      if (box && control) {
        control.focus({ preventScroll: true });
        (box.offsetHeight < window.innerHeight * 0.6 ? box : control).scrollIntoView({ block: 'center' });
        break;
      }
    }
    goal.current = null;
  });

  const show = (next: Omit<Spot, 'at'>) => setSpot((current) => ({ ...next, at: (current?.at ?? 0) + 1 }));

  function goToPage(id: WebsitePageId) {
    setPageId(id);
    setOpenPart(null);
    setSpot(null);
    window.history.replaceState(null, '', `?page=${id}`);
  }

  /** Opens the part with this field, on this page if it has it, otherwise where it is. */
  const reveal = useCallback((path: string | undefined, partId?: string) => {
    const pages = [page, ...PAGES.filter((other) => other !== page && !only)];
    const home = pages.find((candidate) => partsOf(candidate, only).some((part) => (path ? holds(part, path, root) : part.id === partId)));
    const part = home && partsOf(home, only).find((candidate) => (path ? holds(candidate, path, root) : candidate.id === partId));
    if (!home || !part) {
      setShowing('form');
      return setMessage('That is changed under Website in the menu.');
    }
    if (home !== page) {
      setPageId(home.id);
      window.history.replaceState(null, '', `?page=${home.id}`);
      setMessage(`This is changed on the page "${home.title}", so that page is open now.`);
    }
    setOpenPart(part.id);
    setShowing('form');
    setSpot((current) => ({ path, part: part.id, at: (current?.at ?? 0) + 1 }));
    if (!path) return;
    // An item of a list has to be open for its fields to show.
    const [key, list, index] = path.split('.');
    if (index !== undefined) {
      setRoot((current) => (Array.isArray(current[key][list])
        ? replaceAt(current, `${key}.${list}`, (items) => (items as Item[]).map((item, at) => (at === Number(index) ? { ...item, open: true } : item))) : current));
    }
    goal.current = path;
  }, [only, page, root]);
  const pick = useCallback(({ path, part }: Omit<Spot, 'at'>) => reveal(path, part), [reveal]);

  const tools: Tools = {
    errors, busy, icons: sections[0].icons,
    set: (path, change) => {
      setRoot((current) => replaceAt(current, path, change));
      setChanged((current) => (current.includes(path) ? current : [...current, path]));
      setMessage('');
    },
    // Opening an item is not a change that needs saving.
    setOpen: (path, id, open) =>
      setRoot((current) => replaceAt(current, path, (value) => (value as Item[]).map((item) => (item.id === id && item.open !== open ? { ...item, open } : item)))),
    setProblem: (path, problem) =>
      setErrors((current) => ({ ...Object.fromEntries(Object.entries(current).filter(([name]) => name !== path)), ...(problem && { [path]: problem }) })),
    preview: (file) => {
      const url = URL.createObjectURL(file);
      previews.current.add(url);
      return url;
    },
  };

  async function save(event: FormEvent) {
    event.preventDefault();
    if (busy || !dirty) return;
    setBusy(true);
    setMessage('');
    setFailure('');
    setErrors({});
    let key = '';
    try {
      // Each section is saved on its own, so what is saved stays saved if a later one is refused.
      for (const section of sections) {
        key = section.key;
        if (!changed.some((path) => inside(path, key))) continue;
        const ready = await uploadAll(section.fields, root[key], '', (path, picture) => setRoot((current) => replaceAt(current, `${section.key}.${path}`, () => picture)));
        const reply = await staffSend<ContentSection>('PUT', `/admin/content/${key}`, { version: versions[key], data: toData(section.fields, ready) });
        const fresh = toForm(section.fields, reply.data);
        // Keep the same items open, so the form does not jump.
        for (const [name, value] of Object.entries(fresh)) {
          if (Array.isArray(value)) value.forEach((item, index) => Object.assign(item, { open: (ready[name] as Item[])[index].open, id: (ready[name] as Item[])[index].id }));
        }
        setRoot((current) => ({ ...current, [section.key]: fresh }));
        setSaved((current) => ({ ...current, [section.key]: fresh }));
        setVersions((current) => ({ ...current, [section.key]: reply.version }));
        setChanged((current) => current.filter((path) => !inside(path, section.key)));
      }
      setMessage('Saved. The website shows it now.');
    } catch (error) {
      const found = Object.fromEntries(Object.entries((error as RequestError).fieldErrors ?? {}).map(([path, problem]) => [`${key}.${path}`, problem]));
      setFailure(describeError(error));
      setErrors(found);
      const [first] = Object.keys(found);
      if (first) reveal(first);
    } finally {
      setBusy(false);
    }
  }

  function undo() {
    setRoot(saved);
    setChanged([]);
    setErrors({});
    setFailure('');
    setMessage('Your changes were undone.');
  }

  const partRow = (part: WebsitePart, number?: number) => {
    const open = openPart === part.id;
    const paths = part.fields.flatMap((field) => expand(field, root));
    const unsaved = changed.some((path) => paths.some((own) => inside(path, own)));
    const wrong = Object.keys(errors).some((path) => paths.some((own) => inside(path, own)));
    return (
      <li key={part.id} className={`panel ${open ? 'outline-2 outline-ember' : ''}`}>
        <h2>
          <button type="button" aria-expanded={open} aria-controls={`part-${part.id}`} className="flex min-h-14 w-full items-center gap-3 px-3 py-2 text-left font-sans -outline-offset-3"
            onClick={() => {
              setOpenPart(open ? null : part.id);
              if (!open) show({ part: part.id, path: expand(part.fields[0] ?? '', root)[0] });
            }}>
            {number && <span className="grid size-7 shrink-0 place-items-center rounded-full bg-forest text-sm font-bold text-white">{number}</span>}
            <span className="min-w-0 flex-1 text-lg font-bold leading-tight">{part.title}</span>
            {wrong ? <span className="text-problem">Check this</span> : unsaved && <span className="text-sm font-bold text-muted">Not saved</span>}
            <span className={open ? 'rotate-180' : ''}><ChevronDown /></span>
          </button>
        </h2>
        <div id={`part-${part.id}`} hidden={!open} className="space-y-4 border-t border-line p-3 sm:p-4">
          {open && (
            <>
              {(part.hint || part.link) && (
                <p className="panel-info px-3 py-2 leading-snug">{part.hint} {part.link && <a className="link" href={part.link.href}>{part.link.label}</a>}</p>
              )}
              {paths.map((path) => {
                const field = fieldAt(sections, path)!;
                // Menu names all share one label, so each says which page it is for.
                const label = path.endsWith('.menu') ? `Menu name: ${String(valueAt(root, path.replace(/menu$/, 'title')))}` : field.label;
                return <AnyField key={path} field={{ ...field, label }} path={path} value={valueAt(root, path)!} tools={tools} />;
              })}
            </>
          )}
        </div>
      </li>
    );
  };

  return (
    <div data-wide>
      <AdminHead title={title}>
        <a href={page.path} target="_blank" rel="noreferrer" className="btn btn-secondary"><ExternalIcon /> Open {only ? 'the page' : 'this page'}</a>
      </AdminHead>
      {!only && (
        <nav aria-label="Website pages" className="mb-3">
          <p className="mb-1.5 text-lg font-bold">1. Choose a page</p>
          <ul className="flex flex-wrap gap-1.5">
            {PAGES.map(({ id, title: name }) => (
              <li key={id}>
                <button type="button" aria-current={id === pageId ? 'page' : undefined} onClick={() => goToPage(id)}
                  className="btn btn-secondary px-3 aria-[current=page]:border-ember aria-[current=page]:bg-ember aria-[current=page]:text-white sm:px-4">{name}</button>
              </li>
            ))}
          </ul>
        </nav>
      )}
      <div role="group" aria-label="Show" className="mb-3 grid grid-cols-2 gap-1.5 xl:hidden">
        {(['form', 'preview'] as const).map((name) => (
          <button key={name} type="button" aria-pressed={showing === name} onClick={() => setShowing(name)}
            className="btn btn-secondary aria-pressed:border-forest aria-pressed:bg-forest aria-pressed:text-white">{name === 'form' ? 'Edit' : 'Preview'}</button>
        ))}
      </div>

      <div className="items-start gap-5 xl:grid xl:grid-cols-[25rem_minmax(0,1fr)]">
        <form ref={form} noValidate onSubmit={save} className={showing === 'form' ? '' : 'max-xl:hidden'}
          onFocus={(event) => {
            const path = (event.target as HTMLElement).closest<HTMLElement>('[data-path]')?.dataset.path;
            if (path && path !== spot?.path) show({ path, part: openPart ?? undefined });
          }}>
          {!only && <p className="mb-1.5 text-lg font-bold">2. Choose a part to change</p>}
          <ol className="space-y-2">{page.parts.map((part, index) => partRow(part, only ? undefined : index + 1))}</ol>
          {!only && page.id !== 'signin' && (
            <>
              <p className="mb-1.5 mt-4 text-lg font-bold">On every page</p>
              <ul className="space-y-2">{EVERYWHERE.map((part) => partRow(part))}</ul>
            </>
          )}
          {/* Stays in reach on long forms. */}
          <div className="sticky bottom-0 z-20 mt-3 border-t border-line bg-white py-3">
            <Feedback message={message} error={failure} />
            <div className="flex flex-wrap items-center gap-2">
              <button type="submit" className="btn btn-primary" disabled={busy || !dirty}>{busy ? 'Saving…' : 'Save changes'}</button>
              {dirty && !busy && <button type="button" className="btn btn-secondary" onClick={undo}>Undo changes</button>}
              <p role="status" className="text-muted">{dirty ? 'Not saved yet.' : 'Everything is saved.'}</p>
            </div>
          </div>
        </form>
        <div className={`h-[calc(100dvh-9rem)] min-h-96 xl:sticky xl:top-4 xl:h-[calc(100dvh-2rem)] ${showing === 'preview' ? '' : 'max-xl:hidden'}`}>
          <PreviewPane state={state} onPick={pick} />
        </div>
      </div>
    </div>
  );
}
