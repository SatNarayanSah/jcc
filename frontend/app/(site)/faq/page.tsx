import { FaqView } from '@/components/views/faq-view';
import { pageMetadata, requireSite } from '@/lib/content';

export const generateMetadata = () => pageMetadata('faq');

export default async function Faq() {
  return <FaqView site={await requireSite()} />;
}
