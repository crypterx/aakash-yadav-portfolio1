export async function onRequestGet({ env }) {
  const services = {
    d1: Boolean(env.PROJECTS_DB),
    kv: Boolean(env.SITE_CACHE)
  };

  const connected = Object.values(services).filter(Boolean).length;

  return Response.json({
    status: connected === 2 ? "ready" : connected === 1 ? "partial" : "static-fallback",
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
