import Link from 'next/link';
import type { ReactNode } from 'react';

const STEPS = [
  ['Choose a course', 'Compare what each one covers and who can apply. You can also stay undecided.'],
  ['Send your question', 'Leave your name and phone number. Ask about eligibility, documents, fees or dates.'],
  ['Hear from the college', 'Staff use your details only to contact you about admission.'],
];

/** Takes its colours from the panel around it. `wide` puts the steps side by side. */
export function AdmissionSteps({ wide = false }: { wide?: boolean }) {
  return (
    <ol className={`grid gap-3 ${wide ? 'md:grid-cols-3 md:gap-6' : ''}`}>
      {STEPS.map(([title, detail], index) => (
        <li key={title} className="flex gap-3">
          <span aria-hidden="true" className="grid size-7 shrink-0 place-items-center rounded-full bg-flame font-bold leading-none text-forest-deep">{index + 1}</span>
          <div>
            <h3 className="text-lg font-semibold leading-7">{title}</h3>
            <p className="leading-snug">{detail}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** The one main action of the site, the same on every page that offers it. */
export function AskPanel({ title = 'Ask about admission', children, className = '', wide = false }: {
  title?: string; children: ReactNode; className?: string; wide?: boolean;
}) {
  return (
    <section aria-labelledby="ask" className={`on-dark page bg-forest text-white flex flex-col items-start gap-3 p-4 lg:p-5 ${className}`}>
      <h2 id="ask" className="text-section font-semibold">{title}</h2>
      {children}
      <Link href="/admissions" className={`btn btn-accent mt-auto w-full ${wide ? 'md:w-auto' : ''}`}>Ask about admission</Link>
    </section>
  );
}
