// Impact — Section 9 of the brand & content document.
// Designer note: the old figures (100+ clients, 150+ projects, 50,000+ lives,
// 18+ states) are replaced with these smaller, verifiable numbers.

export const impactStats = [
  { value: 12, suffix: '+', label: 'Assignments delivered and ongoing', basis: 'Projects listed on the Projects page' },
  { value: 10, suffix: '+', label: 'Clients and partners', basis: 'Project clients and partner agencies' },
  { value: 5, suffix: ' + 2', label: 'States/UTs in India + countries', basis: 'UP, Uttarakhand, Maharashtra, Delhi, West Bengal; UAE and South Africa' },
  { value: 144, suffix: '', label: 'Wards covered in a single MSW study', basis: 'Kolkata study' },
];

export const statsNote =
  'Numbers are kept modest and verifiable. They are updated every quarter.';

// Section 9.2 — SDG alignment. Colours are the official UN SDG wheel colours.
export const sdgs = [
  { n: 5, name: 'Gender Equality', color: '#FF3A21', how: "Women's groups in recycling, upcycling and collection programmes" },
  { n: 6, name: 'Clean Water and Sanitation', color: '#26BDE2', how: 'City sanitation plans, faecal sludge management, watershed work' },
  { n: 8, name: 'Decent Work', color: '#A21942', how: 'Fair payments and safer work for waste pickers and aggregators' },
  { n: 9, name: 'Industry, Innovation and Infrastructure', color: '#FD6925', how: 'MRFs, recycling infrastructure and digital platforms' },
  { n: 11, name: 'Sustainable Cities', color: '#FD9D24', how: 'Integrated waste management and legacy waste remediation' },
  { n: 12, name: 'Responsible Consumption and Production', color: '#BF8B2E', how: 'EPR, recycling and recycled products' },
  { n: 13, name: 'Climate Action', color: '#3F7E44', how: 'GHG inventories, decarbonisation, methane avoidance' },
  { n: 15, name: 'Life on Land', color: '#56C02B', how: 'Land reclamation, afforestation and biodiversity' },
];

// Section 9.3 — project footprint.
export const footprint = {
  states: ['Uttar Pradesh', 'Uttarakhand', 'Maharashtra', 'Delhi', 'West Bengal'],
  countries: ['United Arab Emirates', 'South Africa'],
};

// Section 9.4 — policy alignment, also used as the Policy Tracker.
export const policyNote =
  'These summaries are based on information available up to mid-2026. Check each against the latest notification on the MoEFCC, CPCB, MoHUA and SEBI websites before relying on them — rules and dates change often.';

export const policies = [
  {
    rule: 'Solid Waste Management Rules, 2026',
    means:
      'Replace the SWM Rules, 2016 (in force from April 2026). Four-stream segregation (wet, dry, sanitary, special care); greater responsibility and portal registration for bulk waste generators; tighter limits on landfilling unsegregated waste; polluter-pays charges.',
    helps: ['bulk-waste-generator-services', 'integrated-solid-waste-management', 'digital-systems'],
  },
  {
    rule: 'Swachh Bharat Mission-Urban 2.0 (2021–26)',
    means:
      'Garbage-Free Cities; remediation of all legacy dumpsites; MRFs and processing capacity; star rating and Swachh Survekshan.',
    helps: ['legacy-waste-remediation', 'integrated-solid-waste-management', 'urban-sanitation'],
  },
  {
    rule: 'Plastic Waste Management Rules, 2016 (as amended, incl. EPR Guidelines 2022)',
    means:
      'Ban on identified single-use plastics; EPR targets for producers, importers and brand owners; recycled-content and recycling obligations; centralised CPCB EPR portal.',
    helps: ['plastic-recycling-epr'],
  },
  {
    rule: 'E-Waste (Management) Rules, 2022',
    means:
      'EPR for producers with recycling targets; registration of recyclers and refurbishers; EPR certificates through the CPCB portal.',
    helps: ['e-waste-battery-recycling'],
  },
  {
    rule: 'Battery Waste Management Rules, 2022',
    means:
      'EPR for all battery types, including EV batteries; collection and recycling targets; minimum recovery of materials.',
    helps: ['e-waste-battery-recycling'],
  },
  {
    rule: 'EPR for waste tyres and used oil (Hazardous and Other Wastes Rules amendments)',
    means: 'Producers must meet recycling obligations through registered recyclers.',
    helps: ['plastic-recycling-epr'],
  },
  {
    rule: 'Construction and Demolition Waste Management Rules, 2025',
    means:
      'Responsibility for large C&D waste generators; use of recycled C&D materials in construction.',
    helps: ['integrated-solid-waste-management', 'infrastructure-turnkey'],
  },
  {
    rule: 'Bio-Medical Waste Management Rules, 2016 (as amended)',
    means: 'Segregation and treatment through authorised common facilities.',
    helps: ['bulk-waste-generator-services'],
  },
  {
    rule: 'Mission LiFE (Lifestyle for Environment)',
    means: 'Citizen behaviour change for sustainable consumption.',
    helps: ['social-development'],
  },
  {
    rule: 'Carbon Credit Trading Scheme, 2023 and Green Credit Programme',
    means:
      'Indian carbon market with emission-intensity targets for obligated sectors; green credits for actions such as tree plantation and water conservation.',
    helps: ['climate-advisory', 'natural-resource-management'],
  },
  {
    rule: 'SEBI BRSR and BRSR Core',
    means:
      'Sustainability disclosure for top listed companies, with assurance of core indicators and value-chain disclosures.',
    helps: ['esg-compliance'],
  },
  {
    rule: "India's climate targets – Net Zero by 2070; updated NDC",
    means: 'Emission-intensity reduction and non-fossil energy targets.',
    helps: ['climate-advisory'],
  },
  {
    rule: 'NAMASTE scheme (sanitation workers and waste pickers)',
    means: 'Safety, social security and enterprise support for sanitation workers, extended to waste pickers.',
    helps: ['social-development'],
  },
];
