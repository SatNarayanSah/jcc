import { type ReactNode } from 'react';
import { edit } from '@/lib/site';
import { BookIcon } from './icons';

/** Turns `*words*` in a title into a highlight. */
export const Highlight = ({ text }: { text: string }) => text.split('*').map((part, index) => (index % 2 ? <em key={index}>{part}</em> : part));

export function Tagline({ children, dark = false, path }: { children: ReactNode; dark?: boolean; path?: string }) {
  return (
    <p data-edit={path} className={`inline-flex items-center gap-2 border-b-2 border-ember pb-0.5 text-sm font-bold uppercase tracking-[0.2em] sm:text-base ${dark ? 'text-white' : 'text-forest [&_svg]:text-ember'}`}>
      <BookIcon /> {children}
    </p>
  );
}

/** A short label, then the heading. `path` is where its words are stored: `about.` or `home.courses` before Tag, Title and Text. */
export function SectionHead({ tag, title, id, children, path, center = false, dark = false }: {
  tag: string; path: string; title: string; id: string; children?: ReactNode; center?: boolean; dark?: boolean;
}) {
  const field = (name: string) => path + (path.endsWith('.') ? name.toLowerCase() : name);
  return (
    <div className={center ? 'mx-auto mb-6 max-w-2xl text-center lg:mb-8' : ''}>
      <Tagline dark={dark} path={field('Tag')}>{tag}</Tagline>
      <h2 id={id} {...edit(field('Title'))} className="mt-2 text-heading font-black"><Highlight text={title} /></h2>
      {children && <p {...edit(field('Text'))} className={`mt-2 text-lg leading-snug ${dark ? 'text-white/90' : 'text-muted'}`}>{children}</p>}
    </div>
  );
}
