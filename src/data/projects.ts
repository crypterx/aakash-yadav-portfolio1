export const engineeringProjects = [
  {
    slug: 'soteria',
    name: 'Soteria',
    category: 'Secure metric aggregation',
    short: 'Retrieve commercially sensitive metrics for value-based bidding without exposing raw business values to the activation layer.',
    problem: 'Advertising platforms can optimise towards conversion value, but businesses may be reluctant to expose sensitive metrics such as profit or margin directly in downstream systems.',
    approach: 'A server-side GTM solution that retrieves and aggregates approved metric inputs from Firestore, then makes a controlled output available for bidding logic.',
    role: 'Personally built as a reusable server-side GTM solution.',
    capabilities: ['Firestore-backed metric retrieval', 'Controlled metric aggregation', 'Value-based bidding support'],
    boundaries: 'The exact aggregation rules, security controls and payload contract will be documented alongside the architecture diagram.',
    colour: 'mint'
  },
  {
    slug: 'phoebe',
    name: 'Phoebe',
    category: 'Predictive intelligence',
    short: 'Connect Vertex AI predictions to marketing activation for lead scoring, lifetime-value prediction and audience segmentation.',
    problem: 'A lead or customer record has limited value when its downstream potential is invisible to campaign optimisation and audience systems.',
    approach: 'Integrates Vertex AI outputs into the marketing measurement workflow so predictive scores can inform lead valuation, segmentation and activation.',
    role: 'Personally built as an integration between marketing data and Vertex AI.',
    capabilities: ['Lead scoring integration', 'Lifetime-value prediction use cases', 'Audience segmentation signals'],
    boundaries: 'Model selection, feature engineering, training data and production deployment details will be added after the project architecture is shared.',
    colour: 'violet'
  },
  {
    slug: 'artemis',
    name: 'Artemis',
    category: 'Customer data retrieval',
    short: 'Retrieve customer context from Firestore to support conditional tag firing, segmentation and real-time personalisation.',
    problem: 'A tag or marketing action may need more context than the current page view provides. Without a reliable lookup, the implementation can make decisions using incomplete customer information.',
    approach: 'Connects a server-side GTM workflow to customer data in Firestore and makes relevant attributes available for conditional execution and personalisation.',
    role: 'Personally built as a reusable customer-data retrieval component.',
    capabilities: ['Firestore customer data retrieval', 'Conditional tag firing', 'Advanced metrics and segmentation', 'Personalisation inputs'],
    boundaries: 'The lookup contract, identity keys, caching strategy and privacy controls will be documented from the actual implementation.',
    colour: 'blue'
  },
  {
    slug: 'apollo',
    name: 'Apollo',
    category: 'Dynamic lead valuation',
    short: 'Use Google Sheets as a dynamic input source for lead-value calculation and campaign feedback.',
    problem: 'Lead values can vary by business rules, service line, geography or qualification criteria. Hard-coded values make it difficult for marketing teams to maintain those rules.',
    approach: 'Connects a server-side GTM workflow to Google Sheets to retrieve dynamic inputs used in lead-value calculation.',
    role: 'Personally built as a reusable Sheets-to-sGTM integration.',
    capabilities: ['Google Sheets integration', 'Dynamic lead-value inputs', 'Reusable value calculation workflow'],
    boundaries: 'The sheet schema, lookup keys, fallback behaviour and value formula will be added after the implementation diagram is shared.',
    colour: 'amber'
  },
  {
    slug: 'cerberus',
    name: 'Cerberus',
    category: 'Event quality and bot signals',
    short: 'Bring reCAPTCHA scoring into server-side GTM to identify suspicious activity and improve the quality of conversion events.',
    problem: 'Not every submitted form or conversion event represents genuine user intent. Low-quality and automated activity can contaminate reporting and optimisation signals.',
    approach: 'Retrieves reCAPTCHA scoring within a server-side GTM workflow so downstream event handling can consider an additional quality signal.',
    role: 'Personally built as an event-quality component for server-side GTM.',
    capabilities: ['reCAPTCHA score retrieval', 'Suspicious activity signal', 'Event-quality decision input'],
    boundaries: 'Score thresholds, action policies, error handling and the exact reCAPTCHA integration flow will be documented from the real build.',
    colour: 'rose'
  },
  {
    slug: 'dioscuri',
    name: 'Dioscuri',
    category: 'Context-aware AI integration',
    short: 'Integrate the Gemini API with website, customer and business context for context-aware marketing workflows.',
    problem: 'A generic AI request lacks the context required to produce useful business-specific output. Website, customer and operational context need to be assembled deliberately.',
    approach: 'Connects the Gemini API with relevant website, customer and business context as part of a marketing technology workflow.',
    role: 'Personally built as an API integration project.',
    capabilities: ['Gemini API integration', 'Website context', 'Customer and business context'],
    boundaries: 'Prompt structure, context retrieval, data handling and output validation will be described once the actual workflow is documented.',
    colour: 'cyan'
  },
  {
    slug: 'harpocrates',
    name: 'Harpocrates',
    category: 'Secure profit-value conversion tracking',
    short: 'Make encrypted profit values available to server-side conversion tags through an IAM-protected decryption workflow.',
    problem: 'Revenue is not profit, but using profit-informed conversion values for advertising optimisation can expose commercially sensitive transaction data if plaintext values travel through the browser or incoming tracking payloads.',
    approach: 'A custom server-side GTM variable reads an AES-256 encrypted value from encryptedValueEventData, obtains a Google-signed OIDC ID token through the IAM Service Account Credentials API, and sends an authenticated request to an IAM-protected Google Cloud Function. The function verifies the caller, decrypts the value with its configured secret key and returns the numeric result to sGTM for downstream conversion tags.',
    role: 'Personally built the custom sGTM variable and the authenticated Google Cloud decryption workflow.',
    capabilities: ['AES-256 encrypted conversion payload', 'OIDC ID-token authentication', 'IAM-protected Cloud Function', 'Decrypted numeric value exposed to downstream sGTM tags', 'Google Ads conversion-value activation'],
    boundaries: 'The encryption origin, key provisioning and rotation, exact Cloud Functions generation, runtime IAM roles, failure handling and payload validation should be documented from the deployed implementation. The decrypted value is intentionally made available to downstream advertising tags; this design protects the value in the incoming tracking path, not from the destination platform.',
    colour: 'indigo'
  },
  {
    slug: 'lead-signal-engine',
    name: 'Lead Signal Engine',
    category: 'Lead generation and conversion recovery',
    short: 'Connect acquisition touchpoints, session context, lead identity and CRM outcomes so advertising platforms can optimise towards qualified business results.',
    problem: 'Lead generation breaks when the click, browsing session, form submission and eventual CRM outcome are stored in separate systems. Marketing sees a form fill; sales sees a person; the ad platform sees an identifier. Without a durable lead key and a controlled feedback loop, qualified outcomes are lost or counted more than once.',
    approach: 'A multi-source measurement strategy that captures click identifiers and session attribution at the point of conversion, assigns a persistent lead_id, resolves available first-party identifiers, and returns qualified CRM milestones through Google Ads Data Manager with explicit conversion and deduplication rules.',
    role: 'Lead-generation measurement architecture spanning web tracking, server-side collection, CRM data and offline conversion feedback.',
    capabilities: ['Session and campaign attribution persistence', 'lead_id and first-party user_id strategy', 'GCLID, GBRAID and WBRAID capture', 'Consent-aware email and phone matching', 'CRM lifecycle conversion recovery', 'Google Ads Data Manager activation', 'Duplicate prevention and reconciliation'],
    boundaries: 'This is a strategy and reference architecture. Exact CRM schema, consent implementation, identity precedence, Data Manager connection and conversion action mapping must be adapted to each advertiser. IP address is treated as contextual or diagnostic data, not a durable person-level identity key.',
    colour: 'cyan'
  }
] as const;
