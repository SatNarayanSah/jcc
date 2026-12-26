import { type ReactNode } from 'react';
import { BookIcon } from './icons';

/** Turns `*words*` in a title into a highlight. */
export const Highlight = ({ text }: { text: string }) => text.split('*').map((part, index) => (index % 2 ? <em key={index}>{part}</em> : part));

export function Tagline({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <p className={`inline-flex items-center gap-2 border-b-2 border-ember pb-0.5 text-sm font-bold uppercase tracking-[0.2em] sm:text-base ${dark ? 'text-white' : 'text-forest [&_svg]:text-ember'}`}>
      <BookIcon /> {children}
    </p>
  );
}

/** A short label, then the heading. */
export function SectionHead({ tag, title, id, children, center = false, dark = false }: {
  tag: string; title: string; id: string; children?: ReactNode; center?: boolean; dark?: boolean;
}) {
  return (
    <div className={center ? 'mx-auto mb-6 max-w-2xl text-center lg:mb-8' : ''}>
      <Tagline dark={dark}>{tag}</Tagline>
      <h2 id={id} className="mt-2 text-heading font-black"><Highlight text={title} /></h2>
      {children && <p className={`mt-2 text-lg leading-snug ${dark ? 'text-white/90' : 'text-muted'}`}>{children}</p>}
    </div>
  );
}
