import Link from 'next/link';
import type { ReactNode } from 'react';
import { edit, part } from '@/lib/site';
import type { SiteContent } from '@/lib/types';
import { ArrowRight, FacebookIcon, NamedIcon } from './icons';
import { Photo } from './photo';
import { SectionHead } from './section-head';

type Admission = SiteContent['admission'];

/** White cards with a half circle on the left, for a green background. */
export function AdmissionSteps({ steps }: { steps: Admission['steps'] }) {
  return (
    <ol className="grid gap-3">
      {steps.map(({ icon, title, text }, index) => (
        <li key={index} {...edit(`admission.steps.${index}`)} className="flex items-center gap-3 overflow-hidden bg-white py-3 pr-5 text-ink leaf-[2.5rem]">
          <span className="grid h-16 w-14 shrink-0 place-items-center rounded-r-full bg-ember text-white [&_svg]:size-7"><NamedIcon name={icon} /></span>
          <div className="min-w-0">
            <h3 className="text-lg font-bold leading-tight">{index + 1}. <span {...edit(`admission.steps.${index}.title`)}>{title}</span></h3>
            <p {...edit(`admission.steps.${index}.text`)} className="leading-snug text-muted">{text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function StepsSection({ admission }: { admission: Admission }) {
  const { stepsImage: image } = admission;
  return (
    <section {...part('steps')} aria-labelledby="steps" className="on-dark bg-forest text-white">
      <div className={`shell grid items-center gap-x-12 gap-y-6 py-9 lg:py-14 ${image ? 'lg:grid-cols-[1.1fr_1fr]' : ''}`}>
        <div>
          <SectionHead dark path="admission.steps" id="steps" tag={admission.stepsTag} title={admission.stepsTitle}>{admission.stepsText}</SectionHead>
          <div className="mt-5"><AdmissionSteps steps={admission.steps} /></div>
        </div>
        {image && (
          <div className="relative mb-3 ml-3 hidden lg:block">
            <Photo image={image} edit="admission.stepsImage" sizes="560px" className="h-96 w-full rounded-[6rem] rounded-tr-none object-cover" />
            <span className="absolute inset-0 -translate-x-3 translate-y-3 rounded-[6rem] rounded-tr-none border-4 border-ember" />
          </div>
        )}
      </div>
    </section>
  );
}

/** The one main action of the site, the same on every page that offers it. */
export function AskPanel({ title, button, path, children, className = '' }: { title: string; button: string; path: string; children: ReactNode; className?: string }) {
  return (
    <section {...part('ask')} aria-labelledby="ask" className={`on-dark bg-ember p-2 text-white leaf-[2.75rem] ${className}`}>
      <div className="flex h-full flex-col items-start gap-3 border-4 border-double border-white p-5 leaf-[2.25rem] lg:p-6">
        <h2 id="ask" {...edit(`${path}.panelTitle`)} className="text-title font-black">{title}</h2>
        <div {...edit(`${path}.panelText`)} className="text-big font-bold leading-snug">{children}</div>
        <Link href="/admissions" {...edit('admission.button')} className="btn btn-accent mt-auto">{button} <ArrowRight /></Link>
      </div>
    </section>
  );
}

/** The orange panel standing on a wide photo, before the footer. */
export function AskBand({ site: { admission, college } }: { site: SiteContent }) {
  return (
    <div {...part('ask')} className="relative bg-mint">
      {admission.panelImage && <Photo image={admission.panelImage} edit="admission.panelImage" alt="" sizes="100vw" className="absolute inset-0 size-full object-cover" />}
      <div className={`shell relative flex justify-end pb-6 sm:py-8 ${admission.panelImage ? 'pt-24' : 'pt-6'}`}>
        <AskPanel path="admission" title={admission.panelTitle} button={admission.button} className="w-full max-w-lg">
          <p>{admission.panelText}</p>
          {college.facebook && <p className="mt-2 flex items-center gap-2"><FacebookIcon /> <span>Or write to us <a href={college.facebook} className="underline underline-offset-4 hover:no-underline">on Facebook</a>.</span></p>}
        </AskPanel>
      </div>
    </div>
  );
}
