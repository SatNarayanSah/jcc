'use client';

import Link from 'next/link';
import { type ReactNode, useEffect, useRef, useState } from 'react';
import { describeError } from './hooks';

export function AdminHead({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
      <h1 className="text-section font-bold text-forest">{title}</h1>
      {children && <div className="flex flex-wrap gap-2">{children}</div>}
    </div>
  );
}

export const panel = 'rounded-md border border-line bg-white';

/** Loading, failed and empty states for a list or record. */
export function LoadState({ loading, error, onRetry, empty }: {
  loading: boolean; error: string; onRetry: () => void; empty?: ReactNode;
}) {
  if (error) {
    return (
      <div role="alert" className={`${panel} p-4`}>
        <p>{error}</p>
        <button type="button" className="btn btn-secondary mt-3" onClick={onRetry}>Try again</button>
      </div>
    );
  }
  if (loading) return <p role="status" className={`${panel} p-4 text-muted`}>Loading…</p>;
  return empty ? <div className={`${panel} p-4`}>{empty}</div> : null;
}

export function StatusLabel({ tone, children }: { tone: 'strong' | 'plain' | 'quiet'; children: ReactNode }) {
  const tones = {
    strong: 'border-forest bg-forest text-white', plain: 'border-forest bg-leaf text-forest', quiet: 'border-line bg-paper text-muted',
  };
  return <span className={`inline-block rounded-md border px-2 py-0.5 text-sm font-semibold ${tones[tone]}`}>{children}</span>;
}

/** Announced feedback for actions that do not change page. */
export function Feedback({ message, error }: { message: string; error: string }) {
  return (
    <>
      <div role="status">{message && <p className="mb-3 rounded-lg border border-forest bg-leaf p-3 font-medium text-forest">{message}</p>}</div>
      <div role="alert">
        {error && (
          <p className="mb-3 rounded-lg border border-danger bg-white p-3 font-medium text-danger">
            {error} {error.startsWith('Your session') && <a className="link" href="/admin/login" target="_blank" rel="noreferrer">Sign in (new tab)</a>}
          </p>
        )}
      </div>
    </>
  );
}

/** Runs one action at a time and reports how it went. */
export function useAction() {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  async function run(action: () => Promise<unknown>, done = ''): Promise<boolean> {
    if (busy) return false;
    setBusy(true);
    setMessage('');
    setError('');
    try {
      await action();
      setMessage(done);
      return true;
    } catch (failure) {
      setError(describeError(failure));
      return false;
    } finally {
      setBusy(false);
    }
  }
  return { busy, message, error, run };
}

/** A modal that asks before something is permanently deleted. */
export function ConfirmDelete({ title, detail, busy, onCancel, onConfirm }: {
  title: string; detail: string; busy: boolean; onCancel: () => void; onConfirm: () => void;
}) {
  return (
    <Modal title={title} onClose={onCancel}>
      <p className="[overflow-wrap:anywhere]">{detail}</p>
      <div className="mt-4 flex flex-wrap justify-end gap-2">
        <button type="button" className="btn btn-secondary" onClick={onCancel}>Keep it</button>
        <button type="button" className="btn btn-danger" disabled={busy} onClick={onConfirm}>{busy ? 'Deleting…' : 'Delete permanently'}</button>
      </div>
    </Modal>
  );
}

export function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const element = dialog.current;
    const opener = document.activeElement as HTMLElement | null;
    element?.showModal();
    return () => {
      element?.close();
      if (opener?.isConnected) opener.focus();
    };
  }, []);
  return (
    <dialog
      ref={dialog} aria-label={title}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100vw-2rem)] max-w-lg overflow-y-auto rounded-lg border border-line bg-white p-4 text-ink backdrop:bg-black/50 motion-safe:animate-menu sm:p-5"
    >
      <h2 className="mb-2 text-2xl font-bold text-forest">{title}</h2>
      {children}
    </dialog>
  );
}

export function Pager({ page, pageSize, total, onPage }: { page: number; pageSize: number; total: number; onPage: (page: number) => void }) {
  const pages = Math.max(1, Math.ceil(total / pageSize));
  if (pages === 1 && page === 1) return null;
  return (
    <nav aria-label="Pages" className="mt-4 flex items-center justify-between gap-3">
      <button type="button" className="btn btn-secondary" disabled={page <= 1} onClick={() => onPage(Math.min(page - 1, pages))}>Previous</button>
      <p className="text-sm text-muted">Page {page} of {pages} ({total} in total)</p>
      <button type="button" className="btn btn-secondary" disabled={page >= pages} onClick={() => onPage(page + 1)}>Next</button>
    </nav>
  );
}

export function FilterSelect({ id, label, value, options, all, onChange }: {
  id: string; label: string; value: string; options: Record<string, string>; all: string; onChange: (value: string) => void;
}) {
  return (
    <div>
      <label htmlFor={id} className="font-semibold">{label}</label>
      <select id={id} value={value in options ? value : ''} onChange={(event) => onChange(event.target.value)} className="input mt-1">
        <option value="">{all}</option>
        {Object.entries(options).map(([key, text]) => <option key={key} value={key}>{text}</option>)}
      </select>
    </div>
  );
}

export const BackLink = ({ href, children }: { href: string; children: ReactNode }) => (
  <Link href={href} className="link mb-2 inline-flex min-h-11 items-center">{children}</Link>
);
