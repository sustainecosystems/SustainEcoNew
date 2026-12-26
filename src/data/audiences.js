// Who We Serve — Section 7 of the brand & content document.
export const audiences = [
  {
    slug: 'government',
    name: 'Government & Urban Local Bodies',
    icon: 'Landmark',
    headline: 'Helping cities meet national missions and new rules on the ground.',
    summary:
      'SWM plans, DPRs, legacy waste remediation, benchmarking and ward-level digital monitoring for ULBs and state agencies.',
    help: [
      'SWM plans, DPRs and tender documents for SBM-U 2.0 funding',
      'Legacy dumpsite assessment and biomining monitoring',
      'Waste characterisation studies and service level benchmarking',
      'Digital dashboards for ward-level monitoring',
      'IEC campaigns and waste-picker inclusion',
    ],
    image: 'Ministry of Urban Development, Government of India.jpeg',
  },
  {
    slug: 'corporates',
    name: 'Corporates, Brand Owners & Producers',
    icon: 'Briefcase',
    headline: 'Compliance, credible disclosure and visible circularity.',
    summary:
      'EPR, carbon and BRSR support for producers, importers and brand owners, plus CSR design and recycled-material products.',
    help: [
      'EPR compliance for plastic, e-waste, batteries and tyres',
      'Carbon footprint, GHG inventory and net-zero roadmaps',
      'BRSR and ESG reporting',
      'CSR programme design and implementation support',
      'Recycled-material products for offices and CSR projects',
    ],
    image: 'Climate Action Through Innovation.jpeg',
  },
  {
    slug: 'bulk-waste-generators',
    name: 'Bulk Waste Generators',
    icon: 'Building2',
    headline:
      'Stay compliant with the Solid Waste Management Rules, 2026 – and go zero waste.',
    summary:
      'Segregation, on-site processing, authorised channelisation and portal registration for large generators.',
    help: [
      'Housing societies, offices, malls, hotels, hospitals, campuses and events',
      'Segregation set-up, collection and authorised disposal',
      'On-site composting and biogas',
      'Portal registration and diversion certificates',
    ],
    image: 'Environmental Sustainability.jpeg',
  },
  {
    slug: 'industries-recyclers',
    name: 'Industries & Recyclers',
    icon: 'Factory',
    headline: 'Reliable material supply and compliant operations.',
    summary:
      'Quality-checked recyclables, aggregator linkages, EHS audits, consents and plant set-up with O&M.',
    help: [
      'Sorted, quality-checked recyclables with low contamination',
      'Aggregator linkages and logistics',
      'EHS audits, consents and pollution control compliance',
      'Plant set-up, equipment and O&M',
    ],
    image: 'Waste Management & Circular Economy.jpeg',
  },
  {
    slug: 'development-partners',
    name: 'Development Partners, NGOs & Foundations',
    icon: 'Globe',
    headline: 'A field-ready implementation and research partner.',
    summary:
      'Baselines, surveys and impact evaluation, community implementation, knowledge products and monitoring platforms.',
    help: [
      'Baseline studies, surveys and impact evaluation',
      'Programme implementation with communities',
      'Knowledge products and capacity building',
      'Technology platforms for programme monitoring',
    ],
    image: 'Social Development & Socio-Economic Studies.jpeg',
  },
];

export const getAudience = (slug) => audiences.find((a) => a.slug === slug);
