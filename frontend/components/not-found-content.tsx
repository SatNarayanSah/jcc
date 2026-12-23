import Link from 'next/link';
import { PageHead } from './site-shell';

export function NotFoundContent() {
  return (
    <>
      <PageHead title="Page not found" art="fish">The address may be wrong, or the notice may have been taken down.</PageHead>
      <div className="shell flex flex-wrap gap-3 pb-12">
        <Link href="/notices" className="btn btn-primary">View notices</Link>
        <Link href="/" className="btn btn-secondary">Go to the homepage</Link>
      </div>
    </>
  );
}
