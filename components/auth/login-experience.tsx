"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, type FormEvent } from "react";

export function LoginExperience() {
  const [showPassword, setShowPassword] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
  }

  return (
    <section className="login-exp">
      <div className="login-exp__hero">
        <Image
          src="/images/home/writers.jpg"
          alt="Writers collaborating around a table"
          fill
          priority
          sizes="61vw"
          className="login-exp__photo"
        />
        <div className="login-exp__scrim" />

        <div className="login-exp__brand">
          <span className="login-exp__brand-mark">
            <Image
              src="/images/home/logo.png"
              alt="Tha Short of It"
              width={4096}
              height={4096}
              priority
              className="login-exp__brand-logo"
            />
          </span>
          <div className="login-exp__brand-text">
            <p className="login-exp__brand-name">TSOI</p>
            <p className="login-exp__brand-tagline">
              We&apos;ve got a story to tell.
            </p>
          </div>
        </div>

        <div className="login-exp__copy">
          <span className="login-exp__badge">For Writers</span>
          <h2 className="login-exp__headline">
            Showcase
            <br />
            Your Stories.
          </h2>
          <p className="login-exp__subline">
            Retain copyright, grow your audience, earn royalties.
          </p>
        </div>

        <div
          className="login-exp__dots"
          aria-hidden="true"
        >
          <span className="login-exp__dots-rule" />
          <span className="login-exp__dot login-exp__dot--active" />
          <span className="login-exp__dot" />
          <span className="login-exp__dot" />
          <span className="login-exp__dots-rule" />
        </div>

        <div className="login-exp__features">
          <div className="login-exp__feature">
            <svg
              viewBox="0 0 50 50"
              fill="none"
              className="login-exp__feature-icon"
              aria-hidden="true"
            >
              <path
                d="M10 41l5-18 20-12 7 7-12 20-20 3z"
                stroke="currentColor"
                strokeWidth="2"
              />
              <path
                d="M15 23l15 15M28 16l8 8M10 41l15-15"
                stroke="currentColor"
                strokeWidth="2"
              />
            </svg>
            <p className="login-exp__feature-text">
              <strong className="login-exp__feature-lead">Writers</strong>
              showcase
              <br />
              short stories.
            </p>
          </div>
          <div className="login-exp__feature">
            <svg
              viewBox="0 0 50 50"
              fill="none"
              className="login-exp__feature-icon"
              aria-hidden="true"
            >
              <rect
                x="9"
                y="12"
                width="32"
                height="26"
                rx="2"
                stroke="currentColor"
                strokeWidth="2"
              />
              <path
                d="M16 18h18M16 24h18M16 30h12M25 38v5M18 43h14"
                stroke="currentColor"
                strokeWidth="2"
              />
            </svg>
            <p className="login-exp__feature-text">
              <strong className="login-exp__feature-lead">Readers</strong>
              champion
              <br />
              short stories.
            </p>
          </div>
          <div className="login-exp__feature">
            <svg
              viewBox="0 0 50 50"
              fill="none"
              className="login-exp__feature-icon"
              aria-hidden="true"
            >
              <rect
                x="7"
                y="13"
                width="36"
                height="24"
                rx="2"
                stroke="currentColor"
                strokeWidth="2"
              />
              <path
                d="M13 19h24M13 25h24M13 31h12M20 37v5M30 37v5"
                stroke="currentColor"
                strokeWidth="2"
              />
            </svg>
            <p className="login-exp__feature-text">
              <strong className="login-exp__feature-lead">
                Industry Buyers
              </strong>
              find short stories.
            </p>
          </div>
        </div>
      </div>

      <div className="login-exp__panel">
        <div className="login-exp__tabs">
          <Link
            href="/login"
            className="login-exp__tab login-exp__tab--active"
          >
            Login
          </Link>
          <Link
            href="/register"
            className="login-exp__tab"
          >
            Register
          </Link>
        </div>

        <div className="login-exp__body">
          <div className="login-exp__heading">
            <h1 className="login-exp__title">Welcome Back</h1>
            <p className="login-exp__subtitle">Login to access your account.</p>
          </div>

          <form
            className="login-exp__form"
            onSubmit={handleSubmit}
          >
            <label className="login-exp__field">
              Email
              <input
                type="text"
                name="username"
                autoComplete="username"
                placeholder="Enter your email address"
                className="login-exp__input"
              />
            </label>

            <label className="login-exp__field">
              Password
              <span className="login-exp__input-wrap">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  autoComplete="current-password"
                  placeholder="••••••••"
                  className="login-exp__input"
                />
                <button
                  type="button"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                  onClick={() => setShowPassword((value) => !value)}
                  className="login-exp__reveal"
                >
                  {showPassword ? (
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      aria-hidden="true"
                    >
                      <path d="M3 3l18 18M10.6 10.7a2 2 0 002.7 2.7M9.9 4.2A11.2 11.2 0 0112 4c5.5 0 9.5 5.2 9.5 8a8.8 8.8 0 01-2.1 3.5M6.6 6.6C4.3 8.1 2.5 10.7 2.5 12c0 2.8 4 8 9.5 8 1.2 0 2.4-.2 3.5-.7" />
                    </svg>
                  ) : (
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      aria-hidden="true"
                    >
                      <path d="M2.5 12s4-8 9.5-8 9.5 8 9.5 8-4 8-9.5 8-9.5-8-9.5-8z" />
                      <circle
                        cx="12"
                        cy="12"
                        r="3"
                      />
                    </svg>
                  )}
                </button>
              </span>
            </label>

            <div className="login-exp__options">
              <label className="login-exp__check">
                <input
                  type="checkbox"
                  name="remember"
                  className="login-exp__check-input"
                />
                Remember Me
              </label>
              <Link
                href="/forgot-password"
                className="login-exp__forgot"
              >
                Forgot Password?
              </Link>
            </div>

            <button
              type="submit"
              className="login-exp__submit"
            >
              Login
            </button>
          </form>

          <p className="login-exp__switch">
            New to TSOI?{" "}
            <Link
              href="/register"
              className="login-exp__link"
            >
              Create An Account
            </Link>
          </p>

          <p className="login-exp__legal">
            By continuing, you agree to our{" "}
            <Link
              href="/#policies"
              className="login-exp__legal-link"
            >
              Terms of Use
            </Link>{" "}
            and{" "}
            <Link
              href="/#policies"
              className="login-exp__legal-link"
            >
              Privacy Policy
            </Link>
            .
          </p>
          <p className="login-exp__copyright">
            © 2026 Tha Short of It. All Rights Reserved.
          </p>
        </div>
      </div>
    </section>
  );
}
