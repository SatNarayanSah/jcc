import type { ReactNode } from 'react';
import { ClockIcon, FacebookIcon, MailIcon, PhoneIcon, PlaceIcon } from '@/components/icons';
import { InquiryForm } from '@/components/inquiry-form';
import { Photo } from '@/components/photo';
import { SectionHead } from '@/components/section-head';
import { PageBanner } from '@/components/site-frame';
import { edit, part, telephone } from '@/lib/site';
import type { SiteContent } from '@/lib/types';


export function ContactView({ site }: { site: SiteContent }) {
  const { college, contact, courses } = site;
  const ways: [typeof PlaceIcon, string, ReactNode, string][] = [
    [PlaceIcon, 'Address', <>{college.address}{college.directionsUrl && <> <a className="link" href={college.directionsUrl}>Get directions</a></>}</>, 'address'],
  ];
  if (college.phone) ways.push([PhoneIcon, 'Phone', <a key="phone" className="link" href={telephone(college.phone)}>Call {college.phone}</a>, 'phone']);
  if (college.email) ways.push([MailIcon, 'Email', <a key="email" className="link" href={`mailto:${college.email}`}>{college.email}</a>, 'email']);
  if (college.officeHours) ways.push([ClockIcon, 'Office hours', college.officeHours, 'officeHours']);
  if (college.facebook) ways.push([FacebookIcon, 'Facebook', <a key="facebook" className="link" href={college.facebook}>Write to the college</a>, 'facebook']);

  return (
    <>
      <PageBanner site={site} page="contact" />
      <div className="shell space-y-7 py-7 lg:space-y-9 lg:py-11">
        <ul {...part('ways')} className="flex flex-wrap justify-center gap-4 lg:gap-6">
          {ways.map(([Icon, label, value, field]) => (
            <li key={label} {...edit(`college.${field}`)} className="flex min-w-0 flex-[1_1_15rem] items-center gap-4 border-b-8 border-forest bg-white p-4 shadow-soft leaf-[2.5rem] sm:max-w-sm sm:flex-col sm:gap-2 sm:text-center">
              <span className="shrink-0 rounded-[1.75rem] border-3 border-forest p-2"><span className="grid size-12 place-items-center rounded-[1.25rem] bg-forest text-white [&_svg]:size-7"><Icon /></span></span>
              <div className="min-w-0"><h2 className="text-xl font-bold leading-tight">{label}</h2><p className="[overflow-wrap:anywhere]">{value}</p></div>
            </li>
          ))}
        </ul>
        <section {...part('form')} aria-labelledby="ask" className={`grid overflow-hidden rounded-[1.5rem] bg-white shadow-soft ${contact.image ? 'lg:grid-cols-[1fr_1.35fr]' : ''}`}>
          {contact.image && (
            <div className="relative hidden bg-forest lg:block">
              <span className="absolute inset-0 bg-white [clip-path:polygon(10%_0,100%_0,100%_100%,10%_100%,2%_50%)]" />
              <Photo image={contact.image} edit="contact.image" sizes="520px" className="absolute inset-0 size-full object-cover [clip-path:polygon(13%_0,100%_0,100%_100%,13%_100%,5%_50%)]" />
            </div>
          )}
          <div>
            <div className="px-4 pt-5 lg:px-7 lg:pt-7"><SectionHead path="contact." id="ask" tag={contact.tag} title={contact.title} /></div>
            <InquiryForm bare programs={courses.items.map((course) => course.name)} selected="" />
          </div>
        </section>
      </div>
    </>
  );
}
