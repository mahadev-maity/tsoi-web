'use client';

import { BrandLogo } from '@/components/layout/brand-logo';
import { pageContainer, primaryNav } from '@/lib/site/layout';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className={`${pageContainer} site-header__container`}>
        <Link href="/" className="site-header__brand" onClick={() => setOpen(false)}>
          <BrandLogo variant="header" />
          <span className="site-header__tagline">We’ve got a story to tell.</span>
        </Link>

        <nav aria-label="Primary" className="site-header__nav">
          <ul className="site-header__nav-list">
            {primaryNav.map((item) => {
              const isSectionLink = item.href.includes('#');
              const activePaths: readonly string[] = 'activePaths' in item ? item.activePaths : [item.href];
              const active =
                !isSectionLink &&
                activePaths.some((path) => (path === '/' ? pathname === '/' : pathname.startsWith(path)));
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`site-header__nav-link${active ? ' site-header__nav-link--active' : ''}`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="site-header__actions">
          <Link href="/login" className="site-header__pill site-header__sign-in">
            Sign In
          </Link>
          <Link href="/login" className="site-header__pill site-header__join">
            Join Now
          </Link>
          <button
            type="button"
            className="site-header__menu-toggle"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
            <span aria-hidden className="site-header__menu-bars">
              <span className="site-header__menu-bar" />
              <span className="site-header__menu-bar" />
              <span className="site-header__menu-bar" />
            </span>
          </button>
        </div>
      </div>

      {open ? (
        <nav id="site-menu" aria-label="Mobile" className="site-header__mobile-nav">
          <ul className={`${pageContainer} site-header__mobile-list`}>
            {primaryNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="site-header__mobile-link" onClick={() => setOpen(false)}>
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/login" className="site-header__mobile-link" onClick={() => setOpen(false)}>
                Sign In
              </Link>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
