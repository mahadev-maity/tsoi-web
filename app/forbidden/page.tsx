import Link from 'next/link';

export default function ForbiddenPage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 p-6 text-center">
      <h1 className="text-3xl font-semibold">Access forbidden</h1>
      <Link href="/" className="underline">
        Back to home
      </Link>
    </main>
  );
}
