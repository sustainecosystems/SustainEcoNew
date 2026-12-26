// Project portfolio — Section 8 of the brand & content document.
// Order follows the document (most recent first). Photographs are the
// existing SustainEco project images, as the designer note requires:
// "Use the existing project photos from the current website."

const img = (file) => new URL(`../assets/images/${file}`, import.meta.url).href;

export const projectFilters = [
  'All',
  'Waste Management',
  'Legacy Waste',
  'Digital Systems',
  'Research',
  'Recycled Products',
  'Compliance',
];

export const projects = [
  {
    slug: 'msw-characterisation-kolkata',
    title: 'MSW Characterisation & Quantification Study',
    location: 'Kolkata, West Bengal',
    client: 'JSB Growtech',
    period: 'Nov 2026 – Present',
    description:
      'Study of municipal solid waste characterisation and quantification across 144 wards under 16 boroughs of Kolkata Municipal Corporation.',
    tags: ['Waste Management', 'Research'],
    image: img('MSW Characterisation & Quantification Study.jpeg'),
    services: ['research-surveys', 'integrated-solid-waste-management'],
    featured: true,
    caseStudy: {
      challenge:
        'Kolkata Municipal Corporation needed reliable data on the quantity and composition of municipal solid waste across the city to plan processing capacity and meet the new segregation and processing requirements.',
      approach: [
        'Statistically designed sampling across 144 wards in 16 boroughs',
        'Household, commercial and institutional sampling, with seasonal considerations',
        'Physical and chemical characterisation of waste samples',
        'Digital data capture with geo-tagged, time-stamped photos',
      ],
      // Results to be published once the study is complete — e.g. per-capita
      // generation, composition by category, processing capacity recommendations.
      results: null,
    },
  },
  {
    slug: 'mrf-ehs-audit-lucknow',
    title: 'Material Recovery Facility: Site Visit & EHS Audit',
    location: 'Lucknow, Uttar Pradesh',
    client: 'Manoj Garg',
    period: 'Nov 2026 – Present',
    description:
      'Site visit and Environment, Health and Safety (EHS) audit of a Material Recovery Facility.',
    tags: ['Compliance', 'Waste Management'],
    image: img('Material Recovery Facility Site Visit & EHS Audit.jpg'),
    services: ['esg-compliance', 'integrated-solid-waste-management'],
  },
  {
    slug: 'rrr-on-wheels-app',
    title: 'Waste Collection Request Application – "RRR on Wheels"',
    location: null,
    client: null,
    period: 'Nov 2026 – Present',
    description:
      'Design, development, testing, deployment, documentation, training and handover of a waste collection request application.',
    tags: ['Digital Systems'],
    image: img('Waste Collection Request Application.png'),
    services: ['digital-systems'],
  },
  {
    slug: 'waste-operations-tracking-system',
    title: 'Waste Operations Tracking System',
    location: 'NCT of Delhi',
    client: 'Chintan Environmental Research and Action Group',
    period: null,
    description:
      'End-to-end design, development, testing, deployment, documentation, training and handover of a waste tracking platform, including first-year India-based cloud hosting.',
    tags: ['Digital Systems'],
    image: img('Waste Operations Tracking System.png'),
    services: ['digital-systems'],
    featured: true,
  },
  {
    slug: 'recycled-plastic-bin-supply',
    title: 'Recycled Plastic Bin Supply',
    location: 'New Delhi',
    client: 'Invainfra Private Limited',
    period: 'Oct 2026',
    description:
      'Supply of recycled plastic bins for segregated collection at the NBCC office, New Delhi.',
    tags: ['Recycled Products'],
    image: img('Recycled Plastic Bin Supply.jpeg'),
    services: ['recycled-products'],
    featured: true,
  },
  {
    slug: 'dpr-legacy-waste-chamiyala',
    title: 'DPR for Legacy Waste, Chamiyala',
    location: 'Tehri Garhwal, Uttarakhand',
    client: 'Green Infrastructure Solutions',
    period: 'May – Jun 2026',
    description:
      'Detailed Project Report for legacy waste at the waste processing site of Chamiyala Nagar Panchayat.',
    tags: ['Legacy Waste'],
    image: img('DPR for Legacy Waste, Chamiyala.png'),
    services: ['legacy-waste-remediation'],
  },
  {
    slug: 'dpr-legacy-waste-garur',
    title: 'DPR for Legacy Waste, Garur',
    location: 'Uttarakhand',
    client: null,
    period: null,
    description:
      'Detailed Project Report for legacy waste at the waste processing site of Garur Nagar Panchayat.',
    tags: ['Legacy Waste'],
    image: img('DPR for Legacy Waste, Garur.png'),
    services: ['legacy-waste-remediation'],
  },
  {
    slug: 'integrated-waste-baseline-nagpur',
    title: 'Integrated Waste Management Baseline Assessment',
    location: 'Bhiwapur and Wanadongri, Nagpur, Maharashtra',
    client: 'Chintan Environmental Research and Action Group',
    period: 'Apr – Jun 2026',
    description: 'Baseline assessment of integrated waste management in two towns.',
    tags: ['Waste Management', 'Research'],
    image: img('Integrated Waste Management Baseline Assessment.png'),
    services: ['integrated-solid-waste-management', 'research-surveys'],
  },
  {
    slug: 'icc-cricket-fan-survey',
    title: 'ICC Cricket Fan Engagement Survey',
    location: 'United Arab Emirates and South Africa',
    client: 'Researchroma Analytics Private Limited',
    period: 'Mar – Apr 2026',
    description: 'Quantitative survey on cricket fan engagement.',
    tags: ['Research'],
    image: img('ICC Cricket Fan Engagement Survey.jpg'),
    services: ['research-surveys'],
  },
  {
    slug: 'dpr-legacy-waste-dakpatthar',
    title: 'DPR for Legacy Waste, Dakpatthar',
    location: 'Vikasnagar, Uttarakhand',
    client: 'Green Infrastructure Solutions',
    period: 'Feb – Mar 2026',
    description:
      'Detailed Project Report for legacy waste at the waste processing site of Vikasnagar Nagar Palika Parishad at Dakpatthar.',
    tags: ['Legacy Waste'],
    image: img('DPR for Legacy Waste, Dakpatthar.png'),
    services: ['legacy-waste-remediation'],
    featured: true,
  },
  {
    slug: 'real-time-waste-dashboard-ayodhya',
    title: 'Real-Time Waste Data IT Dashboard',
    location: 'Ayodhya, Uttar Pradesh',
    client: 'Chintan Environmental Research and Action Group',
    period: 'Oct – Dec 2025',
    description:
      'Real-time dashboard for waste data: dry waste sent for recycling, wet waste composted, compost produced, methane emission reduction and recycling by category.',
    tags: ['Digital Systems'],
    image: img('Real-Time Waste Data IT Dashboard.png'),
    services: ['digital-systems'],
  },
  {
    slug: 'swm-baseline-ayodhya',
    title: 'Solid Waste Management Baseline Assessment',
    location: 'Ayodhya, Uttar Pradesh',
    client: 'Chintan Environmental Research and Action Group',
    period: 'Oct – Dec 2025',
    description:
      'Baseline assessment of solid waste management across four wards of Ayodhya city.',
    tags: ['Waste Management', 'Research'],
    image: img('Solid Waste Management Baseline Assessment.png'),
    services: ['integrated-solid-waste-management', 'research-surveys'],
  },
];

export const getProject = (slug) => projects.find((p) => p.slug === slug);
export const featuredProjects = projects.filter((p) => p.featured);
export const projectsForService = (slug, limit = 2) =>
  projects.filter((p) => p.services?.includes(slug)).slice(0, limit);

export default projects;
