import { AdmissionsView } from '@/components/views/admissions-view';
import { firstParam } from '@/lib/api';
import { pageMetadata, requireSite } from '@/lib/content';

export const generateMetadata = () => pageMetadata('admissions');

export default async function Admissions({ searchParams }: PageProps<'/admissions'>) {
  const [site, { course }] = await Promise.all([requireSite(), searchParams]);
  return <AdmissionsView site={site} chosen={firstParam(course)} />;
}
