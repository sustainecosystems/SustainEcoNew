// About Us — Section 5 of the brand & content document.

const img = (file) => new URL(`../assets/images/${file}`, import.meta.url).href;

export const whoWeAre = [
  'SustainEco Systems and Services is an Indian environmental solutions company. We work across the full chain of environmental services – research and planning, infrastructure, operations, technology and reporting – for Urban Local Bodies, government agencies, corporates, industries, NGOs and multilateral partners.',
  'Our work began as a specialist consultancy in waste management and sustainability. Today we also deliver waste aggregation and recycling services, recycled-material products, infrastructure and turnkey projects, and digital platforms that track every kilo of waste from source to certificate.',
  'We have delivered assignments in Uttar Pradesh, Uttarakhand, Maharashtra, Delhi and West Bengal, and survey work in the United Arab Emirates and South Africa.',
];

export const vision =
  'To deliver sustainable, innovative and cost-effective environmental solutions that create cleaner, healthier and more resilient communities.';

export const mission = [
  'Deliver practical, innovative and cost-effective solutions for waste, climate and sustainability challenges.',
  'Help clients meet regulations, use resources efficiently and reduce long-term environmental impact.',
  'Build collaborative partnerships with governments, industries and communities.',
  'Promote awareness, behaviour change and fair livelihoods across the waste value chain.',
];

export const values = [
  ['Integrity', 'We report what the data shows and only promise what we can deliver.'],
  ['Inclusion', "We value the work of waste pickers, sanitation workers and women's groups."],
  ['Innovation', 'We use technology and new models where they make a real difference.'],
  ['Accountability', 'We measure results and share them openly with clients and communities.'],
  ['Partnership', 'We work alongside clients and local institutions, not around them.'],
];

export const approach = [
  ['Client-centric solutions', 'We start from your problem, your budget and your regulatory deadlines.'],
  ['Global practice, local insight', 'International standards (GHG Protocol, ISO 14064, GRI) adapted to Indian cities and supply chains.'],
  ['Collaborative partnerships', 'We work with ULBs, recyclers, self-help groups and technology partners.'],
  ['Innovation and technology', 'Dashboards, mobile data collection and GIS for transparent decision-making.'],
  ['Measurable impact', 'Every engagement has clear indicators, baselines and reporting.'],
];

export const extraDifferentiators = [
  ['Flexible engagement', 'Short assignments, long-term retainers, or build-operate models.'],
  ['One accountable partner', 'Fewer hand-offs between consultants, contractors and IT vendors.'],
];

// Director — Section 5.3. Text exactly as given in the content document.
// [TO CONFIRM] years of experience, past organisations and key achievements.
export const director = {
  name: 'Shashi Ranjan Chaudhary',
  role: 'Director',
  image: img('Shashi Ranjan.jpeg'),
  bio: [
    "Shashi is an environmental professional with a Master's degree in Ecology and Environmental Sciences. He founded SustainEco to bring together field evidence, planning and implementation for cleaner and more resilient cities.",
    'He has led assignments in solid waste baseline assessments, legacy waste DPRs, municipal solid waste characterisation, EHS audits and digital waste-tracking systems for government, NGO and private clients.',
  ],
};

// Advisory board — Section 5.3. The content document supplies these as
// [PLACEHOLDER] profiles: advisor details had not been shared when it was
// written. Replace each name, organisation and figure before go-live.
export const advisorsArePlaceholders = true;

export const advisors = [
  {
    name: 'Advisor name',
    role: 'Senior Advisor – Waste & Circular Economy',
    expertise: 'Urban waste policy, EPR, MRF operations',
    bio: 'Former senior role in [organisation]; [X] years of experience in municipal solid waste and circular economy programmes.',
  },
  {
    name: 'Advisor name',
    role: 'Advisor – Climate & ESG',
    expertise: 'GHG accounting, BRSR, carbon markets',
    bio: '[X] years advising companies on climate disclosure and decarbonisation.',
  },
  {
    name: 'Advisor name',
    role: 'Advisor – Technology',
    expertise: 'Digital platforms, data systems, GIS',
    bio: 'Technology leader with experience building enterprise platforms.',
  },
  {
    name: 'Advisor name',
    role: 'Advisor – Social Development',
    expertise: 'Community engagement, livelihoods, gender',
    bio: '[X] years with NGOs and development agencies.',
  },
];

// Section 5.6 — shown only once each item is in place.
export const registrations = [
  'Certificate of Incorporation – CIN',
  'GST registration · PAN · TAN · Udyam (MSME) registration',
  'Startup India (DPIIT) recognition',
  'Empanelments: ULBs, state agencies, CPCB EPR portal',
  'ISO 9001 / 14001 / 45001 – planned',
];

export const policiesList = [
  'Environment, Health & Safety',
  'Code of Conduct',
  'Anti-bribery',
  'Prevention of Sexual Harassment (POSH)',
  'Data Protection',
];
