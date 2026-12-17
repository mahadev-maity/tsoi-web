"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { apiData, httpService } from "@/lib/api/http";
import type { LoginType } from "@/components/auth/promo-panel";
import type { CustomerCredentials } from "@/lib/auth/credentials";
import { saveCredentials, dispatchAuthChanged } from "@/lib/auth/credentials";

type FieldErrors = {
  username?: string;
  password?: string;
};

type LoginPayload = {
  user_name: string;
  password: string;
  remember_me: boolean;
};

const eyeIcon = (
  <svg
    viewBox="0 0 24 18"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    aria-hidden="true"
  >
    <path
      d="M1 9s4-7 11-7 11 7 11 7-4 7-11 7S1 9 1 9Z"
      strokeLinejoin="round"
    />
    <circle
      cx="12"
      cy="9"
      r="3.2"
    />
  </svg>
);

const checkIcon = (
  <svg
    viewBox="0 0 12 10"
    fill="none"
    stroke="#ffffff"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M1 5.2 4.3 8.5 11 1.5" />
  </svg>
);

/* Figma frame 03 greets buyers with an extra "Welcome back!" — and the longer
   line wraps to two lines, so the buyer slide tightens the gap below it. */
const subtitles: Record<LoginType, string> = {
  writer: "Log in to access your account securely",
  reader: "Log in to access your account securely",
  buyer: "Welcome back! Log in to access your account securely.",
};

export function AuthPanel({ type }: { type: LoginType }) {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const username = String(data.get("username") ?? "").trim();
    const password = String(data.get("password") ?? "");
    const remember = data.get("remember_me") === "on";

    const nextErrors: FieldErrors = {};
    if (!username) nextErrors.username = "Please enter your Email.";
    if (!password) nextErrors.password = "Please enter your password.";

    setErrors(nextErrors);
    setFormError("");
    if (nextErrors.username || nextErrors.password) return;

    const payload: LoginPayload = {
      user_name: username,
      password,
      remember_me: remember,
    };

    setSubmitting(true);
    try {
      const response = await httpService.post<CustomerCredentials>(
        "auth/generateToken",
        payload,
        { silent: true },
      );
      const credentials = apiData(response);
      if (!credentials?.access_token) {
        throw new Error(
          "We could not sign you in. Please check your details and try again.",
        );
      }
      saveCredentials(credentials, { login: true });
      dispatchAuthChanged();

      const next = new URLSearchParams(window.location.search).get("next");
      router.push(next && next.startsWith("/") ? next : "/");
      router.refresh();
    } catch (error) {
      setFormError(
        error instanceof Error && error.message
          ? error.message
          : "We could not sign you in. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="auth-panel">
      <span
        className="auth-panel__glow auth-panel__glow--top"
        aria-hidden="true"
      />
      <span
        className="auth-panel__glow auth-panel__glow--bottom"
        aria-hidden="true"
      />

      <div className="auth-panel__inner">
        <nav
          className="auth-tabs"
          aria-label="Account"
        >
          <Link
            className="auth-tab"
            href="/register"
          >
            Register
          </Link>
          {/* Already on Log In — a link would drop the ?type= slider state. */}
          <span
            className="auth-tab auth-tab--active"
            aria-current="page"
          >
            Log In
          </span>
        </nav>

        <h1 className="auth-title">Welcome Back</h1>
        <p className="auth-subtitle">{subtitles[type]}</p>

        <form
          className="auth-form"
          onSubmit={handleSubmit}
          noValidate
        >
          <div className="auth-field">
            <label
              className="auth-field__label"
              htmlFor="auth-username"
            >
              Email
            </label>
            <div className="auth-field__control">
              <input
                className="auth-field__input"
                id="auth-username"
                name="username"
                type="text"
                placeholder="Enter your email address"
                autoComplete="username"
                aria-invalid={errors.username ? "true" : undefined}
                aria-describedby={
                  errors.username ? "auth-username-error" : undefined
                }
                onChange={() =>
                  errors.username &&
                  setErrors((prev) => ({ ...prev, username: undefined }))
                }
              />
            </div>
            {errors.username ? (
              <p
                className="auth-field__error"
                id="auth-username-error"
              >
                {errors.username}
              </p>
            ) : null}
          </div>

          <div className="auth-field">
            <label
              className="auth-field__label"
              htmlFor="auth-password"
            >
              Password
            </label>
            <div className="auth-field__control">
              <input
                className="auth-field__input"
                id="auth-password"
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder=""
                autoComplete="current-password"
                aria-invalid={errors.password ? "true" : undefined}
                aria-describedby={
                  errors.password ? "auth-password-error" : undefined
                }
                onChange={(event) => {
                  setPassword(event.target.value);
                  if (errors.password) {
                    setErrors((prev) => ({ ...prev, password: undefined }));
                  }
                }}
              />
              {password === "" && !showPassword ? (
                <span
                  className="auth-field__dots"
                  aria-hidden="true"
                >
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                </span>
              ) : null}
              <button
                type="button"
                className="auth-field__toggle"
                onClick={() => setShowPassword((value) => !value)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                aria-pressed={showPassword}
              >
                {eyeIcon}
              </button>
            </div>
            {errors.password ? (
              <p
                className="auth-field__error"
                id="auth-password-error"
              >
                {errors.password}
              </p>
            ) : null}
          </div>

          <div className="auth-options">
            <label className="auth-check">
              <input
                className="auth-check__input"
                type="checkbox"
                name="remember_me"
                defaultChecked
              />
              <span
                className="auth-check__box"
                aria-hidden="true"
              >
                {checkIcon}
              </span>
              <span className="auth-check__text">Remember Me</span>
            </label>
            <Link
              className="auth-forgot"
              href="/forgot-password"
            >
              Forgot Password
            </Link>
          </div>

          <button
            className="auth-submit"
            type="submit"
            disabled={submitting}
          >
            {submitting ? "Logging in…" : "Log In"}
          </button>

          <p className="auth-switch">
            New to TSOI?{" "}
            <Link
              className="auth-switch__button"
              href="/register"
            >
              Create an Account
            </Link>
          </p>

          {formError ? (
            <p
              className="auth-status"
              role="alert"
            >
              {formError}
            </p>
          ) : null}
        </form>

        <div className="auth-legal">
          <p className="auth-legal__terms">
            By continuing, you agree to our{" "}
            <Link
              className="auth-legal__link"
              href="/#policies"
            >
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link
              className="auth-legal__link"
              href="/#policies"
            >
              Policies
            </Link>
          </p>
          <p className="auth-legal__copyright">
            © 2026 Tha Short of It. All Rights Reserved.
          </p>
        </div>
      </div>
    </section>
  );
}
