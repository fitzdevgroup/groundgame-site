'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

const NAV_LINKS = [
  { href: '/features', label: 'Features' },
  { href: '/field', label: 'In the field' },
  { href: '/security', label: 'Security' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/support', label: 'Support' },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 h-[60px] bg-brand flex items-center justify-between px-6 md:px-12">
      <Link href="/" className="flex items-center no-underline">
        <Image
          src="/logos/groundgame-logo-dark.png"
          alt="GroundGame"
          width={160}
          height={50}
          priority={true}
          className="h-[34px] w-auto"
        />
      </Link>

      <div className="flex items-center gap-7">
        {NAV_LINKS.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            className={[
              'hidden md:block text-[13px] no-underline transition-colors duration-150',
              pathname === href
                ? 'text-white/90'
                : 'text-white/55 hover:text-white/90',
            ].join(' ')}
          >
            {label}
          </Link>
        ))}
        <Link
          href="/contact"
          className="h-8 px-[14px] flex items-center bg-white/[0.12] border border-white/20 rounded-[6px] text-white/90 text-[12px] font-medium no-underline transition-colors duration-150 hover:bg-white/[0.18]"
        >
          Request Access
        </Link>
      </div>
    </nav>
  );
}
