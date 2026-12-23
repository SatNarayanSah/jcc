import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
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
  ways.push(['Facebook', <a key="facebook" className="link" href={college.facebook}>Message the college on Facebook</a>]);
  ways.push(['Admission', <Link key="admission" className="link" href="/admissions">Ask about admission</Link>]);

  return (
    <>
      <PageHead title="Contact the college">Choose whichever way suits you.</PageHead>
      <dl className="shell">
        {ways.map(([label, value]) => (
          <div key={label} className="grid max-w-3xl border-t border-line py-3 last:border-b sm:grid-cols-[9rem_1fr]">
            <dt className="font-semibold text-muted">{label}</dt>
            <dd className="[overflow-wrap:anywhere]">{value}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}
