// Company identity — Section 2.1 of the brand & content document.
export const company = {
  legalName: 'SustainEco Systems and Services Private Limited',
  shortName: 'SustainEco',
  // Designer note (Section 1): show "Private Limited"/"Pvt. Ltd." and the CIN
  // only after the Certificate of Incorporation is issued. Until then use the
  // display name below.
  displayName: 'SustainEco Systems & Services',
  incorporated: false,
  tagline: 'Cleaner Cities. Circular Economies. Climate-Ready Futures.',
  positioning:
    'SustainEco is a full-service environmental solutions company. We help governments, cities, businesses and development partners turn environmental challenges into working systems: from field diagnostics and project reports to waste collection, recycling, infrastructure, digital monitoring and climate and ESG reporting. We combine evidence, engineering, technology and community partnership, so that solutions are compliant, financially viable and inclusive.',
  website: 'www.sustaineco.co.in',
  email: 'info@sustaineco.co.in',
  careersEmail: 'careers@sustaineco.co.in',
  phone: '+91 95550 61630',
  address:
    'Flat 1806, Tower O, Ajnara Le Garden, Sector 16B, Greater Noida West, Uttar Pradesh – 201306',
  cin: null, // [TO CONFIRM] after incorporation
  gstin: null, // [TO CONFIRM]
};

// Three brand pillars — Section 2.4.
export const pillars = {
  A: {
    key: 'A',
    slug: 'environmental',
    name: 'Environmental',
    label: 'Environmental Solutions',
    chip: 'bg-[#E2F3E8] text-[#146B45]',
    covers:
      'Waste management, recycling, circular economy, climate, ESG, natural resources, sanitation',
    message:
      'We plan, build and run systems that keep waste out of landfills and carbon out of the air.',
    home:
      'Integrated solid waste management, legacy waste remediation, plastic, e-waste, battery and textile recycling, sanitation, climate and ESG advisory, environmental compliance and nature-based solutions.',
  },
  B: {
    key: 'B',
    slug: 'social',
    name: 'Social',
    label: 'Social Impact',
    chip: 'bg-[#E4EFF8] text-[#1F5F8B]',
    covers:
      'Community engagement, IEC and behaviour change, waste-picker inclusion, livelihoods, capacity building, research and M&E',
    message:
      'Every solution we design puts people at the centre – especially the workers who keep our cities clean.',
    home:
      'Community engagement, behaviour change campaigns, inclusion of waste pickers and sanitation workers, skilling and capacity building, research, surveys and impact evaluation.',
  },
  C: {
    key: 'C',
    slug: 'economic-technology',
    name: 'Economic & Technology',
    label: 'Economic & Technology',
    chip: 'bg-[#FDF1D6] text-[#8A5B00]',
    covers:
      'Waste trading and aggregation, EPR services, infrastructure and turnkey projects, procurement, digital platforms, transaction advisory',
    message: 'We make sustainability bankable, traceable and data-driven.',
    home:
      'Waste aggregation and trading, EPR and recycling certificates, infrastructure and turnkey projects, procurement and O&M, digital platforms and transaction advisory.',
  },
};

// Header navigation — Section 3.
export const mainNav = [
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Who We Serve', to: '/who-we-serve' },
  { label: 'Projects', to: '/projects' },
  { label: 'Impact', to: '/impact' },
  { label: 'Insights', to: '/insights' },
  { label: 'Careers', to: '/careers' },
];

export const footerNav = {
  Company: [
    { label: 'About Us', to: '/about' },
    { label: 'Leadership & Advisors', to: '/about#leadership' },
    { label: 'Impact', to: '/impact' },
    { label: 'Careers', to: '/careers' },
    { label: 'Contact', to: '/contact' },
  ],
  Services: [
    { label: 'Environmental', to: '/services/environmental' },
    { label: 'Social', to: '/services/social' },
    { label: 'Economic & Technology', to: '/services/economic-technology' },
    { label: 'Who We Serve', to: '/who-we-serve' },
    { label: 'Projects', to: '/projects' },
  ],
  Insights: [
    { label: 'Blog', to: '/insights' },
    { label: 'Publications', to: '/insights/publications' },
    { label: 'Policy Tracker', to: '/impact#policy' },
    { label: 'Media & News', to: '/insights/news' },
  ],
};

export const legalNav = [
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Terms of Use', to: '/terms-of-service' },
  { label: 'Disclaimer', to: '/disclaimer' },
];

// Trust strip — Section 4, Home SECTION 2. [TO CONFIRM logo permission for each]
export const trustedBy = [
  'Ministry of Housing and Urban Affairs',
  'Central Water Commission',
  'Inland Waterways Authority of India',
  'Chhattisgarh Environment Conservation Board',
  'Ladakh Ecological Development Group (LEDeG)',
  'Chintan Environmental Research and Action Group',
  'Green Infrastructure Solutions',
  'JSB Growtech',
  'Invainfra',
  'Researchroma Analytics',
];

// Home SECTION 1 — rotating hero messages.
export const heroMessages = [
  'Aligned with the Solid Waste Management Rules, 2026 – helping cities and bulk waste generators comply.',
  'From legacy dumpsite to reclaimed land – DPRs, biomining planning and monitoring.',
  'Every kilo accounted for – real-time dashboards from collection to certificate.',
];

// Home SECTION 6 — how we work.
export const workflow = [
  ['Diagnose', 'Field surveys, waste characterisation, baseline and gap assessments.'],
  ['Design', 'Master plans, DPRs, compliance roadmaps and bankable project reports.'],
  ['Deliver', 'Collection systems, MRFs, recycling linkages, procurement and installation.'],
  ['Digitise', 'Real-time dashboards, MIS and traceability from source to certificate.'],
  ['Demonstrate', 'Monitoring, reporting, EPR and ESG disclosures, and impact evaluation.'],
];

// Home SECTION 9 / About 5.5 — why SustainEco.
export const whyUs = [
  ['Integrated, end-to-end', 'Diagnostics, planning, reports, procurement, operations and digital monitoring under one roof.'],
  ['Evidence-led', 'Baseline assessments, waste characterisation and field research behind every recommendation.'],
  ['Implementation-ready', 'Practical roadmaps, bankable DPRs and tender documents that move projects from concept to funding.'],
  ['Digital by design', 'Dashboards and MIS that turn field data into clear, decision-ready insight.'],
  ['Policy-aligned', "Solutions built around the SWM Rules 2026, EPR frameworks, SBM-U 2.0, BRSR and India's climate commitments."],
  ['Community-centred', "Waste pickers, women's groups and local communities as partners in every programme."],
];

// Home SECTION 10 — policy alignment strip.
export const policyChips = [
  'Swachh Bharat Mission-Urban 2.0',
  'SWM Rules 2026',
  'EPR – plastic, e-waste, battery, tyres',
  'C&D Waste Rules',
  'Mission LiFE',
  'Carbon Credit Trading Scheme',
  'BRSR',
  'Net Zero 2070',
];
