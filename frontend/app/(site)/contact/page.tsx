import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { ExternalIcon } from '@/components/icons';
import { PageHead } from '@/components/site-shell';
import { college } from '@/lib/college';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'How to reach Janakpur Community College.',
  alternates: { canonical: '/contact' },
};

export default function Contact() {
  const ways: [string, ReactNode][] = [];
  if (college.phone) ways.push(['Phone', <a key="phone" className="link" href={`tel:${college.phone.replace(/[^+\d]/g, '')}`}>Call {college.phone}</a>]);
  if (college.email) ways.push(['Email', <a key="email" className="link" href={`mailto:${college.email}`}>{college.email}</a>]);
  if (college.address) {
    ways.push(['Address', <>{college.address}{college.directionsUrl && <> <a className="link" href={college.directionsUrl}>Get directions</a></>}</>]);
  }
  if (college.officeHours) ways.push(['Office hours', college.officeHours]);

  return (
    <>
      <PageHead title="Contact the college" art="fish">Choose whichever way suits you.</PageHead>
      <div className="shell pb-12 lg:pb-16">
        {ways.length > 0 && (
          <dl className="mb-8 text-lg">
            {ways.map(([label, value]) => (
              <div key={label} className="grid max-w-3xl border-t border-line py-4 last:border-b sm:grid-cols-[9rem_1fr]">
                <dt className="font-semibold text-muted">{label}</dt>
                <dd className="[overflow-wrap:anywhere]">{value}</dd>
              </div>
            ))}
          </dl>
        )}
        <div className="grid gap-4 md:grid-cols-[3fr_2fr]">
          <section aria-labelledby="admission" className="flex flex-col items-start rounded-md bg-sun p-6 text-forest-deep lg:p-9">
            <h2 id="admission" className="text-section font-bold">Questions about admission</h2>
            <p className="mb-6 mt-2 max-w-[42ch] text-lg">Send your question with a phone number, and the college can contact you.</p>
            <Link className="btn btn-primary mt-auto" href="/admissions">Ask about admission</Link>
          </section>
          <section aria-labelledby="else" className="flex flex-col items-start rounded-md bg-mint p-6 text-forest-deep lg:p-9">
            <h2 id="else" className="text-section font-bold">Anything else</h2>
            <p className="mb-6 mt-2 max-w-[36ch] text-lg">Write to the college on its Facebook page.</p>
            <a className="btn btn-secondary mt-auto" href={college.facebook}><ExternalIcon /> Open Facebook page</a>
          </section>
        </div>
      </div>
    </>
  );
}
