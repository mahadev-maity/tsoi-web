'use client';

import { BrandLogo } from '@/components/layout/brand-logo';
import { pageContainer, primaryNav } from '@/lib/site/layout';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

const pill =
  'h-[4.6rem] items-center justify-center rounded-full text-[2rem] font-medium leading-[2.6rem] whitespace-nowrap';

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-black/80 text-white">
      <div className={`${pageContainer} flex h-[9.6rem] items-center justify-between gap-3 min-[1200px]:h-[12.3rem]`}>
        <Link href="/" className="flex origin-left scale-90 flex-col items-center min-[768px]:scale-100" onClick={() => setOpen(false)}>
          <BrandLogo variant="header" />
          <span className="text-center text-[1.5rem] leading-7.75 font-semibold whitespace-nowrap text-brand italic">
            We’ve got a story to tell.
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden min-[1200px]:block">
          <ul className="flex items-center gap-9">
            {primaryNav.map((item) => {
              const isSectionLink = item.href.includes('#');
              const active =
                !isSectionLink && (item.href === '/' ? pathname === '/' : pathname.startsWith(item.href));
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`text-[2rem] leading-[2.6rem] font-medium ${active ? 'text-brand' : 'text-white'}`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-[1.2rem]">
          <Link
            href="/login"
            className={`${pill} hidden border border-white px-[2.5rem] text-white min-[768px]:inline-flex`}
          >
            Sign In
          </Link>
          <Link
            href="/login"
            className={`${pill} inline-flex bg-brand px-4 text-[1.6rem] text-white min-[768px]:px-[2.5rem] min-[768px]:text-[2rem]`}
          >
            Join Now
          </Link>
          <button
            type="button"
            className="inline-flex size-[4.6rem] items-center justify-center rounded-full border border-white min-[1200px]:hidden"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
            <span aria-hidden className="flex w-4.5 flex-col gap-1">
              <span className="h-0.5 bg-white" />
              <span className="h-0.5 bg-white" />
              <span className="h-0.5 bg-white" />
            </span>
          </button>
        </div>
      </div>

      {open ? (
        <nav id="site-menu" aria-label="Mobile" className="border-t border-white/15 bg-black min-[1200px]:hidden">
          <ul className={`${pageContainer} flex flex-col gap-4 py-6`}>
            {primaryNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-[2rem] leading-6.5 font-medium"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/login" className="text-[2rem] leading-6.5 font-medium" onClick={() => setOpen(false)}>
                Sign In
              </Link>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
