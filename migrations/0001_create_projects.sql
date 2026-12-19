CREATE TABLE IF NOT EXISTS projects (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  summary TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'Built',
  is_published INTEGER NOT NULL DEFAULT 1,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_projects_published_order
ON projects (is_published, sort_order);

INSERT OR IGNORE INTO projects
  (slug, name, category, summary, status, sort_order)
VALUES
  ('soteria', 'Soteria', 'Value-based bidding', 'Secure metric aggregation for bidding against profit and other sensitive business values.', 'Built', 1),
  ('phoebe', 'Phoebe', 'Predictive intelligence', 'Vertex AI integration for lead scoring, lifetime-value prediction and audience segmentation.', 'Built', 2),
  ('artemis', 'Artemis', 'Customer data retrieval', 'Real-time Firestore data retrieval for conditional tagging, segmentation and personalisation.', 'Built', 3),
  ('apollo', 'Apollo', 'Lead valuation', 'Google Sheets integration to retrieve dynamic inputs for lead-value calculation.', 'Built', 4),
  ('cerberus', 'Cerberus', 'Event quality', 'reCAPTCHA scoring in server-side GTM to identify suspicious activity and improve event quality.', 'Built', 5),
  ('dioscuri', 'Dioscuri', 'AI integration', 'Gemini API integration using website, customer and business context.', 'Built', 6),
  ('harpocrates', 'Harpocrates', 'Privacy-aware value bidding', 'Encrypted dynamic profit data for bidding against sensitive transaction values.', 'Built', 7);
