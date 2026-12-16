import type { Metadata } from 'next';
import { AuthPanel } from '@/components/auth/auth-panel';
import { PromoPanel } from '@/components/auth/promo-panel';

export const metadata: Metadata = {
  title: 'Sign In',
  description: 'Sign in to your Tha Short of It account.',
};

export default function LoginPage() {
  return (
    <main className="auth-page">
      <PromoPanel />
      <AuthPanel />
    </main>
  );
}
