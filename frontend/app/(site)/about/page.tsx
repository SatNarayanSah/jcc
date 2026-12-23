import type { Metadata } from 'next';
import Link from 'next/link';
import { CoursePanels } from '@/components/course-art';
import { PageHead } from '@/components/site-shell';
import { college } from '@/lib/college';

export const metadata: Metadata = {
  title: 'About the college',
  description: 'What Janakpur Community College teaches and how to reach it.',
  alternates: { canonical: '/about' },
};

export default function About() {
  return (
    <>
      <PageHead title="About the college" art="fish">
        {college.name} is a college in Janakpur, Dhanusha, Nepal{college.founded && `, founded in ${college.founded}`}.
      </PageHead>
      <section aria-labelledby="teach">
        <h2 id="teach" className="shell pb-4 text-section font-bold text-forest">What we teach</h2>
        <CoursePanels />
      </section>
      <section aria-labelledby="art" className="shell grid gap-5 py-12 md:grid-cols-[auto_1fr] md:items-center md:gap-10 lg:py-16">
        <span className="w-fit rounded-md bg-forest p-4"><img src="/art/lotus.svg" alt="" width={240} height={240} loading="lazy" className="size-32 lg:size-44" /></span>
        <div>
          <h2 id="art" className="text-section font-bold text-forest">The drawings on this site</h2>
          <p className="mt-3 max-w-[60ch] text-lg">
            They are inspired by Mithila painting, the art tradition of the region around Janakpur. Fish, birds, lotus flowers
            and patterned borders are common in it.
          </p>
          <Link href="/admissions" className="btn btn-primary mt-5">Ask about admission</Link>
        </div>
      </section>
    </>
  );
}
