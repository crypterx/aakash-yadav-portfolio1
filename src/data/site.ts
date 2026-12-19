export const site = {
  name: 'Aakash Yadav',
  role: 'Marketing Analytics & MarTech Specialist | Tracking, Attribution & Growth',
  email: 'eraakash@live.com',
  linkedin: 'https://www.linkedin.com/in/tensorflow-aakash/details/certifications/',
  location: 'Gurugram, India',
  intro:
    'I bring 4.5+ years of experience across marketing analytics, tracking and attribution, helping teams improve conversion data quality and make better growth decisions. I am interested in roles where marketing, data and technology meet.',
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
      evidence: [
        ['99.3%', 'paid social traffic missing GA4 campaign_id in the reviewed analysis'],
        ['4 / 16', 'Meta campaigns with trackable campaign attribution'],
        ['₹16.5K vs ₹12.46L', 'GA4 campaign revenue vs Meta-reported revenue in the reviewed period']
      ],
      note: 'Figures are from a historical project analysis. Platform attribution windows and reporting definitions differ; the figures should not be interpreted as a like-for-like revenue reconciliation.'
    },
    {
      label: 'Paid media · D2C',
      title: 'Improving acquisition efficiency with stronger campaign feedback',
      problem: 'The challenge was to move beyond surface-level campaign metrics and understand the relationship between media investment, order quality and return.',
      work: 'Worked across paid media optimisation and measurement for a D2C account, with attention to remarketing performance and the quality of conversion signals.',
      evidence: [
        ['~₹40L', 'monthly media investment in the cited period'],
        ['~4x', 'reported ROAS in the cited period'],
        ['4.3%', 'dynamic product remarketing CTR']
      ],
      note: 'Historical account figures. Confirm the reporting period, attribution methodology and disclosure permissions before publishing.'
    },
    {
      label: 'Real estate · Lead generation',
      title: 'Connecting search visibility with lead quality',
      problem: 'Campaign performance needed to be assessed beyond clicks and raw lead volume, with stronger attention to visibility and downstream lead quality.',
      work: 'Supported search campaign optimisation and measurement over an approximately eight-month engagement.',
      evidence: [
        ['~8 months', 'engagement duration'],
        ['2x', 'increase in absolute top impression share reported during the engagement']
      ],
      note: 'The lead-quality improvement is described qualitatively here. Add a verified baseline and outcome metric if available.'
    }
  ],
  stack: {
    production: ['Google Tag Manager', 'GA4', 'Google Ads', 'Meta Ads', 'Server-side GTM', 'Meta Conversions API', 'Looker Studio'],
    working: ['BigQuery', 'SQL', 'AppsFlyer', 'Adjust', 'Cloudflare', 'Salesforce / CRM integrations', 'Power BI'],
    developing: ['Cloudflare Workers', 'D1', 'KV', 'Queues', 'Astro', 'n8n workflows']
  }
};
