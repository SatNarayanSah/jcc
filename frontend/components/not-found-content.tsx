import Link from 'next/link';
import { PageHead } from './site-shell';

export function NotFoundContent() {
  return (
    <>
      <PageHead title="Page not found">The address may be wrong, or the notice may have been taken down.</PageHead>
      <div className="shell flex flex-wrap justify-center gap-3 py-9">
        <Link href="/notices" className="btn btn-primary">View notices</Link>
        <Link href="/" className="btn btn-secondary">Go to the homepage</Link>
      </div>
    </>
  );
}
