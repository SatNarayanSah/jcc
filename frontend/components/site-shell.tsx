import type { ReactNode } from 'react';
import { getSite, requireSite } from '@/lib/content';
import { RetryNotice } from './retry';
import { Footer, Header, PageBanner, type PageHeadProps } from './site-frame';

export function SkipLink() {
  return (
    <a href="#main" className="btn btn-primary sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-50 focus:px-4 focus:py-2">
      Skip to content
    </a>
  );
}

export async function SiteShell({ children }: { children: ReactNode }) {
  const site = await getSite();
  if (!site) {
    return (
      <main className="mx-auto max-w-lg p-4">
        <h1 className="text-section font-bold">Something went wrong</h1>
        <RetryNotice what="This website" />
      </main>
    );
  }
  return (
    <div className="flex min-h-dvh flex-col">
      <SkipLink />
      <Header site={site} />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">{children}</main>
      <Footer site={site} />
    </div>
  );
}

/** For pages that do not read the content themselves. */
export const PageHead = async (props: PageHeadProps) => <PageBanner site={await requireSite()} {...props} />;
