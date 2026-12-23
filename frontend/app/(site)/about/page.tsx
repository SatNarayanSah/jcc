import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHead } from '@/components/site-shell';
import { college, courses } from '@/lib/college';

export const metadata: Metadata = {
  title: 'About the college',
  description: 'What Janakpur Community College teaches and how to reach it.',
  alternates: { canonical: '/about' },
};

export default function About() {
  return (
    <>
      <PageHead title="About the college">
        {college.name} is a college in Janakpur, Dhanusha, Nepal{college.founded && `, founded in ${college.founded}`}.
      </PageHead>
      <section aria-labelledby="teach" className="shell">
        <h2 id="teach" className="text-section font-bold text-forest">What we teach</h2>
        <ul className="mt-2 max-w-3xl divide-y divide-line border-y border-line">
          {courses.map((course) => (
            <li key={course.slug} className="py-3">
              <h3 className="font-semibold text-forest">{course.name}</h3>
              <p>{course.about}</p>
            </li>
          ))}
        </ul>
        <p className="mt-3"><Link href="/courses" className="link">Compare the courses</Link> or <Link href="/admissions" className="link">ask about admission</Link>.</p>
      </section>
    </>
  );
}
