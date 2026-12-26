import Link from 'next/link';
import { AskPanel } from '@/components/admission-steps';
import { ChevronDown, QuestionIcon } from '@/components/icons';
import { SectionHead } from '@/components/section-head';
import { PageHead } from '@/components/site-shell';
import { pageMetadata, requireSite } from '@/lib/content';

export const generateMetadata = () => pageMetadata('faq');

export default async function Faq() {
  const { faq, admission } = await requireSite();
  return (
    <>
      <PageHead page="faq" />
      <div className="shell grid items-start gap-6 py-7 lg:grid-cols-[1fr_1.35fr] lg:gap-10 lg:py-11">
        <div className="contents lg:block lg:space-y-6">
          <SectionHead id="answers" tag={faq.tag} title={faq.title}>{faq.text}</SectionHead>
          <AskPanel title={faq.panelTitle} button={admission.button} className="max-lg:order-last"><p>{faq.panelText}</p></AskPanel>
        </div>
        <div className="min-w-0 space-y-3">
          {faq.items.map(({ question, answer, linkText, linkUrl }, index) => (
            <details key={index} open={index === 0} className="group overflow-hidden bg-white shadow-soft leaf-[1.75rem]">
              <summary className="flex min-h-16 list-none items-center gap-3 px-4 py-2 -outline-offset-3 hover:text-forest group-open:border-b group-open:border-forest group-open:text-forest [&::-webkit-details-marker]:hidden">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-forest text-white"><QuestionIcon /></span>
                <h3 className="min-w-0 flex-1 text-lg font-bold leading-tight sm:text-xl">{question}</h3>
                <span className="group-open:rotate-180"><ChevronDown /></span>
              </summary>
              <p className="max-w-[75ch] whitespace-pre-line px-4 py-3 [overflow-wrap:anywhere]">
                {answer}{linkUrl && <> <Link href={linkUrl} className="link">{linkText || linkUrl}</Link></>}
              </p>
            </details>
          ))}
        </div>
      </div>
    </>
  );
}
