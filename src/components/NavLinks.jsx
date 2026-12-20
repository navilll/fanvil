'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function NavLinks({ links }) {
  const pathname = usePathname();

  return links.map(([href, label]) => {
    const current = pathname === href;
    const section = href !== '/' && pathname.startsWith(`${href}/`);
    return (
      <Link key={href} href={href} aria-current={current ? 'page' : section ? 'location' : undefined}>
        {label}
      </Link>
    );
  });
}
