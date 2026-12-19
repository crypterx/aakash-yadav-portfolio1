# Cloudflare portfolio backend

The portfolio uses Astro for its frontend and Cloudflare Pages Functions for backend APIs. The first backend phase uses only Workers-compatible Pages Functions, D1 and KV. No R2 or paid add-on is required for this phase.

## Phase 1 resources

Create these resources in the Cloudflare dashboard:

| Resource | Name | Pages binding name | Purpose |
| --- | --- | --- | --- |
| D1 database | `aakash-portfolio` | `PROJECTS_DB` | Engineering Lab project registry |
| KV namespace | `portfolio-cache` | `SITE_CACHE` | Cache project API responses |

In the Pages project, open **Settings → Functions → Bindings** (the exact dashboard labels may vary), add the D1 database and KV namespace, and use the binding names above. Configure the bindings for the production environment and preview environment if you use preview deployments.

## Apply the D1 migration

Run this from the repository root after installing Wrangler and authenticating:

```bash
npx wrangler login
npx wrangler d1 execute aakash-portfolio --remote --file=migrations/0001_create_projects.sql
```

Alternatively, use the D1 database's SQL console in the Cloudflare dashboard and execute the contents of `migrations/0001_create_projects.sql`.

## API routes

- `/api/health` reports whether D1 and KV bindings are connected.
- `/api/projects` reads published project records from D1, caches them in KV, and returns a static fallback if the bindings are not configured yet.

## Verify the setup

After the latest deployment and binding configuration:

1. Open `/api/health`. Both `d1` and `kv` should report `true`.
2. Open `/api/projects`. The response source should be `d1` on the first uncached request and `kv-cache` on a cached request.
3. If either binding is missing, check the binding name and ensure it is configured for the production environment.

## Security and operating principles

- Do not store visitor personal data or client credentials in the project database.
- Keep API tokens and integration secrets in Cloudflare secrets, never in source control.
- Do not expose private customer, employer or client implementation details.
- Publicly serve only diagrams and documents explicitly cleared for publication.
- Add rate limiting and abuse controls before enabling public enquiry submission.

## Later phases

- R2: optional storage for approved architecture diagrams and downloadable technical documents. Not needed now.
- Queues and Workflows: introduce when the enquiry and notification workflow is implemented.
- Analytics Engine: consider for privacy-conscious aggregate engagement metrics.
- Durable Objects: defer until a real-time stateful feature needs them.
