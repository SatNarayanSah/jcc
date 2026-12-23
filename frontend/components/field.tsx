import type { ReactNode } from 'react';

export interface FieldControl { id: string; name: string; 'aria-invalid'?: true; 'aria-describedby'?: string }

/** Label, hint and error, wired to whichever control it wraps. */
export function Field({ name, label, hint, error, optional = false, prefix = '', children }: {
  name: string; label: string; hint?: ReactNode; error?: string; optional?: boolean; prefix?: string;
  children: (control: FieldControl) => ReactNode;
}) {
  const id = `${prefix}${name}`;
  const described = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ');
  return (
    <div>
      <label htmlFor={id} className="font-semibold">
        {label}{optional && <span className="font-normal text-muted"> (optional)</span>}
      </label>
      {hint && <p id={`${id}-hint`} className="text-sm text-muted">{hint}</p>}
      <div className="mt-1">
        {children({ id, name, 'aria-invalid': error ? true : undefined, 'aria-describedby': described || undefined })}
      </div>
      {error && <p id={`${id}-error`} className="mt-1 font-medium text-danger">{error}</p>}
    </div>
  );
}

export function FormMessage({ children }: { children?: ReactNode }) {
  return (
    // Always present so its text is announced; out of the flow while empty so it leaves no gap.
    <div role="alert" className={children ? undefined : 'absolute'}>
      {children && <p className="rounded-lg border border-danger bg-white p-3 font-medium text-danger">{children}</p>}
    </div>
  );
}

/** Moves focus to the first field with an error, in the order shown on the page. */
export function focusFirstError(form: HTMLFormElement, errors: Record<string, string>) {
  // Wait for the messages to render so they are announced with the field.
  requestAnimationFrame(() => {
    const first = Array.from(form.elements).find((element) => (element as HTMLInputElement).name in errors);
    (first as HTMLElement | undefined)?.focus();
  });
}
