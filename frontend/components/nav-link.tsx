'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';

/** Marks the current page for assistive technology; styles read aria-current. */
export function NavLink({ href, className, children, exact = false }: {
  href: string; className?: string; children: ReactNode; exact?: boolean;
}) {
  const pathname = usePathname();
  const current = pathname === href || (!exact && pathname.startsWith(`${href}/`));
  return <Link href={href} aria-current={current ? 'page' : undefined} className={className}>{children}</Link>;
}
