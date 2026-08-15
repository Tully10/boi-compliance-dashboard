# BOI Compliance Dashboard

> Never miss a FinCEN Beneficial Ownership Information (BOI) filing deadline.
> Track all your entities — LLCs, corporations, partnerships — in one place.

Built for real estate investors and business owners managing multiple entities who can't afford a $500+ FinCEN penalty for missing a filing.

---

## Local Development

### Prerequisites

- Node.js 18.17+ ([download](https://nodejs.org))
- npm 9+ (bundled with Node.js)

### Setup

```bash
# 1. Clone the repo
git clone https://github.com/Tully10/boi-compliance-dashboard.git
cd boi-compliance-dashboard

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server with hot reload |
| `npm run build` | Build for production |
| `npm run start` | Start production server (after build) |
| `npm run lint` | Run ESLint |

---

## Deployment

### Vercel (recommended)

1. Push this repo to GitHub (already done).
2. Go to [vercel.com/new](https://vercel.com/new) and import `Tully10/boi-compliance-dashboard`.
3. Vercel auto-detects Next.js — click **Deploy**.

The `vercel.json` in this repo pre-configures the build command, output dir, and security headers.

### Cloudflare Pages

This repo ships with a `wrangler.toml` for Cloudflare Pages deployment via `@cloudflare/next-on-pages`.

```bash
# Install the adapter
npm install --save-dev @cloudflare/next-on-pages

# Build for Cloudflare
npx @cloudflare/next-on-pages

# Deploy (requires wrangler login)
npx wrangler pages deploy .vercel/output/static --project-name boi-compliance-dashboard
```

Or connect the repo directly in the [Cloudflare Pages dashboard](https://pages.cloudflare.com) — set the build command to `npx @cloudflare/next-on-pages` and the output directory to `.vercel/output/static`.

---

## Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org) (App Router)
- **Language**: TypeScript
- **Styling**: [Tailwind CSS](https://tailwindcss.com)
- **Deploy targets**: Vercel · Cloudflare Pages

---

## Background

The FinCEN Corporate Transparency Act (CTA) requires ~32 million US businesses to file Beneficial Ownership Information reports. Penalties for non-compliance start at $500/day. Most small business owners have no system to track these deadlines across multiple entities.

This product solves that with a dead-simple dashboard.

---

## License

MIT
