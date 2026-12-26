import { ContactView } from '@/components/views/contact-view';
import { pageMetadata, requireSite } from '@/lib/content';

export const generateMetadata = () => pageMetadata('contact');

export default async function Contact() {
  return <ContactView site={await requireSite()} />;
}
