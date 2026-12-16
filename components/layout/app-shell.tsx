'use client';

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { SiteFooter } from '@/components/layout/site-footer';
import { SiteHeader } from '@/components/layout/site-header';

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isStandaloneAuthPage = pathname === '/login';

  if (isStandaloneAuthPage) {
    return <>{children}</>;
  }

  return (
    <>
      <SiteHeader />
      {children}
      <SiteFooter />
    </>
  );
}
