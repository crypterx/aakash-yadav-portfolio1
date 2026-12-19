export async function onRequestGet({ env }) {
  const services = {
    d1: Boolean(env.PROJECTS_DB),
    kv: Boolean(env.SITE_CACHE),
    r2: Boolean(env.DOCUMENTS_BUCKET),
    queue: Boolean(env.EVENT_QUEUE)
  };

  return Response.json({
    status: "ok",
    application: "aakash-yadav-portfolio",
    runtime: "cloudflare-pages-functions",
    services,
    checkedAt: new Date().toISOString()
  }, {
    headers: {
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff"
    }
  });
}
