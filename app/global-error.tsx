'use client';

/**
 * Minimal global error UI — avoid importing `globals.scss` here so Next does not
 * preload a large unused `global-error.css` chunk on every happy-path page load.
 */
export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: '100dvh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '2.4rem',
          fontFamily: 'system-ui, sans-serif',
          textAlign: 'center',
          color: '#112211',
        }}>
        <h1 style={{ margin: '0 0 1.2rem', fontSize: '3.6rem', fontWeight: 700, color: '#ff6f29' }}>
          Error
        </h1>
        <p style={{ margin: '0 0 2.4rem', fontSize: '1.8rem', color: '#454545' }}>
          Something went wrong.
        </p>
        <button
          type="button"
          onClick={() => reset()}
          style={{
            cursor: 'pointer',
            border: 'none',
            borderRadius: '1.9rem',
            padding: '1.2rem 2.8rem',
            fontSize: '1.6rem',
            fontWeight: 500,
            backgroundColor: '#fea116',
            color: '#112211',
          }}>
          Try again
        </button>
      </body>
    </html>
  );
}
