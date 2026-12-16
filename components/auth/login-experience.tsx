'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, type FormEvent } from 'react';

export function LoginExperience() {
  const [showPassword, setShowPassword] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
  }

  return (
    <section className="grid min-h-dvh w-full grid-cols-1 bg-white min-[1200px]:grid-cols-[61.458%_38.542%]">
      <div className="relative hidden overflow-hidden bg-black text-white min-[1200px]:block">
        <Image
          src="/images/home/writers.jpg"
          alt="Writers collaborating around a table"
          fill
          priority
          sizes="61vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.78)_0%,rgba(0,0,0,0.38)_58%,rgba(0,0,0,0.12)_100%),linear-gradient(180deg,rgba(0,0,0,0.12)_0%,rgba(0,0,0,0.10)_48%,rgba(0,0,0,0.82)_100%)]" />

        <div className="absolute top-[8.2rem] left-[6.9%] flex items-center gap-4">
          <span className="relative block h-21.5 w-16.5 overflow-hidden">
            <Image
              src="/images/home/logo.png"
              alt="Tha Short of It"
              width={4096}
              height={4096}
              priority
              className="absolute max-w-none"
              style={{ height: '137.2%', width: '175.79%', left: '-37.75%', top: '-18.37%' }}
            />
          </span>
          <div>
            <p className="font-sans text-[4.8rem] leading-10 font-extrabold text-white">TSOI</p>
            <p className="mt-1 text-[2.3rem] leading-6 font-semibold text-brand italic">We&apos;ve got a story to tell.</p>
          </div>
        </div>

        <div className="absolute top-[48.6%] left-[6.9%]">
          <span className="inline-flex h-10.5 items-center rounded-full border border-white/55 bg-black/25 px-7.5 text-[1.8rem] leading-5 font-medium">
            For Writers
          </span>
          <h2 className="mt-9.5 max-w-[74rem] font-display text-[7.2rem] leading-[7.2rem] font-semibold text-white">
            Showcase
            <br />
            Your Stories.
          </h2>
          <p className="mt-7.5 max-w-[52rem] text-[2.2rem] leading-7.5 text-white/92">
            Retain copyright, grow your audience, earn royalties.
          </p>
        </div>

        <div className="absolute bottom-25 left-[6.9%] flex h-20 items-center gap-10">
          <div className="h-px w-12.5 bg-white/55" />
          <span className="size-2.5 rounded-full bg-white" />
          <span className="size-2.5 rounded-full bg-accent-pale" />
          <span className="size-2.5 rounded-full bg-accent-pale" />
          <div className="h-px w-12.5 bg-white/55" />
        </div>

        <div className="absolute right-[6.9%] bottom-12.5 left-[6.9%] grid grid-cols-3 gap-12">
          <div className="flex items-center gap-4">
            <svg viewBox="0 0 50 50" fill="none" className="size-17.5 shrink-0 text-accent-pale" aria-hidden="true">
              <path d="M10 41l5-18 20-12 7 7-12 20-20 3z" stroke="currentColor" strokeWidth="2" />
              <path d="M15 23l15 15M28 16l8 8M10 41l15-15" stroke="currentColor" strokeWidth="2" />
            </svg>
            <p className="text-[1.8rem] leading-5.5">
              <strong className="block font-semibold text-accent-pale">Writers</strong>
              showcase<br />short stories.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <svg viewBox="0 0 50 50" fill="none" className="size-17.5 shrink-0 text-accent-pale" aria-hidden="true">
              <rect x="9" y="12" width="32" height="26" rx="2" stroke="currentColor" strokeWidth="2" />
              <path d="M16 18h18M16 24h18M16 30h12M25 38v5M18 43h14" stroke="currentColor" strokeWidth="2" />
            </svg>
            <p className="text-[1.8rem] leading-5.5">
              <strong className="block font-semibold text-accent-pale">Readers</strong>
              champion<br />short stories.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <svg viewBox="0 0 50 50" fill="none" className="size-17.5 shrink-0 text-accent-pale" aria-hidden="true">
              <rect x="7" y="13" width="36" height="24" rx="2" stroke="currentColor" strokeWidth="2" />
              <path d="M13 19h24M13 25h24M13 31h12M20 37v5M30 37v5" stroke="currentColor" strokeWidth="2" />
            </svg>
            <p className="text-[1.8rem] leading-5.5">
              <strong className="block font-semibold text-accent-pale">Industry Buyers</strong>
              find short stories.
            </p>
          </div>
        </div>
      </div>

      <div className="relative flex min-h-dvh flex-col items-center bg-white px-6 py-8 min-[768px]:px-12 min-[1200px]:justify-center min-[1200px]:px-16 min-[1200px]:py-12">
        <div className="absolute top-12.5 right-12.5 flex items-center rounded-[1.2rem] bg-surface-warm p-1 text-[1.4rem] font-medium min-[1200px]:top-[18rem] min-[1200px]:right-12">
          <Link href="/login" className="rounded-[0.8rem] bg-white px-5 py-2.5 text-text-primary shadow-sm">
            Login
          </Link>
          <Link href="/register" className="px-5 py-2.5 text-accent-link">
            Register
          </Link>
        </div>

        <div className="mt-24 w-full max-w-[48rem] min-[768px]:mt-24 min-[1200px]:mt-0 min-[1200px]:max-w-[41.4rem] min-[1200px]:translate-y-[3.5rem]">
          <div className="text-center">
            <h1 className="font-display text-[4rem] leading-[4.4rem] font-semibold text-black min-[768px]:text-[5.2rem] min-[768px]:leading-[5.6rem] min-[1200px]:text-[4.8rem] min-[1200px]:leading-10">
              Welcome Back
            </h1>
            <p className="mt-3 text-[1.5rem] leading-6 text-text-muted min-[768px]:text-[1.8rem]">
              Login to access your account.
            </p>
          </div>

          <form className="mt-10 flex flex-col gap-6 min-[768px]:mt-14 min-[1200px]:mt-10" onSubmit={handleSubmit}>
            <label className="flex flex-col gap-2 text-[1.5rem] font-medium text-text-primary">
              User Name
              <input
                type="text"
                name="username"
                autoComplete="username"
                placeholder="User ID"
                className="h-12.5 w-full rounded-[0.8rem] border border-border-soft bg-white px-4 text-[1.5rem] text-black outline-none transition-colors placeholder:text-text-muted focus:border-accent focus:ring-2 focus:ring-accent/20 min-[768px]:h-15 min-[1200px]:h-12.5"
              />
            </label>

            <label className="flex flex-col gap-2 text-[1.5rem] font-medium text-text-primary">
              Password
              <span className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  autoComplete="current-password"
                  placeholder="••••••••"
                  className="h-12.5 w-full rounded-[0.8rem] border border-border-soft bg-white px-4 pr-12 text-[1.5rem] text-black outline-none transition-colors placeholder:text-text-muted focus:border-accent focus:ring-2 focus:ring-accent/20 min-[768px]:h-15 min-[1200px]:h-12.5"
                />
                <button
                  type="button"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  aria-pressed={showPassword}
                  onClick={() => setShowPassword((value) => !value)}
                  className="absolute top-1/2 right-4 flex size-8 -translate-y-1/2 items-center justify-center rounded-full text-text-muted outline-none hover:text-black focus-visible:ring-2 focus-visible:ring-accent"
                >
                  {showPassword ? (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-5" aria-hidden="true">
                      <path d="M3 3l18 18M10.6 10.7a2 2 0 002.7 2.7M9.9 4.2A11.2 11.2 0 0112 4c5.5 0 9.5 5.2 9.5 8a8.8 8.8 0 01-2.1 3.5M6.6 6.6C4.3 8.1 2.5 10.7 2.5 12c0 2.8 4 8 9.5 8 1.2 0 2.4-.2 3.5-.7" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-5" aria-hidden="true">
                      <path d="M2.5 12s4-8 9.5-8 9.5 8 9.5 8-4 8-9.5 8-9.5-8-9.5-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </span>
            </label>

            <div className="flex items-center justify-between gap-4 text-[1.3rem]">
              <label className="flex cursor-pointer items-center gap-2 text-text-body">
                <input type="checkbox" name="remember" className="size-3.5 accent-accent" />
                Remember Me
              </label>
              <Link href="/forgot-password" className="font-medium text-accent-link hover:text-accent-legal">
                Forgot Password?
              </Link>
            </div>

            <button
              type="submit"
              className="mt-2 flex h-12.5 w-full cursor-pointer items-center justify-center rounded-[1.2rem] bg-accent px-6 font-sans text-[1.5rem] font-semibold text-white transition-colors hover:bg-accent-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 min-[768px]:h-15"
            >
              Login
            </button>
          </form>

          <p className="mt-7 text-center text-[1.4rem] leading-5 text-text-primary">
            New to TSOI?{' '}
            <Link href="/register" className="font-semibold text-accent-link hover:text-accent-legal">
              Create An Account
            </Link>
          </p>

          <p className="mt-12 text-center text-[1.1rem] leading-4 text-text-muted min-[1200px]:mt-14">
            By continuing, you agree to our{' '}
            <Link href="/#policies" className="text-accent-legal underline underline-offset-2">
              Terms of Use
            </Link>{' '}
            and{' '}
            <Link href="/#policies" className="text-accent-legal underline underline-offset-2">
              Privacy Policy
            </Link>
            .
          </p>
          <p className="mt-2 text-center text-[1.1rem] leading-4 text-text-muted">
            © 2026 Tha Short of It. All Rights Reserved.
          </p>
        </div>
      </div>
    </section>
  );
}
