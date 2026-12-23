'use client';

import { type KeyboardEvent, useEffect, useId, useRef, useState } from 'react';
import type { FieldControl } from './field';
import { CheckIcon, ChevronDown } from './icons';

export interface DropdownOption { value: string; label: string }

/** Turns a { value: label } record, such as CATEGORY_LABELS, into options. */
export const toOptions = (labels: Record<string, string>): DropdownOption[] =>
  Object.entries(labels).map(([value, label]) => ({ value, label }));

/**
 * The site's replacement for <select>. Give it `value` to control it, or `defaultValue` to let it keep its own.
 * With a `name`, its value is part of the form's FormData. Pair it with a <label htmlFor={id}>, or use it in <Field>.
 *
 * Keys follow the ARIA select-only combobox pattern: arrows, Home, End, Enter, Space, Escape, Tab and typing a word.
 */
export function Dropdown({ label, options, value, defaultValue, onChange, className = '', name, id, ...aria }: {
  /** Names the open list for screen readers; use the same words as the visible label. */
  label: string;
  options: DropdownOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  className?: string;
} & Omit<FieldControl, 'name'> & { name?: string }) {
  const listId = useId();
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const typed = useRef({ text: '', at: 0 });
  const [own, setOwn] = useState(defaultValue ?? options[0]?.value ?? '');
  const [open, setOpen] = useState(false);
  const [above, setAbove] = useState(false);
  const [active, setActive] = useState(0);

  const current = value ?? own;
  const selected = Math.max(0, options.findIndex((option) => option.value === current));

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', onPointer);
    return () => document.removeEventListener('pointerdown', onPointer);
  }, [open]);

  useEffect(() => {
    if (open) list.current?.children[active]?.scrollIntoView({ block: 'nearest' });
  }, [open, active]);

  function show(index = selected) {
    const box = trigger.current!.getBoundingClientRect();
    const below = window.innerHeight - box.bottom;
    // 44px per option plus the frame, up to the list's own maximum height (max-h-72).
    const needed = Math.min(options.length * 44 + 10, 288) + 8;
    setAbove(below < needed && box.top > below);
    setActive(index);
    setOpen(true);
    // Safari does not focus a button when it is clicked, and the keys need focus here.
    trigger.current!.focus();
  }

  function choose(index: number) {
    setOpen(false);
    const option = options[index];
    if (!option || option.value === current) return;
    setOwn(option.value);
    onChange?.(option.value);
  }

  /** Finds the option starting with what was typed; repeating one letter steps through its matches. */
  function match(key: string): number {
    const now = Date.now();
    const text = (now - typed.current.at < 700 ? typed.current.text : '') + key.toLowerCase();
    typed.current = { text, at: now };
    const repeated = [...text].every((letter) => letter === text[0]);
    const wanted = repeated ? text[0] : text;
    const from = (open ? active : selected) + (repeated ? 1 : 0);
    const order = options.map((_, step) => (from + step) % options.length);
    return order.find((index) => options[index].label.toLowerCase().startsWith(wanted)) ?? -1;
  }

  function onKeyDown(event: KeyboardEvent) {
    const { key } = event;
    if (event.ctrlKey || event.metaKey) return;
    const last = options.length - 1;
    const typing = key.length === 1 && key !== ' ';
    if (typing) {
      const found = match(key);
      if (found >= 0) show(found);
      return;
    }
    if (!open) {
      if (!['ArrowDown', 'ArrowUp', 'Home', 'End', 'Enter', ' '].includes(key)) return;
      event.preventDefault();
      return show(key === 'Home' ? 0 : key === 'End' ? last : selected);
    }
    // Tab keeps the highlighted option and moves on, as a native list does.
    if (key === 'Tab') return choose(active);
    const moves: Record<string, () => void> = {
      ArrowDown: () => setActive(Math.min(active + 1, last)),
      ArrowUp: () => setActive(Math.max(active - 1, 0)),
      Home: () => setActive(0),
      End: () => setActive(last),
      Enter: () => choose(active),
      ' ': () => choose(active),
      Escape: () => setOpen(false),
    };
    if (!moves[key]) return;
    event.preventDefault();
    moves[key]();
  }

  return (
    <div ref={root} className={`relative ${className}`}>
      <button
        {...aria} ref={trigger} id={id} name={name} type="button" role="combobox"
        aria-haspopup="listbox" aria-expanded={open} aria-controls={open ? listId : undefined}
        aria-activedescendant={open ? `${listId}-${active}` : undefined}
        onClick={() => (open ? setOpen(false) : show())} onKeyDown={onKeyDown}
        // Some browsers click a button when Space is released, which would undo the key press above.
        onKeyUp={(event) => event.key === ' ' && event.preventDefault()}
        onBlur={() => setOpen(false)}
        className="input flex items-center justify-between gap-2 text-left hover:border-forest aria-expanded:border-forest"
      >
        <span className="truncate">{options[selected]?.label}</span>
        <span className={`text-forest transition-transform duration-150 motion-reduce:transition-none ${open ? 'rotate-180' : ''}`}><ChevronDown /></span>
      </button>
      {name && <input type="hidden" name={name} value={current} />}
      {open && (
        <ul
          ref={list} id={listId} role="listbox" aria-label={label}
          // Keeps focus on the button, so pressing an option or the scrollbar does not close the list first.
          onMouseDown={(event) => event.preventDefault()}
          className={`absolute inset-x-0 z-30 max-h-72 overflow-y-auto rounded-md border border-forest bg-white p-1 shadow-lg motion-safe:animate-menu ${above ? 'bottom-full mb-1' : 'top-full mt-1'}`}
        >
          {options.map((option, index) => (
            <li
              key={option.value} id={`${listId}-${index}`} role="option" aria-selected={index === selected}
              onClick={() => choose(index)} onPointerMove={() => index !== active && setActive(index)}
              className={`flex min-h-11 cursor-pointer items-center justify-between gap-2 rounded-sm px-3 py-2 leading-tight ${index === active ? 'bg-mint text-forest-deep' : ''} ${index === selected ? 'font-semibold' : ''}`}
            >
              {option.label}
              {index === selected && <CheckIcon />}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
