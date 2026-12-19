# Aakash Yadav | Marketing Technology & Growth Engineering

A responsive professional portfolio built with Astro and Tailwind CSS.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Astro.

## Build

```bash
npm run build
npm run preview
```

## Deploy to Cloudflare Pages

1. Push this repository to GitHub.
2. In Cloudflare, open **Workers & Pages → Create → Pages → Connect to Git**.
3. Select this repository.
4. Use:
   - Build command: `npm run build`
   - Build output directory: `dist`
5. Deploy. Cloudflare Pages will provide a `*.pages.dev` URL.

## Before publishing

- Replace `YOUR-DOMAIN.com` in `astro.config.mjs`.
- Add a professional email address and LinkedIn URL in `src/data/site.ts`.
- Confirm that all case-study metrics are approved for public disclosure.
- Add only client names and logos you are authorised to disclose.
- Replace the placeholder experience timeline with verified employers, titles and dates.
- Add a downloadable, current PDF resume to `public/` if desired.

## Project structure

```text
src/
  components/       Reusable navigation and footer
  data/site.ts      Centralised portfolio content
  layouts/          Shared document shell
  pages/            Astro routes
  styles/           Global styles
public/
  favicon.svg
```

## Cloudflare learning roadmap

This first release is intentionally static. Add Cloudflare services in separate, documented increments:

1. **Pages:** deployment, build pipeline, custom domain, HTTPS and caching.
2. **Workers:** build a small first-party event collection endpoint using synthetic data.
3. **D1:** store consent-aware demo events and validate SQL queries.
4. **KV:** cache non-sensitive configuration or rate-limit metadata.
5. **Queues:** process demo events asynchronously with retry handling.

Do not collect real visitor personal data in the learning prototype until privacy, consent, retention and security requirements have been designed and reviewed.
