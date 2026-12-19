# Cloudflare portfolio backend

The site remains an Astro static frontend deployed through Cloudflare Pages. The `functions/` directory adds Pages Functions APIs without requiring a separate server.

## Initial bindings

Create these bindings in the Cloudflare Pages project under Settings → Functions:

| Binding name | Resource | Purpose |
| --- | --- | --- |
| `PROJECTS_DB` | D1 database | Engineering Lab project registry |
| `SITE_CACHE` | KV namespace | Cache project API responses |
| `DOCUMENTS_BUCKET` | R2 bucket | Architecture diagrams and technical documents |
| `EVENT_QUEUE` | Queue | Reserved for asynchronous processing in a later phase |

The health endpoint reports which bindings are connected. The projects API continues to return a static fallback until D1 is connected.

## Create and migrate the D1 database

1. Create a D1 database named `aakash-portfolio`.
2. Bind it to the Pages project using the variable name `PROJECTS_DB`.
3. Apply `migrations/0001_create_projects.sql` to the database using the Cloudflare dashboard or Wrangler.
4. Create a KV namespace and bind it as `SITE_CACHE`.
5. Create an R2 bucket and bind it as `DOCUMENTS_BUCKET`.

## API routes

- `/api/health` reports whether the expected bindings are available.
- `/api/projects` reads published project records from D1 and caches the result in KV.

## Security and privacy

- Do not store visitor personal data or client credentials in this database.
- Keep API tokens and integration secrets in Worker secrets, never in source control.
- Add rate limiting and abuse controls before enabling public enquiry submission.
- Only publish diagrams and documents cleared for public access.
- The R2 bucket should remain private; serve approved public assets through a controlled Worker route when that feature is implemented.

## Next implementation stages

1. Connect D1 and KV, then verify both API routes.
2. Build the Engineering Lab interface against `/api/projects`.
3. Add R2-backed architecture documentation.
4. Add a protected enquiry workflow using Queues and Workflows.
5. Add privacy-conscious aggregate portfolio analytics.
