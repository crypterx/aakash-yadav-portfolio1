interface Env {
  PROJECTS_DB: D1Database;
  SITE_CACHE: KVNamespace;
  ASSETS: Fetcher;
}

const fallbackProjects = [
  { slug: "soteria", name: "Soteria", category: "Value-based bidding", summary: "Secure metric aggregation for bidding against profit and other sensitive business values.", status: "Built" },
  { slug: "phoebe", name: "Phoebe", category: "Predictive intelligence", summary: "Vertex AI integration for lead scoring, lifetime-value prediction and audience segmentation.", status: "Built" },
  { slug: "artemis", name: "Artemis", category: "Customer data retrieval", summary: "Real-time Firestore data retrieval for conditional tagging, segmentation and personalisation.", status: "Built" },
  { slug: "apollo", name: "Apollo", category: "Lead valuation", summary: "Google Sheets integration to retrieve dynamic inputs for lead-value calculation.", status: "Built" },
  { slug: "cerberus", name: "Cerberus", category: "Event quality", summary: "reCAPTCHA scoring in server-side GTM to identify suspicious activity and improve event quality.", status: "Built" },
  { slug: "dioscuri", name: "Dioscuri", category: "AI integration", summary: "Gemini API integration using website, customer and business context.", status: "Built" },
  { slug: "harpocrates", name: "Harpocrates", category: "Privacy-aware value bidding", summary: "Encrypted dynamic profit data for bidding against sensitive transaction values.", status: "Built" }
];

const jsonHeaders = {
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control": "no-store",
  "X-Content-Type-Options": "nosniff"
};

async function health(env: Env): Promise<Response> {
  const services = {
    d1: Boolean(env.PROJECTS_DB),
    kv: Boolean(env.SITE_CACHE)
  };
  return Response.json({
    status: services.d1 && services.kv ? "ready" : "partial",
    application: "aakash-yadav-portfolio1",
    runtime: "cloudflare-workers",
    services,
    checkedAt: new Date().toISOString()
  }, { headers: jsonHeaders });
}

async function projects(env: Env): Promise<Response> {
  const cacheKey = "engineering-projects:v1";

  try {
    const cached = await env.SITE_CACHE?.get(cacheKey, "json");
    if (cached) {
      return Response.json({ source: "kv-cache", projects: cached }, {
        headers: { ...jsonHeaders, "Cache-Control": "public, max-age=60" }
      });
    }

    const result = await env.PROJECTS_DB
      .prepare("SELECT slug, name, category, summary, status FROM projects WHERE is_published = 1 ORDER BY sort_order ASC")
      .all();

    const data = result.results?.length ? result.results : fallbackProjects;
    await env.SITE_CACHE?.put(cacheKey, JSON.stringify(data), { expirationTtl: 300 });

    return Response.json({ source: result.results?.length ? "d1" : "static-fallback", projects: data }, {
      headers: { ...jsonHeaders, "Cache-Control": "public, max-age=60" }
    });
  } catch (error) {
    return Response.json({
      source: "static-fallback",
      warning: "D1/KV lookup failed; returning the built-in project list.",
      projects: fallbackProjects
    }, { headers: jsonHeaders });
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/api/health") {
      if (request.method !== "GET") return new Response("Method Not Allowed", { status: 405 });
      return health(env);
    }

    if (url.pathname === "/api/projects") {
      if (request.method !== "GET") return new Response("Method Not Allowed", { status: 405 });
      return projects(env);
    }

    return env.ASSETS.fetch(request);
  }
};
