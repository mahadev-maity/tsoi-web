# Project Architecture & Core Model

A complete reference for spinning up a new Next.js project with the same structure,
conventions, HTTP/API layer, SSR setup, auth/session model, SEO pipeline, and styling
system as **tha-short-of-it**.

Read this top-to-bottom on first use. Section 16 is the bootstrap checklist; Section 17
contains the copyable core source files.

---

## Table of contents

1. [Tech stack](#1-tech-stack)
2. [Directory map](#2-directory-map)
3. [Rendering & SSR model](#3-rendering--ssr-model)
4. [TypeScript & path aliases](#4-typescript--path-aliases)
5. [Environment configuration](#5-environment-configuration)
6. [Feature-module convention (`lib/<feature>`)](#6-feature-module-convention-libfeature)
7. [HTTP API layer (REST)](#7-http-api-layer-rest)
8. [GraphQL layer](#8-graphql-layer)
9. [TanStack Query wiring](#9-tanstack-query-wiring)
10. [Auth & session model](#10-auth--session-model)
11. [SEO, metadata & JSON-LD](#11-seo-metadata--json-ld)
12. [Styling system (SCSS + Tailwind v4)](#12-styling-system-scss--tailwind-v4)
13. [Shared components & UI conventions](#13-shared-components--ui-conventions)
14. [Error pages & HTTP status routing](#14-error-pages--http-status-routing)
15. [Recipe: add a new feature](#15-recipe-add-a-new-feature)
16. [New-project bootstrap checklist](#16-new-project-bootstrap-checklist)
17. [Appendix: core source files](#17-appendix-core-source-files)
18. [Rules of thumb](#18-rules-of-thumb)

---

## 1. Tech stack

Exact versions from `package.json`:

| Concern               | Choice                                                                     | Version           |
| --------------------- | -------------------------------------------------------------------------- | ----------------- |
| Framework             | Next.js (App Router)                                                       | `16.3.7`          |
| UI                    | React / React DOM                                                          | `19.2.8`          |
| Language              | TypeScript                                                                 | `^5`              |
| Styling               | SCSS (`sass`) + Tailwind CSS v4 (`@tailwindcss/postcss`, `postcss-import`) | `^1.105.1` / `^4` |
| Server state / dedupe | `@tanstack/react-query`                                                    | `^5.107.1`        |
| Toasts                | `sonner`                                                                   | `^2.0.8`          |
| Carousels             | `swiper`                                                                   | `^14.3.0`         |
| Date picker           | `react-day-picker`                                                         | `^9.14.0`         |
| Auth (social)         | `firebase` (Google), Apple JS                                              | `^11.10.0`        |
| Maps / places         | `@googlemaps/js-api-loader`                                                | `^2.1.3`          |
| Lightbox              | `@fancyapps/ui`                                                            | `^6.1.15`         |
| Lint                  | ESLint flat config + `eslint-config-next`                                  | `^9` / `16.3.7`   |

Runtime: Node **22.x** (repo README states 22.22.2).

npm scripts:

```json
{
  "dev": "next dev -p 4005 --webpack",
  "build": "next build",
  "start": "next start -p 4005",
  "lint": "eslint",
  "lint:strict": "eslint --max-warnings 0",
  "fix:tailwind-canonical": "node scripts/fix-tailwind-canonical-classes.mjs",
  "fix:tailwind-canonical:check": "node scripts/fix-tailwind-canonical-classes.mjs --check"
}
```

> **Next 16 note:** middleware is named **`proxy.ts`** at the project root in this version,
> not `middleware.ts`. Read `node_modules/next/dist/docs/` before touching config/APIs —
> this is not the Next.js from older training data.

---

## 2. Directory map

```
.
├── app/                          # App Router: routes, layouts, metadata files
│   ├── layout.tsx                # Root layout (html/body, providers, header/footer chrome)
│   ├── globals.scss              # Global stylesheet (loads Tailwind, app shell)
│   ├── theme.css                 # Tailwind v4 `@theme` design tokens
│   ├── global-error.tsx          # Last-resort error boundary (inline styles only)
│   ├── not-found.tsx             # 404 route (uses HttpStatusView)
│   ├── forbidden/page.tsx        # 403 route
│   ├── robots.ts                 # MetadataRoute.Robots
│   ├── sitemap.ts                # MetadataRoute.Sitemap
│   │
│   ├── (home)/                   # Route group — does not affect URL
│   │   ├── layout.tsx            # Route-scoped CSS import only
│   │   └── page.tsx              # "/" — async server component
│   ├── (listing)/                # /vehicle-listing, /package-listing
│   ├── (marketing)/              # /about-us, /privacy-policy, /terms-conditions
│   ├── (checkout)/               # /checkout, /booking-confirmation, /payment-result, ...
│   ├── (account)/                # /account, /booking-details
│   ├── (embed)/                  # /embed/booking-search (widget/iframe route)
│   ├── auth/apple/callback/      # OAuth callback (route.ts + client view)
│   ├── login/page.tsx
│   ├── redirects/                # Deep-link / short-link resolution
│   └── api/                      # (only if you need route handlers; mostly empty here)
│
├── components/                   # UI, grouped by feature (kebab-case files)
│   ├── layout/                   # site-header, site-footer, site-chrome, toaster
│   ├── providers/                # app-providers.tsx (React Query provider)
│   ├── shared/                   # app-link, site-image, skeletons, dialogs, select…
│   ├── home/  listing/  booking/  checkout/  account/  auth/  …
│
├── lib/                          # All non-UI logic, one folder per domain
│   ├── api/                      # HTTP core: http.ts, handle-header, handle-error, …
│   ├── query/                    # QueryClient + HTTP dedupe cache keys
│   ├── graphql/                  # graphqlRequest client + url + types
│   ├── auth/                     # credentials, session snapshots, auth.service
│   ├── config/                   # app-settings, site, firebase, apple-sign-in
│   ├── seo/                      # SEO registry, metadata, JSON-LD, sitemap data
│   ├── crypto/                   # AES-256-CBC encrypt/decrypt (wire encryption)
│   ├── booking/                  # booking search, selection, persistence
│   ├── account/                  # account + customer API wrappers
│   ├── checkout/  payment/  home/  content/  places/  maps/  format/  validation/ …
│   ├── shared/paginated-list.ts  # first/rows paging helpers
│   └── async/fetch-settled.ts    # async loading-gate helper
│
├── types/                        # Shared *.d.ts API/DTO types
├── styles/                       # SCSS: variables, mixins, core, layout, features, routes
├── public/                       # images, icons sprite, fonts, favicon
├── widget/                       # Standalone embeddable JS widgets (not bundled by Next)
├── scripts/                      # Dev tooling (Tailwind canonical-class fixer)
├── docs/                         # Project documentation (this file)
├── proxy.ts                      # Next 16 middleware equivalent
├── instrumentation-client.ts     # Client startup instrumentation
├── next.config.ts
├── tsconfig.json
├── eslint.config.mjs
└── postcss.config.mjs
```

Naming rules:

| Kind                | Convention                                           | Example                                 |
| ------------------- | ---------------------------------------------------- | --------------------------------------- |
| Components          | kebab-case file, PascalCase export                   | `site-header.tsx` → `SiteHeader`        |
| Hooks               | `use-*.ts` / `useX`                                  | `use-header-session.ts`                 |
| Server-only helpers | `*.server.ts`                                        | `header-session.server.ts`              |
| Types               | `*.types.ts`, `*.types.d.ts`, or `types/*.d.ts`      | `home-page.types.ts`                    |
| DTO shapes          | `I` prefix for interfaces                            | `IApiResponse<T>`, `IBookingSearchData` |
| API wrappers        | `<domain>/<action>.ts` exporting `fetch*/post*/get*` | `customer-booking-list.ts`              |
| Mappers             | `*.mapper.ts`                                        | `home-page.mapper.ts`                   |
| Queries             | `*.query.ts` (GraphQL strings)                       | `home-page.query.ts`                    |

---

## 3. Rendering & SSR model

### 3.1 Server components by default

Every `page.tsx` / `layout.tsx` is a **server component** unless it needs state, effects,
browser APIs, or event handlers. There is no `'use client'` in `app/layout.tsx` or any page.

Client components are leaves under `components/` (or explicitly marked `'use client'`),
e.g. `components/providers/app-providers.tsx`.

```
app/layout.tsx (server)
  └── AppProviders ('use client')      ← React Query context
        └── SiteChrome ('use client')  ← header/auth UI, receives SSR session snapshot
              └── page (server)        ← fetches data, renders server markup
                    └── <ClientView /> ('use client')  ← interactive parts
```

### 3.2 Root layout: SSR session snapshot

`app/layout.tsx` is `async`, reads request headers/cookies, and passes a **serializable
initial snapshot** into the client chrome so the first paint has the correct auth state
(no logged-out flash):

```tsx
export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  const headerStore = await headers();
  const isEmbedRoute = headerStore.get("x-embed-route") === "1";
  const initialHeaderSession = isEmbedRoute
    ? LOGGED_OUT_HEADER_SESSION
    : await getServerHeaderSessionSnapshot(); // reads cookies() on the server

  return (
    <html
      lang="en"
      className={`${nunito.variable} ${darkerGrotesque.variable}`}
    >
      <body className={nunito.className}>
        <AppProviders>
          <SiteChrome initialHeaderSession={initialHeaderSession}>
            {children}
          </SiteChrome>
          <SiteFooter />
          <AppToaster />
        </AppProviders>
      </body>
    </html>
  );
}
```

Why it works: the access token is stored in a **cookie readable by both client and
server**, so the server can build the same session shape the client would. See §10.

### 3.3 Route groups & scoped CSS

Route groups `(name)` keep URLs clean while letting each area own a layout that imports
only its route stylesheet:

```tsx
// app/(home)/layout.tsx
import "@/styles/routes/home.scss";
import type { ReactNode } from "react";

export default function HomeLayout({ children }: { children: ReactNode }) {
  return children;
}
```

Layouts never wrap chrome — header/footer live once in the root layout. A layout in this
project is purely a **CSS boundary** (plus embed/redirect special cases).

### 3.4 Cookie-dependent pages: force dynamic

Any page that reads cookies at request time must opt out of static generation:

```tsx
import { cookies } from "next/headers";

export const dynamic = "force-dynamic";
export const metadata = pageMetadata("account");

export default async function AccountPage() {
  const cookieStore = await cookies();
  const read = (name: string) => cookieStore.get(name)?.value ?? null;
  const initialAuthenticated = Boolean(readStoredTokens(read)?.access_token);
  return <AccountView initialAuthenticated={initialAuthenticated} />;
}
```

The server only parses **cheap cookie hints** (auth presence, last tab, last filter) and
passes them as initial props; the client view then loads authenticated data via the API
layer. This keeps SSR fast and avoids putting tokens into server-side API calls.

### 3.5 Request-level caching with `cache()`

Use React's `cache()` for functions called from both `generateMetadata` and the page, so
the backend is hit once per request:

```ts
import { cache } from "react";

async function loadPageSeo(pageId, patch) {
  /* fetch + merge */
}

export const loadPageSeoCached = cache(loadPageSeo);
```

Same pattern for CMS loaders (`loadHomePageCached`). `cache()` is **per request** on the
server — do not confuse it with HTTP caching.

### 3.6 `proxy.ts` (middleware)

Next 16's middleware file. It stamps headers on embed routes so the root layout can render
a chrome-less page:

```ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-embed-route", "1");
  requestHeaders.set("x-pathname", request.nextUrl.pathname);
  return NextResponse.next({ request: { headers: requestHeaders } });
}

export const config = { matcher: "/embed/:path*" };
```

Auth is **not** enforced here; protected pages redirect client-side and API 401s drive
navigation (see §10.4 / §14).

### 3.7 Client instrumentation

`instrumentation-client.ts` runs once in the browser before hydration. This project uses
it to reset scroll position on reload (prevents restoring a stale scroll offset):

```ts
try {
  const navigation = performance.getEntriesByType("navigation")[0] as
    | PerformanceNavigationTiming
    | undefined;
  if (navigation?.type === "reload") {
    history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
  }
} catch {
  // best-effort
}
```

### 3.8 Server vs. client data fetching — the rule

| Data                                        | Where fetched        | How                                                                        |
| ------------------------------------------- | -------------------- | -------------------------------------------------------------------------- |
| CMS/marketing content, SEO, public listings | Server component     | `graphqlRequest` / `httpService` with `silent: true`, wrapped in `cache()` |
| Anything requiring the user's token         | Client component     | `httpService` / `graphqlRequest` with `attachAuth`                         |
| Cheap session/UI hints                      | Server (`cookies()`) | read cookie, pass as initial prop                                          |

On the server there is **no browser cookie access**, so `getAccessToken()` returns `''`
and requests are effectively public. Do not call authenticated endpoints from server
components unless you explicitly forward a token.

---

## 4. TypeScript & path aliases

`tsconfig.json` essentials:

```json
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "strict": true,
    "noEmit": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "react-jsx",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": { "@/*": ["./*"] },
    "types": ["node", "google.maps"]
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

**Always import with `@/`** — never deep relative paths across top-level folders:

```ts
import { httpService, apiData } from "@/lib/api/http";
import { appSettings } from "@/lib/config/app-settings";
```

---

## 5. Environment configuration

All client-exposed vars must start with `NEXT_PUBLIC_` **and be accessed statically**
(`process.env.NEXT_PUBLIC_X`) — dynamic lookups are not inlined into the client bundle.

`.env.example` template:

```bash
# App version
NEXT_PUBLIC_APP_VERSION=1.0.0

# REST API host (may or may not include /v1)
NEXT_PUBLIC_BK_API_HOST=http://localhost:3000/v1

# Optional explicit GraphQL URL (defaults to <apiHost>/graphql)
# NEXT_PUBLIC_BK_GRAPHQL_URL=

# Site origin (canonical URLs, metadataBase, redirects)
NEXT_PUBLIC_SITE_URL=http://localhost:4005
NEXT_PUBLIC_PARTNER_PORTAL_URL=http://localhost:4203/

# Third-party keys
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=
NEXT_PUBLIC_GOOGLE_MAP_ID=

# Firebase (social sign-in)
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=

# Apple Sign In (Services ID)
NEXT_PUBLIC_APPLE_SIGN_IN_CLIENT_ID=

# Wire encryption (AES-256-CBC; must match backend)
NEXT_PUBLIC_CRYPTO_ALGORITHM=AES-CBC
NEXT_PUBLIC_CRYPTO_KEY_HEX=
NEXT_PUBLIC_CRYPTO_IV_HEX=
NEXT_PUBLIC_ENCRYPTED_REQUEST=false

# Dev-only GraphQL logging
NEXT_PUBLIC_DEBUG_GRAPHQL=true
```

Rules:

- `.env*` is git-ignored; only `.env.example` is committed.
- `NEXT_PUBLIC_CRYPTO_*` is **not secrecy** — it is transport obfuscation shared with the
  backend. Real secrets (payment keys) stay server-side / backend-only.
- Read config through `lib/config/*` helpers, never `process.env` scattered in components.

---

## 6. Feature-module convention (`lib/<feature>`)

Every domain follows the same pipeline:

```
API payload type  →  query/fetch  →  mapper  →  view model  →  component
   *.types.ts         *.ts or         *.mapper.ts   *.types.ts     *.tsx
                      *.query.ts
```

Worked example — Home page:

| File                              | Responsibility                                                                                                    |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `lib/home/home-page.query.ts`     | GraphQL query string only (no logic)                                                                              |
| `lib/home/home-page.types.ts`     | `HomePageApi` (snake_case backend) + `HomePageViewModel` (camelCase UI)                                           |
| `lib/home/home-page.ts`           | `graphqlRequest` + `mapHomePageApiToViewModel`, wrapped in `cache()`, **never throws** (returns empty view model) |
| `lib/home/home-page.mapper.ts`    | Pure mapping: filters inactive rows, applies fallbacks, sorts                                                     |
| `lib/home/home-page.empty.ts`     | Safe empty view model                                                                                             |
| `lib/home/home-slider-options.ts` | Presentation helpers (Swiper config)                                                                              |
| `lib/home/index.ts`               | Public barrel — pages import only from `@/lib/home`                                                               |
| `components/home/*`               | Render the view model                                                                                             |

Key rules:

1. **Types mirror the wire format.** Backend fields stay `snake_case` in `*Api` types.
2. **Mappers are pure and defensive.** Filter invalid rows, coerce numbers, supply image
   fallbacks. No fetching, no side effects.
3. **View models are UI-ready.** Everything the component needs, nothing it must compute.
4. **Loaders degrade gracefully.** Wrap in `try/catch`, log in dev, return
   `emptyXViewModel()` — a CMS outage must not 500 the page.
5. **Barrel exports** keep imports stable.

Client feature modules follow a similar shape but expose fetch functions:

```ts
// lib/notifications/notifications.ts
import { apiData, httpService } from "@/lib/api/http";

export async function fetchNotifications(
  payload: INotificationListPayload,
  options?: { signal?: AbortSignal; silent?: boolean },
): Promise<INotificationListResult> {
  const body = await httpService.post<INotificationListResult>(
    "customer/notificationList",
    payload,
    {
      signal: options?.signal,
      silent: options?.silent ?? true,
      fresh: true,
      errorFallback: "Failed to load notifications",
    },
  );
  return normalizeNotificationListResponse(apiData(body));
}
```

---

## 7. HTTP API layer (REST)

Files:

| File                         | Role                                                                      |
| ---------------------------- | ------------------------------------------------------------------------- |
| `lib/api/handle-header.ts`   | Base URL, `apiUrl()`, `prepareRequest()` (headers, bearer token, timeout) |
| `lib/api/endpoint-auth.ts`   | Per-endpoint token policy (`required` / `optional` / `none`)              |
| `lib/api/handle-error.ts`    | `HttpError`, toasts, action-status failures, 401 refresh, logout          |
| `lib/api/http-encryption.ts` | Optional `{ enc_data }` request/response wrapping                         |
| `lib/api/http.ts`            | `requestJson`, `httpService`, `apiData`, public re-exports                |
| `lib/query/http-query.ts`    | Query keys + cache times for in-flight coalescing                         |
| `lib/query/query-client.ts`  | Browser singleton QueryClient + cache clearing                            |
| `lib/crypto/*`               | AES-256-CBC primitives used by encryption                                 |

### 7.1 Request flow

```
httpService.post(path, body, options)
        │
        ├─ apiUrl(path)                    → NEXT_PUBLIC_BK_API_HOST + /path
        ├─ withResolvedAuth()              → endpoint map: required | optional | none
        ├─ buildHttpQueryKey()             → if resolvable and browser: QueryClient.query(...)
        │                                     (coalesces duplicate in-flight calls,
        │                                      caches GET responses for 10s)
        └─ executeRequestJson()
              ├─ prepareRequest()          → Content-Type, Authorization: Bearer, timeout signal
              ├─ transformRequestBodyForWire() → { enc_data } when enabled
              ├─ fetch(..., cache: 'no-store')
              ├─ decryptResponsePayload()
              ├─ failApiActionStatus()     → HTTP 200 + action_status:false → throw 422
              └─ 401 handling              → refresh token once, retry, else logout/redirect
```

### 7.2 Response envelope

The backend always returns:

```ts
interface IApiResponse<T> {
  response: {
    data: T;
    status?: { msg?: string; action_status?: boolean };
    publish?: { version?: string; developer?: string };
  };
  status?: number;
}
```

Always unwrap with `apiData(body)` instead of reaching into `body.response.data`:

```ts
const body = await httpService.post<IBooking>("booking/save", payload);
const booking = apiData(body);
```

### 7.3 `httpService` usage

```ts
import {
  httpService,
  apiData,
  HttpError,
  apiErrorMessage,
} from "@/lib/api/http";

// GET
const page = apiData(
  await httpService.get<ISeoApiPage>("customer/seoPage?page_key=home"),
);

// POST (JSON)
const res = apiData(
  await httpService.post<IBooking>("booking/save", payload, {
    errorFallback: "Could not save booking",
  }),
);

// POST (FormData upload — no JSON.stringify, no Content-Type header)
const upload = new FormData();
upload.append("file", file);
await httpService.post("customer/upload", upload);

// Silent call: no toast, no redirect, caller handles errors
try {
  await httpService.post("auth/verifyOtp", payload, { silent: true });
} catch (error) {
  if (error instanceof HttpError && error.status === 422)
    showInlineError(apiErrorMessage(error));
}
```

Options (`HttpCallOptions`):

| Option                                  | Effect                                                             |
| --------------------------------------- | ------------------------------------------------------------------ |
| `silent`                                | No toasts, no auth side-effects; caller handles everything         |
| `skipAuth`                              | Never send `Authorization`                                         |
| `authMode`                              | Override the endpoint map for this call                            |
| `signal`                                | AbortSignal (combined with the global timeout)                     |
| `errorFallback`                         | Toast/copy fallback when the API sends no message                  |
| `accessToken`                           | Use an explicit token instead of the stored one                    |
| `dedupe` / `fresh` / `rememberResponse` | Control in-flight coalescing and response reuse                    |
| `keepalive`                             | Let the request finish during navigation/unload                    |
| `skipActionStatusCheck`                 | Do not auto-throw on `action_status: false` (caller inspects body) |
| `suppressToastWhen(status, data)`       | Skip the toast for matching responses                              |

### 7.4 Endpoint auth policy

Unlisted endpoints default to **`required`** — fail closed. Declare public/optional
endpoints explicitly in `ENDPOINT_AUTH_MODE`:

- `none` — login, OTP, public search, SEO, deep-link, GraphQL
- `optional` — catalog lists and search (send token if present, work as guest)
- `required` — everything else (account, bookings, payments)

### 7.5 Error handling & 401 refresh

- Non-2xx → `HttpError` with `status` and the parsed body.
- HTTP 200 with `response.status.action_status === false` → `HttpError(422)` + toast
  (unless `skipActionStatusCheck`).
- Network failure → `HttpError(status: 0)`.
- **401 flow:** one shared `POST auth/regenerateToken` runs for all concurrent 401s. On
  success the original call retries once with the new token. On failure:
  - `required` → clear session, toast, redirect for protected paths;
  - `optional` → clear session and retry once **without** a token (guest view).
- `none` endpoints never send auth and never trigger refresh.

AbortError is always rethrown untouched so components can ignore cancelled requests.

### 7.6 Timeout

`appSettings.ajaxTimeout` (300s) is applied via `AbortSignal.timeout()` and combined with
the caller's signal using `AbortSignal.any([...])`.

### 7.7 Wire encryption (optional)

When `NEXT_PUBLIC_ENCRYPTED_REQUEST=true`, JSON bodies to the BK API are encrypted into
`{ enc_data: "<AES-256-CBC base64>" }` and `response.data.enc_data` is decrypted
transparently. GraphQL, FormData, third-party URLs, and non-JSON bodies are skipped.

> Requires a secure context (`crypto.subtle`) — i.e. HTTPS or localhost.

### 7.8 Dedupe via TanStack Query

`requestJson` runs through the browser QueryClient when the request is a plain JSON GET or
a body-string POST with no signal:

- identical in-flight requests share one network call;
- **GET** results are remembered for `QUERY_STALE_TIME_MS` (10s);
- POST/PUT/PATCH/DELETE only coalesce in flight, never cache the result.

This is why `AppProviders` must wrap the tree: `getBrowserQueryClient()` returns `null` on
the server (no cross-request cache leaks).

---

## 8. GraphQL layer

```ts
import { graphqlRequest } from "@/lib/graphql";

const data = await graphqlRequest<HomePageGraphQLData>(
  HOME_PAGE_QUERY,
  undefined,
  { silent: true, attachAuth: false, fresh: true },
);
```

- Endpoint: `NEXT_PUBLIC_BK_GRAPHQL_URL` or `<apiHost>/graphql`.
- Sends `x-graphql-request: true` so it can be filtered in DevTools and so the request
  encryption layer skips it.
- Defaults to `silent: true` (callers handle errors) — GraphQL loaders return empty view
  models on failure.
- Throws `GraphQLRequestError` when `errors[]` is non-empty or `data` is missing.
- Dev-only logging when `NODE_ENV=development && NEXT_PUBLIC_DEBUG_GRAPHQL=true`.

Queries live in `*.query.ts` files as plain template strings; types live in
`*.types.ts`; mapping happens immediately after the request.

---

## 9. TanStack Query wiring

```tsx
// components/providers/app-providers.tsx
"use client";

import { QueryClientProvider } from "@tanstack/react-query";
import { getQueryClient } from "@/lib/query/query-client";

export function AppProviders({ children }: { children: React.ReactNode }) {
  const queryClient = getQueryClient();
  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
}
```

QueryClient defaults (deliberately conservative — no background refetching):

```ts
{
  staleTime: 10_000,
  gcTime: 10_000,
  retry: false,
  refetchOnWindowFocus: false,
  refetchOnReconnect: false,
  refetchOnMount: false,
}
```

- Browser: singleton.
- Server: a **new** client per call (never shared).
- `clearApiQueryCache()` runs on logout / 401 to drop cached personal data.

Use React Query directly only for component-level caching needs; the HTTP layer already
handles request coalescing.

---

## 10. Auth & session model

### 10.1 Token storage

- Tokens live in **cookies** (`bhatkn_customer_access`, `bhatkn_customer_refresh`) written
  client-side with `path=/; SameSite=Lax; max-age=30d; Secure` on HTTPS.
- Access tokens can exceed the 4KB cookie limit, so cookies are **chunked**
  (`name_parts`, `name_0`, `name_1`, …) and reassembled on read.
- An in-memory copy avoids repeated cookie parsing.
- Profile name/image hints live in separate cookies so the SSR header can render without
  a profile API call.

Because the relay is a cookie (not `httpOnly`), the server layout can read the same value.
That is an intentional trade-off: SSR header correctness > XSS hardening of the token.
If your project needs `httpOnly` tokens, move to route handlers + server-side proxying and
adjust §3.2 accordingly.

### 10.2 Key files

| File                                | Role                                                         |
| ----------------------------------- | ------------------------------------------------------------ |
| `lib/auth/credentials.ts`           | Read/write/clear tokens, chunked cookies, in-memory cache    |
| `lib/auth/profile-hint.ts`          | Name/image hint cookies                                      |
| `lib/auth/header-session.ts`        | Client snapshot + `bk-auth-changed` / `storage` subscription |
| `lib/auth/header-session.server.ts` | Server snapshot from `cookies()`                             |
| `lib/auth/auth.service.ts`          | `getSession`, `logout`, `completeLogin` (token exchange)     |
| `lib/auth/protected-routes.ts`      | `isProtectedAuthPath`, `shouldRedirectAfterLogout`           |
| `lib/api/endpoint-auth.ts`          | Which calls need a token                                     |

### 10.3 Auth change propagation

After login/logout, dispatch a browser event:

```ts
window.dispatchEvent(new Event("bk-auth-changed"));
```

The header subscribes with `useSyncExternalStore` (see `lib/auth/use-header-session.ts`)
and re-reads cookies. Cross-tab logout is covered by the `storage` event. Logout also
clears the query cache and profile caches.

### 10.4 Route protection

- Protected prefixes: `/account`, `/booking-details` (via `isCustomerAccountRoute`),
  `/checkout`.
- Public pages stay put when a guest hits a 401 (search, listing, marketing, review).
- `redirectForHttpStatus(status)` handles 401 → `/`, 403 → `/forbidden`, 404 → `/not-found`.

---

## 11. SEO, metadata & JSON-LD

Pipeline: **static registry → optional CMS override → builders → metadata/JSON-LD**.

| File                          | Role                                                                        |
| ----------------------------- | --------------------------------------------------------------------------- |
| `lib/seo/static-pages.ts`     | Per-route defaults (`SeoPageId` union)                                      |
| `lib/seo/static-site-seo.ts`  | Organization + site-wide JSON-LD flags                                      |
| `lib/seo/build-metadata.ts`   | `ISeoPageInput` → Next `Metadata`                                           |
| `lib/seo/build-json-ld.ts`    | `@graph` builder (Organization, WebSite, WebPage, Breadcrumb, FAQ, Article) |
| `lib/seo/seo.service.ts`      | Merge static + `GET customer/seoPage`, `cache()`d                           |
| `lib/seo/schemas.ts`          | schema.org node factories                                                   |
| `components/seo/page-seo.tsx` | Renders `<script type="application/ld+json">`                               |

Page usage:

```tsx
// static metadata
export const metadata = pageMetadata("account");

// CMS-backed metadata (home, about-us)
export async function generateMetadata(): Promise<Metadata> {
  const seo = await loadPageSeoCached("home");
  return seo.metadata;
}

// JSON-LD in the page
const { jsonLd } = await loadPageSeoCached("home");
return (
  <>
    <PageSeo jsonLd={jsonLd} />
    {/* page */}
  </>
);
```

`buildPageMetadata` sets `robots`, `alternates.canonical`, and OpenGraph tags only when the
page is indexable; otherwise it applies `noIndex`.

`app/sitemap.ts` iterates `indexablePaths`; `app/robots.ts` disallows `privatePaths` and
always lists the sitemap.

---

## 12. Styling system (SCSS + Tailwind v4)

### 12.1 Layers

```
app/globals.scss          → loads Tailwind, Swiper CSS, theme.css, app shell
app/theme.css             → Tailwind v4 @theme tokens (colors, text, radius, spacing)
styles/_variables.scss    → SCSS-only variables
styles/partials/          → mixins (up/down/between, font-size, truncate, focus…)
styles/core/              → base, form, button, layout, dialogs, focus
styles/layout/            → header, footer, main-layout
styles/shared/            → reusable blocks (faq, filters, skeletons…)
styles/features/          → one file per feature
styles/routes/            → one bundle per route group, imported by its layout
```

`app/globals.scss` uses `meta.load-css` so Sass inlines third-party CSS and keeps cascade
order deterministic:

```scss
@use "sass:meta";

@include meta.load-css("tailwindcss");
@include meta.load-css("swiper/css");
@include meta.load-css("../styles/shared/home-slider-preinit");
@import "./theme.css";
@include meta.load-css("../styles/core/focus");
@include meta.load-css("../styles/app-shell");

html {
  font-size: 62.5%;
} /* 1rem = 10px */
@media (min-width: 1200px) {
  html {
    font-size: 0.534vw;
  } /* rem scales with viewport on desktop */
}
```

### 12.2 Rem scale

`1rem = 10px` at mobile. Design values in px are written directly as `rem/10`
(e.g. `16px` → `1.6rem`). The `font-size()` / `rounded()` mixins do the division for you.

### 12.3 Tailwind tokens

`app/theme.css` declares `@theme` tokens; utilities like `text-primary`, `bg-surface`,
`text-md`, `rounded-xl` come from there. Route CSS files that use `@apply` must
`@reference` the theme (handled per file in this repo).

### 12.4 Conventions

- BEM-ish class names, prefixed by feature (`home-hero__content`, `account-bookings__row`).
- Prefer semantic class names in JSX; utilities for one-offs.
- Animations respect the shared motion tokens in `_variables.scss`.
- `npm run fix:tailwind-canonical` keeps `@apply` classes canonical.

---

## 13. Shared components & UI conventions

| Component                       | Why it exists                                                                                       |
| ------------------------------- | --------------------------------------------------------------------------------------------------- |
| `AppLink`                       | `next/link` wrapper with `prefetch={false}` — avoids unused CSS preloads                            |
| `SiteImage`                     | `next/image` wrapper, unoptimized by default for static assets; pass `optimized` for `/_next/image` |
| `SkeletonBar`, `*-skeleton.tsx` | Loading placeholders with dedicated SCSS                                                            |
| `HttpStatusView`                | Shared 403/404/error layout                                                                         |
| `AppToaster`                    | Sonner `<Toaster>` config (bottom-right, 3s)                                                        |
| `PageSeo`                       | Injects JSON-LD                                                                                     |
| `AuthDialog`, `SiteChrome`      | Client-side auth surface fed by SSR snapshot                                                        |

Import rules:

- `components/shared/*` may be used anywhere.
- `components/<feature>/*` should not import another feature's components; share via
  `shared/` or `lib/`.
- Client components must not import server-only modules (`next/headers`, `*.server.ts`).

---

## 14. Error pages & HTTP status routing

- `app/global-error.tsx` — minimal, **inline styles only**, no `globals.scss` import, so the
  error chunk stays tiny. Must render `<html><body>`.
- `app/not-found.tsx` — `HttpStatusView variant="not-found"`, route metadata from SEO.
- `app/forbidden/page.tsx` — same component, `variant="forbidden"`.
- API layer redirects: `HTTP_STATUS_ROUTES = { home: '/', forbidden: '/forbidden', notFound: '/not-found' }`.

Route handlers/Suspense boundaries should use `notFound()` from `next/navigation` for
missing resources rather than throwing.

---

## 15. Recipe: add a new feature

1. **Types** — `types/<feature>.d.ts` or `lib/<feature>/<feature>.types.ts` for the wire
   shape (`snake_case`).
2. **Fetch** — `lib/<feature>/<action>.ts`, using `httpService`/`graphqlRequest`; unwrap
   with `apiData`; set `errorFallback`, `silent` as appropriate.
3. **Mapper** (if the payload is complex) — pure function → view model, with fallbacks.
4. **Barrel** — export the public API from `lib/<feature>/index.ts`.
5. **Route** — add `app/(group)/<route>/page.tsx` (server) and, if needed, a layout that
   imports `styles/routes/<route>.scss`.
6. **Metadata** — add the route to `SeoPageId` + `STATIC_SEO_PAGES`; export
   `metadata = pageMetadata('<id>')` or `generateMetadata` for CMS-backed pages.
7. **Components** — `components/<feature>/*`; mark interactive leaves `'use client'`.
8. **Styles** — `styles/features/_<feature>.scss` + import from the route bundle.
9. **Loading UI** — skeleton component + `loading.tsx` if the route streams.
10. **Protection** — if login is required, add the prefix to `protected-routes.ts` and
    declare endpoint policies in `endpoint-auth.ts`.
11. **Verify** — `npm run lint`, `npx tsc --noEmit`, `npm run build`.

---

## 16. New-project bootstrap checklist

### Step 1 — scaffold

```bash
npx create-next-app@16.3.7 my-app \
  --typescript --eslint --app --no-src-dir --import-alias "@/*" --use-npm
cd my-app
```

### Step 2 — dependencies

```bash
npm i @tanstack/react-query sonner swiper react-day-picker \
      @googlemaps/js-api-loader @fancyapps/ui firebase
npm i -D sass tailwindcss @tailwindcss/postcss postcss-import
```

Add `--webpack` to `dev` if you hit Turbopack issues (this repo runs
`next dev -p 4005 --webpack`). Match Node 22.x via `.nvmrc` / `engines`.

### Step 3 — copy core files (in this order)

```
lib/config/app-settings.ts
lib/config/site.ts
lib/api/handle-header.ts
lib/api/endpoint-auth.ts
lib/api/handle-error.ts
lib/api/http-status-routes.ts
lib/query/query-client.ts
lib/query/http-query.ts
lib/api/http.ts
lib/api/http-encryption.ts       (only if wire encryption is needed)
lib/crypto/crypto-config.ts
lib/crypto/crypto.ts
lib/crypto/index.ts
lib/graphql/types.ts
lib/graphql/url.ts
lib/graphql/client.ts
lib/graphql/index.ts
lib/auth/credentials.ts
lib/auth/profile-hint.ts
lib/auth/header-session.ts
lib/auth/header-session.server.ts
lib/auth/protected-routes.ts
lib/auth/auth.service.ts
components/providers/app-providers.tsx
components/layout/app-toaster.tsx
```

Then adapt: `appSettings.cookieKeys`, `appSettings.appTitle`, `API host env var names`,
`HTTP_STATUS_ROUTES`, and the endpoint auth map.

### Step 4 — wire the root

```tsx
// app/layout.tsx
import "./globals.scss";
import { headers } from "next/headers";
import { AppProviders } from "@/components/providers/app-providers";
import { AppToaster } from "@/components/layout/app-toaster";
import { getServerHeaderSessionSnapshot } from "@/lib/auth/header-session.server";

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const initialSession = await getServerHeaderSessionSnapshot();
  return (
    <html lang="en">
      <body>
        <AppProviders>
          {/* <SiteChrome initialHeaderSession={initialSession}>{children}</SiteChrome> */}
          {children}
          <AppToaster />
        </AppProviders>
      </body>
    </html>
  );
}
```

### Step 5 — env & config

- Copy `.env.example`, fill `NEXT_PUBLIC_BK_API_HOST` and `NEXT_PUBLIC_SITE_URL`.
- Configure `next.config.ts` (images formats, sass `includePaths: [styles]`, allowed dev
  origins if needed).
- Add `postcss.config.mjs` and `eslint.config.mjs` (below).
- Add a **`proxy.ts`** if you need middleware (not `middleware.ts`).

### Step 6 — styling skeleton

```
app/globals.scss          (Tailwind + app shell + 62.5% root)
app/theme.css             (design tokens)
styles/partials/_mixins.scss
styles/core/{_base,_form,_button,_layout,_dialogs,_focus}.scss
styles/layout/{_header,_footer,_main-layout}.scss
styles/app-shell.scss
```

### Step 7 — metadata & status routes

```
lib/seo/*                 (static registry, builders, service)
app/sitemap.ts
app/robots.ts
app/not-found.tsx
app/forbidden/page.tsx
app/global-error.tsx
components/shared/http-status-view.tsx
```

### Step 8 — shared primitives

```
components/shared/app-link.tsx
components/shared/site-image.tsx
components/shared/skeleton-bar.tsx
components/shared/modal-close-button.tsx
lib/format/currency.ts
lib/shared/paginated-list.ts
lib/validation/*.ts
```

### Step 9 — verify

```bash
npm run lint
npx tsc --noEmit
npm run build
```

---

## 17. Appendix: core source files

> Copied from this project. Paths use the `@/` alias. Project-specific env names, cookie
> keys, and endpoint names are noted where you must adapt them.

### 17.1 `lib/api/handle-header.ts`

```ts
import { appSettings } from "@/lib/config/app-settings";
import {
  getAccessToken,
  rememberAccessTokenForRefresh,
} from "@/lib/auth/credentials";

export function apiHostBase(): string {
  // Must use static `process.env.NEXT_PUBLIC_*` — dynamic keys are not inlined client-side.
  const host = process.env.NEXT_PUBLIC_BK_API_HOST ?? process.env.BK_API_HOST;
  if (!host) {
    throw new Error(
      "NEXT_PUBLIC_BK_API_HOST (or BK_API_HOST) is not configured.",
    );
  }
  return host.endsWith("/") ? host.slice(0, -1) : host;
}

/** Builds `<host>/<path>`; avoids duplicating `/v1`. */
export function apiUrl(path: string): string {
  let normalized = path.replace(/^\//, "");
  if (normalized.includes("..") || normalized.includes("\\")) {
    throw new Error("Invalid API path.");
  }
  const base = apiHostBase();
  if (/\/v1$/i.test(base) && /^v1\//i.test(normalized)) {
    normalized = normalized.replace(/^v1\//i, "");
  }
  return `${base}/${normalized}`;
}

export function isRegenerateTokenUrl(url: string): boolean {
  return url.includes("/auth/regenerateToken");
}

export interface PreparedRequest {
  method: string;
  headers: Headers;
  signal: AbortSignal;
}

/**
 * Adds JSON content-type and `Authorization: Bearer <token>` when available.
 * `bearerToken` lets token-refresh send the expired access token.
 */
export function prepareRequest(
  init: RequestInit,
  options: {
    attachAuth?: boolean;
    bearerToken?: string;
    signal?: AbortSignal;
  } = {},
): PreparedRequest {
  const method = (init.method ?? "GET").toUpperCase();
  const headers = new Headers(init.headers);
  const isFormData =
    typeof FormData !== "undefined" && init.body instanceof FormData;

  if (
    method !== "GET" &&
    method !== "HEAD" &&
    !headers.has("Content-Type") &&
    !isFormData
  ) {
    headers.set("Content-Type", "application/json");
  }

  if (options.attachAuth !== false) {
    const token = options.bearerToken?.trim() || getAccessToken();
    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
      rememberAccessTokenForRefresh(token);
    }
  }

  const callerSignal = init.signal ?? options.signal;
  const signal = callerSignal
    ? AbortSignal.any([
        AbortSignal.timeout(appSettings.ajaxTimeout),
        callerSignal,
      ])
    : AbortSignal.timeout(appSettings.ajaxTimeout);

  return { method, headers, signal };
}
```

### 17.2 `lib/api/endpoint-auth.ts`

```ts
export type EndpointAuthMode = "required" | "optional" | "none";

/**
 * Token requirement per backend path (host `/v1` prefix stripped).
 * Unlisted endpoints default to `required`.
 */
const ENDPOINT_AUTH_MODE: Record<string, EndpointAuthMode> = {
  "auth/appleCallback": "none",
  "auth/checkUniqueIdentifier": "none",
  "auth/generateToken": "none",
  "auth/socialLogin": "none",
  "auth/verifyOtp": "none",
  "booking/saveSearch": "none",
  "customer/seoPage": "none",
  "deeplink/details": "none",
  graphql: "none",

  "booking/airportList": "optional",
  "booking/cityList": "optional",
  "booking/packageFilterList": "optional",
  "booking/paymentSchedule": "optional",
  "booking/reviewList": "optional",
  "booking/search": "optional",
  "booking/searchdetail": "optional",
  "booking/slabList": "optional",
  "booking/vehicleFilterList": "optional",
  "customer/onboardingFleet": "optional",
};

/** Path after origin, query, and a leading `v1/`. */
export function normalizeApiPath(urlOrPath: string): string {
  let path = urlOrPath.trim();
  if (/^https?:\/\//i.test(path)) {
    try {
      path = new URL(path).pathname;
    } catch {
      // keep original
    }
  }
  path = path.split("?")[0]?.split("#")[0] ?? path;
  path = path.replace(/^\/+/, "").replace(/\/+$/, "");
  return path.replace(/^v1\//i, "");
}

export function endpointAuthMode(urlOrPath: string): EndpointAuthMode {
  return ENDPOINT_AUTH_MODE[normalizeApiPath(urlOrPath)] ?? "required";
}

export function resolveRequestAuthMode(
  urlOrPath: string,
  options?: {
    skipAuth?: boolean;
    attachAuth?: boolean;
    authMode?: EndpointAuthMode;
  },
): EndpointAuthMode {
  if (options?.skipAuth === true || options?.attachAuth === false) {
    return "none";
  }
  if (options?.authMode) {
    return options.authMode;
  }
  return endpointAuthMode(urlOrPath);
}
```

### 17.3 `lib/api/handle-error.ts`

```ts
import { toast } from "sonner";
import { clearApiQueryCache } from "@/lib/query/query-client";
import { redirectForHttpStatus } from "@/lib/api/http-status-routes";
import {
  apiUrl,
  prepareRequest,
  isRegenerateTokenUrl,
} from "@/lib/api/handle-header";
import {
  getAccessToken,
  getRefreshToken,
  saveCredentials,
  clearCredentials,
  CustomerCredentials,
  dispatchAuthChanged,
} from "@/lib/auth/credentials";

interface ApiStatusMessageBody {
  response?: {
    status?: { msg?: string; action_status?: boolean };
    data?: unknown;
  };
  message?: string;
}

export class HttpError extends Error {
  readonly status: number;
  readonly data: unknown;
  /** Caller-handled errors (e.g. dialogs) that must not show a toast. */
  readonly suppressToast?: boolean;

  constructor(
    message: string,
    status: number,
    data?: unknown,
    options?: { suppressToast?: boolean },
  ) {
    super(message);
    this.name = "HttpError";
    this.status = status;
    this.data = data;
    this.suppressToast = options?.suppressToast;
  }
}

export function isAbortError(error: unknown): boolean {
  if (error instanceof DOMException && error.name === "AbortError") return true;
  return error instanceof Error && error.name === "AbortError";
}

export function apiErrorMessage(
  error: unknown,
  fallback = "Request failed",
): string {
  if (error instanceof HttpError) {
    const data = error.data as ApiStatusMessageBody | undefined;
    return data?.response?.status?.msg || error.message || fallback;
  }
  if (error instanceof Error && error.message) return error.message;
  return fallback;
}

function notifyApiError(error: unknown, fallback = "Request failed"): void {
  if (typeof window === "undefined" || isAbortError(error)) return;
  if (error instanceof HttpError && error.suppressToast) return;
  toast.error(apiErrorMessage(error, fallback));
}

export function apiStatusMessage(data: unknown): string | undefined {
  if (!data || typeof data !== "object") return undefined;
  const wrapped = data as ApiStatusMessageBody;
  return wrapped.response?.status?.msg ?? wrapped.message;
}

/** REST envelope `action_status === false` (GraphQL bodies ignored). */
export function isApiActionFailure(data: unknown): boolean {
  if (!data || typeof data !== "object") return false;
  const response = (data as ApiStatusMessageBody).response;
  if (!response || typeof response !== "object") return false;
  return response.status?.action_status === false;
}

/** Throws 422 when HTTP 200 carries `action_status: false`. */
export function failApiActionStatus(
  data: unknown,
  ctx: HttpFailureContext,
): void {
  if (!isApiActionFailure(data)) return;
  const httpError = new HttpError(
    apiStatusMessage(data) ?? ctx.errorFallback,
    422,
    data,
  );
  if (ctx.notifyOnError) notifyApiError(httpError, ctx.errorFallback);
  throw httpError;
}

export interface HttpFailureContext {
  redirectOnAuthStatus: boolean;
  notifyOnError: boolean;
  errorFallback: string;
  clearCredentialsOnUnauthorized: boolean;
  suppressToastWhen?: (status: number, data: unknown) => boolean;
}

function shouldSuppressErrorToast(
  httpError: HttpError,
  status: number,
  data: unknown,
  ctx: HttpFailureContext,
): boolean {
  if (httpError.suppressToast) return true;
  return ctx.suppressToastWhen?.(status, data) ?? false;
}

function shouldNotify(status: number, redirectOnAuthStatus: boolean): boolean {
  if (!redirectOnAuthStatus) return true;
  return status !== 401 && status !== 403 && status !== 404;
}

/** Clears tokens at most once per session end (concurrent 401s). */
export function clearSessionIfPresent(): boolean {
  const hadSession = Boolean(getAccessToken() || getRefreshToken());
  if (!hadSession) return false;
  clearCredentials();
  clearApiQueryCache();
  dispatchAuthChanged();
  return true;
}

export function failUnauthorized(
  data: unknown,
  status: number,
  ctx: HttpFailureContext,
): never {
  if (ctx.clearCredentialsOnUnauthorized) clearSessionIfPresent();
  if (ctx.redirectOnAuthStatus) redirectForHttpStatus(401);

  const httpError = new HttpError(
    apiStatusMessage(data) ?? `Request failed (${status})`,
    status,
    data,
  );
  if (
    ctx.notifyOnError &&
    shouldNotify(status, ctx.redirectOnAuthStatus) &&
    !shouldSuppressErrorToast(httpError, status, data, ctx)
  ) {
    notifyApiError(httpError, ctx.errorFallback);
  }
  throw httpError;
}

export function throwHttpError(
  status: number,
  data: unknown,
  ctx: HttpFailureContext,
): never {
  if (ctx.redirectOnAuthStatus) redirectForHttpStatus(status);

  const httpError = new HttpError(
    apiStatusMessage(data) ?? `Request failed (${status})`,
    status,
    data,
  );
  if (
    ctx.notifyOnError &&
    shouldNotify(status, ctx.redirectOnAuthStatus) &&
    !shouldSuppressErrorToast(httpError, status, data, ctx)
  ) {
    notifyApiError(httpError, ctx.errorFallback);
  }
  throw httpError;
}

export function throwNetworkError(
  error: unknown,
  ctx: HttpFailureContext,
): never {
  const message =
    error instanceof Error ? error.message : "Network request failed";
  const httpError = new HttpError(message, 0);
  if (ctx.notifyOnError) notifyApiError(httpError, ctx.errorFallback);
  throw httpError;
}

let refreshInFlight: Promise<string | null> | null = null;

/**
 * POST auth/regenerateToken
 * Header: Authorization: Bearer <expired access_token>
 * Body: { refresh_token }
 */
async function requestNewAccessToken(
  expiredAccessToken: string,
): Promise<string | null> {
  const refreshToken = getRefreshToken();
  if (!refreshToken || !expiredAccessToken) return null;

  const url = apiUrl("auth/regenerateToken");
  const body = JSON.stringify({ refresh_token: refreshToken });
  const { method, headers, signal } = prepareRequest(
    { method: "POST", body },
    { bearerToken: expiredAccessToken },
  );

  const response = await fetch(url, { method, headers, body, signal });
  if (!response.ok) return null;

  const payload = (await response.json()) as ApiStatusMessageBody;
  const data = payload.response?.data as
    | Partial<CustomerCredentials>
    | undefined;
  const accessToken = data?.access_token?.trim();
  if (!accessToken) return null;

  saveCredentials({
    access_token: accessToken,
    refresh_token: data?.refresh_token?.trim() || refreshToken,
    refresh_token_expire_timestamp: data?.refresh_token_expire_timestamp,
  });
  return accessToken;
}

/** One refresh for every 401 that arrives while a refresh is already running. */
export function refreshAccessToken(
  expiredAccessToken: string,
): Promise<string | null> {
  if (!expiredAccessToken) return Promise.resolve(null);
  if (!refreshInFlight) {
    refreshInFlight = requestNewAccessToken(expiredAccessToken).finally(() => {
      refreshInFlight = null;
    });
  }
  return refreshInFlight;
}

export function canRefreshUnauthorized(
  url: string,
  alreadyRetried: boolean,
): boolean {
  return (
    !alreadyRetried && !isRegenerateTokenUrl(url) && Boolean(getRefreshToken())
  );
}
```

### 17.4 `lib/query/query-client.ts`

```ts
import { QueryClient } from "@tanstack/react-query";

/** How long identical read responses stay fresh. */
export const QUERY_STALE_TIME_MS = 10_000;

export function createQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: QUERY_STALE_TIME_MS,
        gcTime: QUERY_STALE_TIME_MS,
        retry: false,
        refetchOnWindowFocus: false,
        refetchOnReconnect: false,
        refetchOnMount: false,
      },
    },
  });
}

let browserQueryClient: QueryClient | undefined;

/** Server: always new (no shared cache). Browser: singleton. */
export function getQueryClient(): QueryClient {
  if (typeof window === "undefined") return createQueryClient();
  browserQueryClient ??= createQueryClient();
  return browserQueryClient;
}

/** Client-only cache used by `httpService` (null on the server). */
export function getBrowserQueryClient(): QueryClient | null {
  if (typeof window === "undefined") return null;
  browserQueryClient ??= createQueryClient();
  return browserQueryClient;
}

export function clearApiQueryCache(): void {
  browserQueryClient?.clear();
}
```

### 17.5 `lib/query/http-query.ts`

```ts
import type { QueryKey } from "@tanstack/react-query";
import { QUERY_STALE_TIME_MS } from "@/lib/query/query-client";

export type HttpQueryRequestOptions = {
  signal?: AbortSignal;
  attachAuth?: boolean;
  accessToken?: string;
  dedupe?: boolean;
  fresh?: boolean;
  rememberResponse?: boolean;
};

function stableBodyKey(body: RequestInit["body"]): string | null {
  if (body == null) return "";
  if (typeof body === "string") return body;
  return null;
}

function authKey(options: HttpQueryRequestOptions): string {
  if (options.accessToken) return "auth:explicit";
  return options.attachAuth ? "auth:stored" : "auth:none";
}

function requestMethod(init: RequestInit): string {
  return (init.method ?? "GET").toUpperCase();
}

/** Completed bodies are only kept for GET reads. */
function canRememberCompleted(
  init: RequestInit,
  options: HttpQueryRequestOptions,
): boolean {
  if (
    options.fresh ||
    options.dedupe === false ||
    options.rememberResponse === false
  ) {
    return false;
  }
  return requestMethod(init) === "GET";
}

export function buildHttpQueryKey(
  url: string,
  init: RequestInit,
  options: HttpQueryRequestOptions,
  alreadyRetried: boolean,
): QueryKey | null {
  if (alreadyRetried || options.fresh || options.dedupe === false) return null;
  if (options.signal) return null;

  const bodyKey = stableBodyKey(init.body);
  if (bodyKey === null) return null;

  return ["http", requestMethod(init), url, bodyKey, authKey(options)];
}

export function httpQueryCacheTimes(
  init: RequestInit,
  options: HttpQueryRequestOptions,
): { staleTime: number; gcTime: number } {
  if (!canRememberCompleted(init, options)) return { staleTime: 0, gcTime: 0 };
  return { staleTime: QUERY_STALE_TIME_MS, gcTime: QUERY_STALE_TIME_MS };
}
```

### 17.6 `lib/api/http.ts`

```ts
import { apiUrl, prepareRequest } from "@/lib/api/handle-header";
import { getBrowserQueryClient } from "@/lib/query/query-client";
import { buildHttpQueryKey, httpQueryCacheTimes } from "@/lib/query/http-query";
import {
  type EndpointAuthMode,
  resolveRequestAuthMode,
} from "@/lib/api/endpoint-auth";
import {
  decryptResponsePayload,
  transformRequestBodyForWire,
} from "@/lib/api/http-encryption";
import {
  isAbortError,
  throwHttpError,
  failUnauthorized,
  throwNetworkError,
  HttpFailureContext,
  refreshAccessToken,
  failApiActionStatus,
  clearSessionIfPresent,
  canRefreshUnauthorized,
} from "@/lib/api/handle-error";

interface IApiStatus {
  msg?: string;
  action_status?: boolean;
}

interface IApiPublishMeta {
  version?: string;
  developer?: string;
}

export interface IApiResponse<T> {
  response: {
    data: T;
    status?: IApiStatus;
    publish?: IApiPublishMeta;
  };
  status?: number;
}

export function apiData<T>(body: IApiResponse<T>): T {
  return body.response.data;
}

export { apiUrl } from "@/lib/api/handle-header";
export {
  HttpError,
  isAbortError,
  apiErrorMessage,
  failApiActionStatus,
  isApiActionFailure,
} from "@/lib/api/handle-error";
export { clearApiQueryCache as clearRequestDedupeCache } from "@/lib/query/query-client";

export interface RequestJsonOptions {
  signal?: AbortSignal;
  /** Send `Authorization: Bearer <access_token>` when a token is stored. Default true. */
  attachAuth?: boolean;
  /** Use this token instead of the stored one. */
  accessToken?: string;
  errorFallback?: string;
  notifyOnError?: boolean;
  redirectOnAuthStatus?: boolean;
  clearCredentialsOnUnauthorized?: boolean;
  /** Coalesce identical in-flight requests / reuse successful reads. Default true. */
  dedupe?: boolean;
  /** Skip the query cache entirely. */
  fresh?: boolean;
  /** false = coalesce in-flight only, do not keep the response. */
  rememberResponse?: boolean;
  /** `fetch` keepalive. */
  keepalive?: boolean;
  /** Let the caller handle `action_status: false`. */
  skipActionStatusCheck?: boolean;
  /** Skip the toast for matching responses. */
  suppressToastWhen?: (status: number, data: unknown) => boolean;
  authMode?: EndpointAuthMode;
}

export interface HttpCallOptions {
  silent?: boolean;
  skipAuth?: boolean;
  authMode?: EndpointAuthMode;
  signal?: AbortSignal;
  errorFallback?: string;
  accessToken?: string;
  dedupe?: boolean;
  fresh?: boolean;
  rememberResponse?: boolean;
  keepalive?: boolean;
  skipActionStatusCheck?: boolean;
  suppressToastWhen?: (status: number, data: unknown) => boolean;
}

function toFailureContext(options: RequestJsonOptions): HttpFailureContext {
  return {
    redirectOnAuthStatus: options.redirectOnAuthStatus ?? false,
    notifyOnError: options.notifyOnError ?? false,
    errorFallback: options.errorFallback ?? "Request failed",
    clearCredentialsOnUnauthorized:
      options.clearCredentialsOnUnauthorized ?? true,
    suppressToastWhen: options.suppressToastWhen,
  };
}

function toRequestOptions(options?: HttpCallOptions): RequestJsonOptions {
  const silent = options?.silent ?? false;
  return {
    attachAuth: !options?.skipAuth,
    authMode: options?.authMode,
    accessToken: options?.accessToken,
    redirectOnAuthStatus: !silent,
    notifyOnError: !silent,
    errorFallback: options?.errorFallback,
    signal: options?.signal,
    clearCredentialsOnUnauthorized: !silent,
    dedupe: options?.dedupe,
    fresh: options?.fresh,
    rememberResponse: options?.rememberResponse,
    keepalive: options?.keepalive,
    skipActionStatusCheck: options?.skipActionStatusCheck,
    suppressToastWhen: options?.suppressToastWhen,
  };
}

async function readJson(response: Response): Promise<unknown> {
  const text = await response.text();
  if (!text) return undefined;
  try {
    return JSON.parse(text) as unknown;
  } catch {
    return undefined;
  }
}

function bearerFrom(headers: Headers): string {
  const match = /^Bearer\s+(.+)$/i.exec(
    headers.get("Authorization")?.trim() ?? "",
  );
  return match?.[1]?.trim() ?? "";
}

function usableSignal(signal?: AbortSignal): AbortSignal | undefined {
  if (!signal || signal.aborted) return undefined;
  return signal;
}

function withResolvedAuth(
  url: string,
  options: RequestJsonOptions,
): RequestJsonOptions {
  const authMode = resolveRequestAuthMode(url, options);
  return { ...options, authMode, attachAuth: authMode !== "none" };
}

/**
 * Fetch JSON. On 401, one shared `auth/regenerateToken` runs; required calls retry with
 * the new token or log out and reject. Optional calls retry once without a token if
 * refresh fails. Public (`none`) calls never send Authorization and never refresh.
 */
async function executeRequestJson<T>(
  url: string,
  init: RequestInit,
  options: RequestJsonOptions,
  alreadyRetried: boolean,
): Promise<T> {
  const failure = toFailureContext(options);
  const prepared = prepareRequest(init, {
    attachAuth: options.attachAuth,
    bearerToken: options.accessToken,
    signal: options.signal,
  });
  const headers: Record<string, string> = {};
  prepared.headers.forEach((value, key) => {
    headers[key] = value;
  });

  const wireBody = await transformRequestBodyForWire(url, init);

  let response: Response;
  try {
    response = await fetch(url, {
      method: prepared.method,
      headers,
      body: wireBody,
      cache: "no-store",
      signal: prepared.signal,
      keepalive: options.keepalive,
    });
  } catch (error) {
    if (isAbortError(error)) throw error;
    throwNetworkError(error, failure);
  }

  let data = await readJson(response);
  data = await decryptResponsePayload(data);
  if (response.ok) {
    if (!options.skipActionStatusCheck) failApiActionStatus(data, failure);
    return data as T;
  }

  const authMode = options.authMode ?? resolveRequestAuthMode(url, options);
  const sentAuth = Boolean(bearerFrom(prepared.headers));

  if (response.status === 401 && authMode === "none") {
    throwHttpError(response.status, data, {
      ...failure,
      redirectOnAuthStatus: false,
      clearCredentialsOnUnauthorized: false,
    });
  }

  if (response.status === 401 && authMode === "optional") {
    if (sentAuth) {
      if (!alreadyRetried && canRefreshUnauthorized(url, alreadyRetried)) {
        const nextToken = await refreshAccessToken(
          bearerFrom(prepared.headers),
        );
        if (nextToken) {
          return requestJson<T>(
            url,
            init,
            { ...options, accessToken: undefined },
            true,
          );
        }
      }
      clearSessionIfPresent();
      return requestJson<T>(
        url,
        init,
        {
          ...options,
          attachAuth: false,
          accessToken: undefined,
          authMode: "none",
          signal: usableSignal(options.signal),
        },
        true,
      );
    }
    throwHttpError(response.status, data, {
      ...failure,
      redirectOnAuthStatus: false,
      clearCredentialsOnUnauthorized: false,
    });
  }

  if (
    response.status === 401 &&
    canRefreshUnauthorized(url, alreadyRetried) &&
    sentAuth
  ) {
    const nextToken = await refreshAccessToken(bearerFrom(prepared.headers));
    if (nextToken) {
      return requestJson<T>(
        url,
        init,
        { ...options, accessToken: undefined },
        true,
      );
    }
    failUnauthorized(data, response.status, {
      ...failure,
      clearCredentialsOnUnauthorized: true,
      redirectOnAuthStatus: false,
      notifyOnError: false,
    });
  }

  if (response.status === 401) failUnauthorized(data, response.status, failure);

  throwHttpError(response.status, data, failure);
}

export async function requestJson<T>(
  url: string,
  init: RequestInit = {},
  options: RequestJsonOptions = {},
  alreadyRetried = false,
): Promise<T> {
  const resolved = withResolvedAuth(url, options);
  const queryClient = getBrowserQueryClient();
  const queryKey = buildHttpQueryKey(url, init, resolved, alreadyRetried);
  if (queryClient && queryKey) {
    return queryClient.query({
      queryKey,
      queryFn: () => executeRequestJson<T>(url, init, resolved, alreadyRetried),
      ...httpQueryCacheTimes(init, resolved),
    });
  }
  return executeRequestJson<T>(url, init, resolved, alreadyRetried);
}

function endpoint(path: string): string {
  return apiUrl(path.replace(/^\//, ""));
}

export const httpService = {
  post<T>(url: string, params: unknown = {}, options?: HttpCallOptions) {
    const body = params instanceof FormData ? params : JSON.stringify(params);
    return requestJson<IApiResponse<T>>(
      endpoint(url),
      { method: "POST", body },
      toRequestOptions(options),
    );
  },
  get<T>(url: string, options?: HttpCallOptions) {
    return requestJson<IApiResponse<T>>(
      endpoint(url),
      { method: "GET" },
      toRequestOptions(options),
    );
  },
  put<T>(url: string, params: unknown = {}, options?: HttpCallOptions) {
    return requestJson<IApiResponse<T>>(
      endpoint(url),
      { method: "PUT", body: JSON.stringify(params) },
      toRequestOptions(options),
    );
  },
  patch<T>(url: string, params: unknown = {}, options?: HttpCallOptions) {
    return requestJson<IApiResponse<T>>(
      endpoint(url),
      { method: "PATCH", body: JSON.stringify(params) },
      toRequestOptions(options),
    );
  },
  delete<T>(url: string, params: unknown = {}, options?: HttpCallOptions) {
    return requestJson<IApiResponse<T>>(
      endpoint(url),
      { method: "DELETE", body: JSON.stringify(params) },
      toRequestOptions(options),
    );
  },
};
```

> `httpService` prepends the base host but **not** `/v1`; both `'booking/list'` and
> `'v1/booking/list'` work (`apiUrl` de-duplicates `/v1`).

### 17.7 `lib/api/http-encryption.ts`

```ts
import { apiHostBase } from "@/lib/api/handle-header";
import { decrypt, encrypt } from "@/lib/crypto/crypto";
import { getCryptoEncryptionConfig } from "@/lib/crypto/crypto-config";

type EncodableBody = Record<string, unknown> & { enc_data?: string };

interface EncryptedApiEnvelope {
  response?: { data?: EncodableBody; status?: unknown; publish?: unknown };
  status?: number;
}

export function isHttpPayloadEncryptionEnabled(): boolean {
  return getCryptoEncryptionConfig().encryptedRequest;
}

function isBkApiUrl(url: string): boolean {
  try {
    const base = apiHostBase();
    return url === base || url.startsWith(`${base}/`);
  } catch {
    return false;
  }
}

function shouldSkipHttpEncryption(url: string, init: RequestInit): boolean {
  if (!isBkApiUrl(url)) return true;
  if (url.includes("/graphql") || url.includes("assets/i18n/")) return true;
  const headers = new Headers(init.headers);
  return headers.get("x-graphql-request") === "true";
}

/** Wrap JSON POST/PUT/PATCH/DELETE bodies as `{ enc_data }` when enabled. */
export async function transformRequestBodyForWire(
  url: string,
  init: RequestInit,
): Promise<BodyInit | null | undefined> {
  if (!isHttpPayloadEncryptionEnabled() || shouldSkipHttpEncryption(url, init))
    return init.body;

  const body = init.body;
  if (
    body == null ||
    body instanceof FormData ||
    typeof body !== "string" ||
    !body.trim()
  ) {
    return body;
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(body) as unknown;
  } catch {
    return body;
  }
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed))
    return body;

  const record = parsed as EncodableBody;
  if (record.enc_data !== undefined) return body;

  const encryptedString = await encrypt(parsed);
  if (!encryptedString) return body;

  return JSON.stringify({ enc_data: encryptedString } satisfies EncodableBody);
}

function isEncryptedApiEnvelope(data: unknown): data is EncryptedApiEnvelope & {
  response: { data: EncodableBody };
} {
  if (!data || typeof data !== "object") return false;
  const encData = (data as EncryptedApiEnvelope).response?.data?.enc_data;
  return typeof encData === "string" && encData.length > 0;
}

/** Decrypt `response.data.enc_data` when present (REST shape only). */
export async function decryptResponsePayload<T>(data: T): Promise<T> {
  if (!isHttpPayloadEncryptionEnabled() || !isEncryptedApiEnvelope(data))
    return data;

  const encData = data.response.data.enc_data;
  if (!encData) return data;

  const decrypted = await decrypt(encData);
  if (decrypted && typeof decrypted === "object" && "error" in decrypted)
    return data;

  return {
    ...data,
    response: { ...data.response, data: decrypted },
  } as T;
}
```

### 17.8 `lib/crypto/crypto-config.ts`

```ts
export interface CryptoEncryptionConfig {
  CRYPTO_KEY_HEX: string;
  CRYPTO_IV_HEX: string;
  CRYPTO_ALGORITHM: string;
  encryptedRequest: boolean;
}

export function getCryptoEncryptionConfig(): CryptoEncryptionConfig {
  return {
    CRYPTO_KEY_HEX: process.env.NEXT_PUBLIC_CRYPTO_KEY_HEX?.trim() ?? "",
    CRYPTO_IV_HEX: process.env.NEXT_PUBLIC_CRYPTO_IV_HEX?.trim() ?? "",
    CRYPTO_ALGORITHM:
      process.env.NEXT_PUBLIC_CRYPTO_ALGORITHM?.trim() || "AES-CBC",
    encryptedRequest: process.env.NEXT_PUBLIC_ENCRYPTED_REQUEST === "true",
  };
}
```

`lib/crypto/crypto.ts` (AES-256-CBC via Web Crypto) — copy the full file from
`lib/crypto/crypto.ts`. It exposes `encrypt(data): Promise<string>` and
`decrypt(text): Promise<unknown>` and returns `''` / `{ error }` on failure.

### 17.9 `lib/graphql/*`

```ts
// lib/graphql/url.ts
import { apiHostBase } from "@/lib/api/handle-header";

export function graphqlUrl(): string {
  const explicit =
    process.env.NEXT_PUBLIC_BK_GRAPHQL_URL ?? process.env.BK_GRAPHQL_URL;
  if (explicit?.trim()) return explicit.trim().replace(/\/$/, "");
  return `${apiHostBase()}/graphql`;
}
```

```ts
// lib/graphql/types.ts
interface GraphQLError {
  message: string;
  path?: (string | number)[];
}

export interface GraphQLResponse<TData> {
  data?: TData;
  errors?: GraphQLError[];
}

export interface GraphQLRequestOptions {
  signal?: AbortSignal;
  attachAuth?: boolean;
  fresh?: boolean;
  silent?: boolean;
}
```

```ts
// lib/graphql/client.ts (essential logic)
import { requestJson } from "@/lib/api/http";
import { graphqlUrl } from "@/lib/graphql/url";
import type {
  GraphQLResponse,
  GraphQLRequestOptions,
} from "@/lib/graphql/types";

const GRAPHQL_HEADER = { "x-graphql-request": "true" };

export async function graphqlRequest<TData>(
  query: string,
  variables?: Record<string, unknown>,
  options: GraphQLRequestOptions = {},
): Promise<TData> {
  const silent = options.silent ?? true;

  const body = await requestJson<GraphQLResponse<TData>>(
    graphqlUrl(),
    {
      method: "POST",
      body: JSON.stringify({ query, variables }),
      headers: GRAPHQL_HEADER,
    },
    {
      attachAuth: options.attachAuth ?? false,
      signal: options.signal,
      fresh: options.fresh,
      redirectOnAuthStatus: !silent,
      notifyOnError: !silent,
      errorFallback: "GraphQL request failed",
    },
  );

  if (body.errors?.length) {
    throw new Error(body.errors.map((entry) => entry.message).join("; "));
  }
  if (body.data === undefined) {
    throw new Error("GraphQL response did not include data.");
  }
  return body.data;
}
```

### 17.10 `lib/auth/credentials.ts`

Full file: cookie chunking, memory cache, save/clear/dispatch. Copy verbatim from
`lib/auth/credentials.ts`. It depends on:
`appSettings.cookieKeys.{authAccess, authRefresh}` and
`lib/auth/profile-hint.ts` (`clearCustomerProfileHint`).

Shape of what it exposes:

```ts
export type CustomerCredentials = {
  access_token?: string;
  refresh_token?: string;
  refresh_token_expire_timestamp?: string;
  enc_user_id?: string;
  token_type?: string;
  user_type?: number;
  enc_email?: string;
  User_name?: string;
};

readStoredTokens(read: (name: string) => string | null | undefined): CustomerCredentials | null
readCredentials(): CustomerCredentials | null
getAccessToken(): string
getRefreshToken(): string
saveCredentials(creds: CustomerCredentials, opts?: { login?: boolean }): void
clearCredentials(): void
isAuthenticated(): boolean
dispatchAuthChanged(): void
rememberAccessTokenForRefresh(token: string | null | undefined): void
```

Cookie mechanics to preserve:

- `cookieSuffix()` → `; path=/; max-age=<30d>; SameSite=Lax` + `; Secure` on HTTPS.
- Values are `encodeURIComponent`-encoded and chunked at 1200 chars when the encoded value
  exceeds 3500 chars (`<name>_parts` count + `<name>_<i>` chunks).
- Reads reassemble chunks; any missing chunk → `null`.
- `saveCredentials({ login: true })` clears all session cookies first.
- An in-memory copy short-circuits cookie parsing.

### 17.11 `lib/auth/header-session.ts` + `.server.ts`

```ts
// client snapshot (shape)
export interface HeaderSessionSnapshot {
  isAuthenticated: boolean;
  profileName: string | null;
  profileImage: string | null;
}

export const LOGGED_OUT_HEADER_SESSION: HeaderSessionSnapshot = {
  isAuthenticated: false,
  profileName: null,
  profileImage: null,
};

export function composeHeaderSessionSnapshot(
  credentials: CustomerCredentials | null,
  hint: CustomerProfileHint,
): HeaderSessionSnapshot {
  if (!credentials?.access_token) return LOGGED_OUT_HEADER_SESSION;
  return {
    isAuthenticated: true,
    profileName: hint.name ?? credentials.User_name ?? null,
    profileImage: hint.image ?? null,
  };
}

export function subscribeHeaderSession(onStoreChange: () => void): () => void {
  const onAuthChanged = () => {
    invalidateHeaderSessionSnapshotCache();
    onStoreChange();
  };
  window.addEventListener("bk-auth-changed", onAuthChanged);
  window.addEventListener("storage", onAuthChanged);
  return () => {
    window.removeEventListener("bk-auth-changed", onAuthChanged);
    window.removeEventListener("storage", onAuthChanged);
  };
}
```

```ts
// server snapshot
import { cookies } from "next/headers";
import { appSettings } from "@/lib/config/app-settings";
import { readStoredTokens } from "@/lib/auth/credentials";
import { composeProfileHintFromCookieValues } from "@/lib/auth/profile-hint";

export async function getServerHeaderSessionSnapshot(): Promise<HeaderSessionSnapshot> {
  const cookieStore = await cookies();
  const read = (name: string) => cookieStore.get(name)?.value ?? null;
  const credentials = readStoredTokens(read);
  const hint = composeProfileHintFromCookieValues({
    name: read(appSettings.cookieKeys.profileName),
    image: read(appSettings.cookieKeys.profileImage),
  });
  if (!credentials?.access_token) return LOGGED_OUT_HEADER_SESSION;
  return composeHeaderSessionSnapshot(credentials, hint);
}
```

### 17.12 `lib/auth/auth.service.ts` (essential flow)

```ts
const publicPost = {
  attachAuth: false,
  redirectOnAuthStatus: false,
  notifyOnError: false,
};

async function storeLoginTokens(
  authorizationCode: string,
  userId: string,
): Promise<void> {
  const body = await requestJson<IApiResponse<CustomerCredentials>>(
    apiUrl("auth/generateToken"),
    {
      method: "POST",
      body: JSON.stringify({ authorization_code: authorizationCode }),
    },
    publicPost,
  );

  const data = body.response?.data;
  if (!data?.access_token)
    throw new Error(body.response?.status?.msg ?? "Failed to sign in.");

  saveCredentials(
    {
      access_token: data.access_token,
      refresh_token: data.refresh_token,
      refresh_token_expire_timestamp: data.refresh_token_expire_timestamp,
    },
    { login: true },
  );
  resetCustomerProfileMemoryCache();
  dispatchAuthChanged();
}

export const authService = {
  isLoggedIn: () => isAuthenticated(),

  async getSession(options?: {
    refreshProfile?: boolean;
  }): Promise<AuthSessionPayload> {
    if (!isAuthenticated()) {
      return { isAuthenticated: false, profileName: null, profileImage: null };
    }
    const hint = readCustomerProfileHint();
    if (!options?.refreshProfile && (hint.name || hint.image)) {
      return {
        isAuthenticated: true,
        profileName: hint.name,
        profileImage: hint.image,
      };
    }
    const profile = await fetchCustomerProfile({
      silent: true,
      reload: options?.refreshProfile,
    });
    return {
      isAuthenticated: true,
      profileName: profile?.name ?? hint.name ?? null,
      profileImage: profile?.image ?? hint.image ?? null,
    };
  },

  logout(): void {
    clearCredentials();
    invalidateCustomerProfileCache();
    clearRequestDedupeCache();
    dispatchAuthChanged();
  },

  completeLogin: (payload: { authorization_code: string; user_id: string }) =>
    storeLoginTokens(payload.authorization_code, payload.user_id),
};
```

### 17.13 `components/providers/app-providers.tsx`

```tsx
"use client";

import { QueryClientProvider } from "@tanstack/react-query";
import { getQueryClient } from "@/lib/query/query-client";

export function AppProviders({ children }: { children: React.ReactNode }) {
  const queryClient = getQueryClient();
  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
}
```

### 17.14 Config files

```ts
// next.config.ts (essentials)
import path from "path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 31_536_000,
    qualities: [65, 70, 75],
  },
  sassOptions: { includePaths: [path.join(__dirname, "styles")] },
  async headers() {
    return [
      {
        source: "/fonts/:path*",
        headers: [{ key: "Access-Control-Allow-Origin", value: "*" }],
      },
    ];
  },
};

export default nextConfig;
```

```js
// postcss.config.mjs
const config = {
  plugins: {
    "postcss-import": {},
    "@tailwindcss/postcss": {},
  },
};
export default config;
```

```js
// eslint.config.mjs
import nextTs from "eslint-config-next/typescript";
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);
export default eslintConfig;
```

```gitignore
/node_modules
/.next/
/out/
/build
.DS_Store
*.pem
npm-debug.log*
.env*
!.env.example
.vercel
*.tsbuildinfo
next-env.d.ts
```

---

## 18. Rules of thumb

**Do**

- Default to server components; push `'use client'` to leaves.
- Put every network call behind `lib/<feature>/…`; never `fetch` from a component.
- Use `@/` imports, `apiData()`, and `HttpError` for all REST responses.
- Declare endpoint auth modes explicitly; unlisted defaults to `required`.
- Pass SSR cookie snapshots into client chrome as initial props.
- Wrap shared loaders in React `cache()`; return empty view models on failure.
- Keep route CSS scoped in `styles/routes/*`, imported by the group layout.
- Add every route to the SEO registry (`SeoPageId` + `STATIC_SEO_PAGES`).
- Mark server-only modules `*.server.ts`.

**Don't**

- Don't call authenticated endpoints from server components (no token there).
- Don't compute UI values in components — do it in the mapper.
- Don't scatter `process.env` reads outside `lib/config`.
- Don't share a QueryClient across server requests.
- Don't send `Authorization` to `none` endpoints.
- Don't let CMS/API failures crash a page — degrade to empty state.
- Don't add `middleware.ts` on Next 16 — it is `proxy.ts`.
- Don't ignore `AGENTS.md`: read `node_modules/next/dist/docs/` before using unfamiliar
  Next APIs; this major version differs from older docs.
