export const site = {
  name: 'Aakash Yadav',
  role: 'Marketing Technology & Measurement Engineer',
  email: 'eraakash@live.com',
  linkedin: 'https://www.linkedin.com/in/tensorflow-aakash/',
  location: 'Gurugram, India',
  intro:
    'I build the systems that connect advertising investment, customer data, measurement and business outcomes. My work spans campaign economics, tracking infrastructure, attribution, CRM feedback and marketing automation.',
  capabilities: [
    {
      number: '01',
      title: 'Performance & growth',
      description: 'Campaign economics, acquisition efficiency and decision systems that optimise for qualified outcomes, not vanity metrics.',
      items: ['Google Ads & Meta Ads', 'Programmatic media', 'CAC, ROAS & contribution economics', 'Lead quality feedback loops']
    },
    {
      number: '02',
      title: 'Measurement engineering',
      description: 'Reliable event collection, conversion tracking and attribution foundations across web, server and advertising platforms.',
      items: ['GTM & server-side GTM', 'GA4 event architecture', 'Meta CAPI & Enhanced Conversions', 'Consent Mode & measurement QA']
    },
    {
      number: '03',
      title: 'MarTech & customer data',
      description: 'Connecting customer signals across platforms so teams can activate data with more confidence.',
      items: ['CDP concepts & event pipelines', 'Identity resolution foundations', 'CRM and media integrations', 'Audience and journey design']
    },
    {
      number: '04',
      title: 'Analytics & automation',
      description: 'Turning fragmented operational data into clear analysis, repeatable workflows and actionable reporting.',
      items: ['SQL & BigQuery', 'Looker Studio & Power BI', 'APIs, webhooks & integrations', 'n8n, Zapier & Make']
    }
  ],
  sectors: [
    ['E-commerce & D2C', 'Acquisition economics, product feeds, checkout measurement, retention and revenue attribution.'],
    ['SaaS & B2B', 'Lead lifecycle tracking, CRM feedback, pipeline measurement and account-level acquisition insights.'],
    ['Healthcare', 'Lead quality measurement, privacy-aware tracking and appointment funnel analysis.'],
    ['Real estate', 'Lead source integrity, qualification feedback and media optimisation against downstream outcomes.'],
    ['Travel & hospitality', 'Booking funnel instrumentation, channel analysis and revenue measurement.'],
    ['Apps & fintech', 'App event measurement, MMP integrations, funnel analysis and conversion quality.']
  ],
  caseStudies: [
    {
      label: 'E-commerce · Measurement audit',
      title: 'Finding the gap between platform-reported and analytics revenue',
      problem: 'Paid social campaign identifiers were missing from GA4 for the majority of the reviewed traffic, making campaign-level comparison and diagnosis unreliable.',
      work: 'Reviewed the GoKwik and Stape measurement path, campaign parameter persistence and event implementation. Identified tracking coverage and revenue discrepancies that needed reconciliation.',
      evidence: [],
      note: 'Historical measurement analysis. Specific figures will be added after the reporting period, attribution definitions and disclosure permissions are confirmed.'
    },
    {
      label: 'Paid media · D2C',
      title: 'Improving acquisition efficiency with stronger campaign feedback',
      problem: 'The challenge was to move beyond surface-level campaign metrics and understand the relationship between media investment, order quality and return.',
      work: 'Worked across paid media optimisation and measurement for a D2C account, with attention to remarketing performance and the quality of conversion signals.',
      evidence: [],
      note: 'Historical D2C engagement. Verified investment, return and remarketing figures will be added after the reporting period and disclosure permissions are confirmed.'
    },
    {
      label: 'Real estate · Lead generation',
      title: 'Connecting search visibility with lead quality',
      problem: 'Campaign performance needed to be assessed beyond clicks and raw lead volume, with stronger attention to visibility and downstream lead quality.',
      work: 'Supported search campaign optimisation and measurement over an approximately eight-month engagement.',
      evidence: [],
      note: 'Historical search engagement. Verified visibility and downstream lead-quality outcomes will be added once the baseline and reporting period are confirmed.'
    }
  ],
  stack: {
    production: ['Google Tag Manager', 'GA4', 'Google Ads', 'Meta Ads', 'Server-side GTM', 'Meta Conversions API', 'Looker Studio'],
    working: ['BigQuery', 'SQL', 'AppsFlyer', 'Adjust', 'Cloudflare', 'Salesforce / CRM integrations', 'Power BI'],
    developing: ['Cloudflare Workers', 'D1', 'KV', 'Queues', 'Astro', 'n8n workflows']
  }
};
