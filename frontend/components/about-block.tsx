import Link from 'next/link';
import { edit, part } from '@/lib/site';
import type { SiteContent } from '@/lib/types';
import { ArrowRight, CapIcon, FacebookIcon, NamedIcon } from './icons';
import { Photo } from './photo';
import { SectionHead } from './section-head';

export function AboutBlock({ site, more = false }: { site: SiteContent; more?: boolean }) {
  const { about, college, admission } = site;
  const pictured = Boolean(about.photoTall || about.photoRound || about.photoWide);
  return (
    <section {...part('about')} aria-labelledby="about-jcc" className={`shell grid items-center gap-x-10 gap-y-6 py-9 lg:py-14 ${pictured ? 'lg:grid-cols-[1fr_1.1fr]' : ''}`}>
      {pictured && (
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          <div className="flex flex-col gap-3 sm:gap-4">
            {about.photoTall && (
              <Photo image={about.photoTall} edit="about.photoTall" sizes="(min-width: 1024px) 280px, 50vw" className="min-h-0 w-full flex-1 rounded-[3.5rem] rounded-br-none object-cover object-bottom max-lg:h-52 lg:h-72" />
            )}
            {about.badge && (
              <p {...edit('about.badge')} className="flex items-center gap-3 bg-ember p-3 text-big font-bold leading-tight text-white leaf-[2.5rem] sm:p-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-ember sm:size-14 sm:[&_svg]:size-7"><CapIcon /></span>
                <span className="max-w-[9em] text-balance">{about.badge}</span>
              </p>
            )}
          </div>
          <div className="flex flex-col gap-3 sm:gap-4">
            {about.photoRound && (
              <div className="mx-auto aspect-square w-full max-w-60 rounded-full border-2 border-dashed border-ember p-2">
                <Photo image={about.photoRound} edit="about.photoRound" sizes="240px" className="size-full rounded-full object-cover" />
              </div>
            )}
            {about.photoWide && (
              <Photo image={about.photoWide} edit="about.photoWide" sizes="(min-width: 1024px) 280px, 50vw" className="h-32 w-full rounded-[3.5rem] rounded-tl-none object-cover sm:h-44" />
            )}
          </div>
        </div>
      )}
      <div>
        <SectionHead path="about." id="about-jcc" tag={about.tag} title={about.title}>{about.text}</SectionHead>
        <div className={`mt-5 grid gap-4 ${about.note ? 'sm:grid-cols-[1fr_12.5rem]' : ''}`}>
          <ul className="space-y-4">
            {about.points.map((point, index) => (
              <li key={index} {...edit(`about.points.${index}`)} className="flex gap-3">
                <span className="grid size-14 shrink-0 place-items-center rounded-full bg-ember text-white shadow-[-4px_4px_0_0_var(--color-mint)] [&_svg]:size-7"><NamedIcon name={point.icon} /></span>
                <div className="min-w-0"><h3 {...edit(`about.points.${index}.title`)} className="text-xl font-bold leading-tight">{point.title}</h3><p {...edit(`about.points.${index}.text`)} className="mt-0.5 leading-snug text-muted">{point.text}</p></div>
              </li>
            ))}
          </ul>
          {about.note && <p {...edit('about.note')} className="self-start rounded-[1.25rem] rounded-br-none bg-forest p-4 leading-snug text-white">{about.note}</p>}
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-line pt-5">
          {more ? <Link href="/about" {...edit('about.button')} className="btn btn-primary">{about.button} <ArrowRight /></Link>
            : <Link href="/admissions" {...edit('admission.button')} className="btn btn-primary">{admission.button} <ArrowRight /></Link>}
          {college.facebook && (
            <a href={college.facebook} {...edit('college.facebook')} className="group flex items-center gap-3">
              <span className="grid size-12 place-items-center rounded-full bg-forest text-white shadow-[-4px_4px_0_0_var(--color-mint)]"><FacebookIcon /></span>
              <span className="leading-tight"><span className="block text-muted">Message us</span><span className="text-lg font-bold text-forest group-hover:underline">on Facebook</span></span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}

const COLUMNS = ['', '', 'grid-cols-2', 'grid-cols-2 lg:grid-cols-3', 'grid-cols-2 lg:grid-cols-4'];

export function FactBand({ facts }: { facts: SiteContent['facts'] }) {
  if (!facts.items.length) return null;
  return (
    <section {...part('facts')} aria-label="Facts about the college" className="on-dark relative bg-forest text-white">
      {facts.image && <Photo image={facts.image} edit="facts.image" alt="" sizes="100vw" className="absolute inset-0 size-full object-cover opacity-15" />}
      <ul className={`shell relative grid gap-x-3 gap-y-5 py-6 lg:py-8 ${COLUMNS[facts.items.length]}`}>
        {facts.items.map(({ icon, value, label }, index) => (
          <li key={index} {...edit(`facts.items.${index}`)} className="flex min-w-0 items-center gap-3 max-sm:flex-col max-sm:gap-1.5 max-sm:text-center lg:justify-center lg:gap-5">
            <span aria-hidden="true" className="relative grid size-14 shrink-0 place-items-center lg:size-18">
              <span className="absolute inset-0 translate-x-1.5 translate-y-1.5 rounded-[45%_55%_65%_35%/40%_45%_55%_60%] border-2 border-white" />
              <span className="absolute inset-0 rounded-[45%_55%_65%_35%/40%_45%_55%_60%] bg-ember" />
              <span className="relative text-white [&_svg]:size-7 lg:[&_svg]:size-9"><NamedIcon name={icon} /></span>
            </span>
            <p className="min-w-0 font-head text-3xl font-black leading-none lg:text-4xl"><span {...edit(`facts.items.${index}.value`)}>{value}</span> <span {...edit(`facts.items.${index}.label`)} className="mt-1 block font-sans text-base font-bold leading-tight">{label}</span></p>
          </li>
        ))}
      </ul>
    </section>
  );
}
