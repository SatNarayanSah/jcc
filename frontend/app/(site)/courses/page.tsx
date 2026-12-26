import { CoursesView } from '@/components/views/courses-view';
import { firstParam } from '@/lib/api';
import { pageMetadata, requireSite } from '@/lib/content';

export const generateMetadata = () => pageMetadata('courses');

export default async function Courses({ searchParams }: PageProps<'/courses'>) {
  const [site, { course }] = await Promise.all([requireSite(), searchParams]);
  return <CoursesView site={site} wanted={firstParam(course)} />;
}
