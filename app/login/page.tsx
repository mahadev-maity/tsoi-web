import type { Metadata } from 'next';
import { AuthPanel } from '@/components/auth/auth-panel';
import { PromoPanel, type LoginType } from '@/components/auth/promo-panel';

export const metadata: Metadata = {
  title: 'Sign In',
  description: 'Sign in to your Tha Short of It account.',
};

/* One route for every audience: /login (writers), /login?type=reader,
   /login?type=buyer — the slider dots switch the type by rewriting the same
   query parameter. Unknown values fall back to the writers slide. */
function readLoginType(value: string | string[] | undefined): LoginType {
  return value === 'reader' || value === 'buyer' ? value : 'writer';
}

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const type = readLoginType((await searchParams).type);

  return (
    <main className="auth-page" data-type={type}>
      <PromoPanel type={type} />
      <AuthPanel type={type} />
    </main>
  );
}
