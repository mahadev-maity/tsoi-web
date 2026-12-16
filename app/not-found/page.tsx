import Link from 'next/link';

export default function NotFoundPage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 p-6 text-center">
      <h1 className="text-3xl font-semibold">Page not found</h1>
      <Link href="/" className="underline">
        Back to home
      </Link>
    </main>
  );
}
