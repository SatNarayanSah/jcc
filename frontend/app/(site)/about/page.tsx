import { AboutView } from '@/components/views/about-view';
import { pageMetadata, requireSite } from '@/lib/content';

export const generateMetadata = () => pageMetadata('about');

export default async function About() {
  return <AboutView site={await requireSite()} />;
}
