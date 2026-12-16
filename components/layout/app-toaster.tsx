'use client';

import { Toaster } from 'sonner';

export function AppToaster() {
  return (
    <Toaster richColors position="bottom-right" theme="light" closeButton duration={3000} />
  );
}
