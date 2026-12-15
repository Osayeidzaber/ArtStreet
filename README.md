# ArtStreet Studio website

Next.js 15 · React 19 · Tailwind CSS v4 · Motion · GSAP · Lenis · React Bits. Deploys to Vercel.

## Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

| Variable | Purpose |
| --- | --- |
| `INSTAGRAM_ACCESS_TOKEN` | Long-lived Instagram token for the feed. Without it the site shows a "Follow us" card. |
| `RESEND_API_KEY` | Sends contact form emails to synapsexstudio@gmail.com. Without it the form offers WhatsApp instead. |
| `CRON_SECRET` | Protects `/api/instagram/refresh`. Vercel sends it automatically to cron jobs. |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL used in metadata, sitemap and OG. |

## Instagram feed

The feed uses the Instagram API with Instagram Login (the old Basic Display API is shut down).

1. In the Instagram app, switch the account to **Professional** (Business or Creator).
2. Create an app at https://developers.facebook.com, type **Business**.
3. Add the **Instagram** product → *API setup with Instagram login*.
4. Add the Instagram account as a tester / connect it, then **Generate token**. This gives a long-lived token (60 days).
5. Put it in `INSTAGRAM_ACCESS_TOKEN` (locally and in Vercel → Settings → Environment Variables).

Posts are cached for an hour (ISR). Long-lived tokens expire after 60 days unless refreshed. The weekly Vercel cron in `vercel.json` calls `/api/instagram/refresh`, which extends the token's life and logs the new expiry. Check the cron logs: if it reports that a different token string was returned, copy it into the env var. If the token ever expires (e.g. the cron was off for 60 days), generate a new one in step 4, update the env var and redeploy.

The handle lives in `lib/site.ts` (`instagramHandle`).

## Deploy to Vercel

1. Push this repo to GitHub.
2. Import it at https://vercel.com/new (framework is detected automatically).
3. Add the environment variables above, then deploy.

## Components

Interactive and scroll components in `components/reactbits/` come from [React Bits](https://reactbits.dev) (MIT + Commons Clause). Smooth scrolling is Lenis, synced with GSAP ScrollTrigger in `components/smooth-scroll.tsx`.

Don't run `npm run build` while `npm run dev` is running: both write to `.next` and the dev server loses its CSS.

## Content

All copy lives in `content/`. Projects and testimonials marked `isPlaceholder: true` are examples to replace.
