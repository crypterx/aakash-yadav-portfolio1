const fallbackProjects = [
  { slug: "soteria", name: "Soteria", category: "Value-based bidding", summary: "Secure metric aggregation for bidding against profit and other sensitive business values.", status: "Built" },
  { slug: "phoebe", name: "Phoebe", category: "Predictive intelligence", summary: "Vertex AI integration for lead scoring, lifetime-value prediction and audience segmentation.", status: "Built" },
  { slug: "artemis", name: "Artemis", category: "Customer data retrieval", summary: "Real-time Firestore data retrieval for conditional tagging, segmentation and personalisation.", status: "Built" },
  { slug: "apollo", name: "Apollo", category: "Lead valuation", summary: "Google Sheets integration to retrieve dynamic inputs for lead-value calculation.", status: "Built" },
  { slug: "cerberus", name: "Cerberus", category: "Event quality", summary: "reCAPTCHA scoring in server-side GTM to identify suspicious activity and improve event quality.", status: "Built" },
  { slug: "dioscuri", name: "Dioscuri", category: "AI integration", summary: "Gemini API integration using website, customer and business context.", status: "Built" },
  { slug: "harpocrates", name: "Harpocrates", category: "Privacy-aware value bidding", summary: "Encrypted dynamic profit data for bidding against sensitive transaction values.", status: "Built" }
];

const CACHE_KEY = "engineering-projects:v1";

export async function onRequestGet({ env }) {
  const headers = {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "public, max-age=60",
    "X-Content-Type-Options": "nosniff"
  };

  try {
    if (env.SITE_CACHE) {
      const cached = await env.SITE_CACHE.get(CACHE_KEY, "json");
      if (cached) {
        return Response.json({ source: "kv-cache", projects: cached }, { headers });
      }
    }

    if (!env.PROJECTS_DB) {
      return Response.json({ source: "static-fallback", projects: fallbackProjects }, { headers });
    }

    const result = await env.PROJECTS_DB
      .prepare("SELECT slug, name, category, summary, status FROM projects WHERE is_published = 1 ORDER BY sort_order ASC")
      .all();

    const projects = result.results?.length ? result.results : fallbackProjects;

    if (env.SITE_CACHE) {
      await env.SITE_CACHE.put(CACHE_KEY, JSON.stringify(projects), { expirationTtl: 300 });
    }

    return Response.json({ source: "d1", projects }, { headers });
  } catch {
    return Response.json({ source: "static-fallback", projects: fallbackProjects }, { headers });
  }
}
