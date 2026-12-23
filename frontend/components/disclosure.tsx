'use client';

import { usePathname } from 'next/navigation';
import { type ReactNode, useEffect, useId, useRef, useState } from 'react';

/** A button that opens a panel. Escape, an outside click, leaving by Tab, or navigating closes it. */
export function Disclosure({ label, openLabel, buttonClass, panelClass, className, children }: {
  label: ReactNode; openLabel?: ReactNode; buttonClass: string; panelClass: string; className?: string; children: ReactNode;
}) {
  const id = useId();
  const pathname = usePathname();
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  // Remembering where it was opened closes the panel as soon as the address changes.
  const [openedAt, setOpenedAt] = useState<string | null>(null);
  const open = openedAt === pathname;

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpenedAt(null);
      trigger.current?.focus();
    };
    const onPointer = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpenedAt(null);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [open]);

  return (
    <div
      ref={root}
      className={className}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpenedAt(null);
      }}
    >
      <button
        ref={trigger} type="button" aria-expanded={open} aria-controls={id} className={buttonClass}
        onClick={() => setOpenedAt(open ? null : pathname)}
      >
        {open ? (openLabel ?? label) : label}
      </button>
      <div
        id={id} hidden={!open} className={panelClass}
        onClick={(event) => {
          if ((event.target as HTMLElement).closest('a')) setOpenedAt(null);
        }}
      >
        {children}
      </div>
    </div>
  );
}
