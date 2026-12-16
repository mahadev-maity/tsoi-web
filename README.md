TSOI Customer Web

This project was bootstrapped with [Next.js](https://nextjs.org/) version **16.3.7**  
Node.js version **22.22.2** (or compatible **22.x**)

---

## 🚀 Development Server

To start a local development server, run:

```bash
npm run dev
```

Once the server is running, open your browser and navigate to `http://localhost:4005/`.  
The application will automatically reload whenever you modify any of the source files.

Copy `.env.example` to `.env.local` and set API keys / base URLs before exercising booking, maps, or auth flows.

---

## 🏗️ Building

To build the project for production, run:

```bash
npm run build
```

To run the production build locally:

```bash
npm run start
```

The production server also listens on port **4005** (see `package.json` scripts).

---

## ✅ Linting

To run ESLint:

```bash
npm run lint
```

---

## 🎨 Tailwind class canonicalization

Fix `tailwindcss(suggestCanonicalClasses)` warnings across `styles/` and static `className` strings:

```bash
npm run fix:tailwind-canonical
npm run fix:tailwind-canonical:check   # dry run (CI-friendly)
```

See [scripts/README-tailwind-canonical.md](./scripts/README-tailwind-canonical.md) for details.

---

## 📚 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Next.js App Router](https://nextjs.org/docs/app)
- [Tailwind CSS v4](https://tailwindcss.com/docs)

---

## 📦 Used Packages

Versions match `package.json`. After clone, run `npm install`.

### ✨ Dependencies

```json
{
  "@googlemaps/js-api-loader": "^2.1.3",
  "@radix-ui/react-popover": "^1.1.23",
  "@radix-ui/react-select": "^2.3.7",
  "next": "16.3.7",
  "react": "19.2.8",
  "react-day-picker": "^9.14.0",
  "react-dom": "19.2.8",
  "sonner": "^2.0.8",
  "swiper": "^14.3.0"
}
```

#### Install app dependencies

```bash
npm i @googlemaps/js-api-loader @radix-ui/react-popover @radix-ui/react-select \
  next@16.3.7 react@19.2.8 react-dom@19.2.8 react-day-picker sonner swiper
```

### 🧰 DevDependencies

```json
{
  "@tailwindcss/postcss": "^4",
  "@types/google.maps": "^3.66.4",
  "@types/node": "^20",
  "@types/react": "^19",
  "@types/react-dom": "^19",
  "eslint": "^9",
  "eslint-config-next": "16.3.7",
  "postcss-import": "^17.0.0",
  "sass": "^1.105.1",
  "tailwindcss": "^4",
  "typescript": "^5"
}
```

#### Install dev dependencies

```bash
npm i -D @tailwindcss/postcss@4 @types/google.maps @types/node @types/react @types/react-dom \
  eslint eslint-config-next@16.3.7 postcss-import sass tailwindcss@4 typescript
```
