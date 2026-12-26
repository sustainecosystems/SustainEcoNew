// All 16 services — Section 6 of the brand & content document.
// Every headline, intro, bullet, "Who it's for" and "Outcomes" line below is
// taken verbatim from that document. Only pillar, icon and photograph are
// mapped here.
//
// Note: service photographs are not shown on the service pages, so no image
// field is carried here. The matching photos are kept in unused-assets/.
//
// pillar: A = Environmental, B = Social, C = Economic & Technology

export const services = [
  {
    slug: "integrated-solid-waste-management",
    name: "Integrated Solid Waste Management",
    pillar: 'A',
    icon: 'Recycle',
    headline: "Waste systems that work – for every ward, every day.",
    intro: "We help cities and institutions design and improve the full waste chain: generation, segregation, collection, transport, processing and disposal. Our plans are built on field data and designed to meet the four-stream segregation and processing requirements of the Solid Waste Management Rules, 2026. [VERIFY]",
    // Verbatim "WHAT WE OFFER" bullets from the content document.
    offers: [
      "Waste quantification and characterisation – ward-level sampling and analysis to size infrastructure correctly",
      "Integrated SWM plans and DPRs – city and cluster plans aligned with SBM-U 2.0",
      "Collection, logistics and route optimisation – efficient door-to-door and bulk collection models that cut cost and emissions",
      "Processing and disposal planning – composting, biomethanation, RDF and recycling options that divert waste from landfill",
      "MRF design, upgrades and operations – throughput, purity and revenue improvements for Material Recovery Facilities",
      "Construction and demolition (C&D) waste plans – collection points and processing in line with the C&D Waste Management Rules [VERIFY]",
    ],
    whoFor: "Urban Local Bodies, development authorities, state missions, townships, campuses",
    outcomes: "Garbage-Free City star rating, Swachh Survekshan scores, landfill diversion, lower O&M cost",
  },
  {
    slug: "bulk-waste-generator-services",
    name: "Bulk Waste Generator Services",
    pillar: 'A',
    icon: 'Building2',
    headline: "Compliance and zero-waste operations for large waste generators.",
    intro: "Under the Solid Waste Management Rules, 2026, bulk waste generators – such as housing societies, offices, malls, hotels, hospitals, campuses and event organisers – are responsible for segregating and processing their waste and registering on the online portal. [VERIFY] SustainEco provides a complete service so you stay compliant and reduce what goes to landfill.",
    // Verbatim "WHAT WE OFFER" bullets from the content document.
    offers: [
      "Waste audits and segregation set-up (wet, dry, sanitary, special care)",
      "Collection and channelisation to authorised recyclers and processors",
      "On-site composting and biogas units – supply, installation and O&M",
      "Zero-waste events – planning, volunteers and diversion reports",
      "Registration and reporting support on government portals",
      "Diversion and recycling certificates with digital traceability",
    ],
    whoFor: "Housing societies, corporate offices, malls, hotels, hospitals, educational campuses, event organisers",
    outcomes: "Regulatory compliance, verified diversion data for ESG reports, lower disposal fees",
  },
  {
    slug: "legacy-waste-remediation",
    name: "Legacy Waste & Dumpsite Remediation",
    pillar: 'A',
    icon: 'Shovel',
    headline: "From dumpsite to reclaimed land.",
    intro: "Legacy dumpsites are a priority under Swachh Bharat Mission-Urban 2.0. We prepare the technical and financial groundwork that ULBs need to clear them and reclaim land safely.",
    // Verbatim "WHAT WE OFFER" bullets from the content document.
    offers: [
      "Site surveys – drone and total-station volumetric surveys, sampling and composition analysis",
      "Detailed Project Reports (DPRs) for biomining and bioremediation",
      "Tender documents and bid process support",
      "Third-party monitoring of biomining progress and quality of recovered fractions",
      "Land reclamation and end-use plans for cleared land",
      "Linkages for RDF to cement plants and inert material use",
    ],
    whoFor: "ULBs, state urban development departments, SBM-U state mission directorates",
    outcomes: "Approved DPRs, land reclaimed, reduced methane and fire risk",
  },
  {
    slug: "plastic-recycling-epr",
    name: "Plastic Waste Aggregation, Recycling & EPR",
    pillar: 'A',
    icon: 'Package',
    headline: "A dependable, traceable link between waste and authorised recyclers.",
    intro: "We connect waste aggregators, ULBs and bulk generators with authorised recyclers, and help producers, importers and brand owners meet their Extended Producer Responsibility (EPR) targets under the Plastic Waste Management Rules.",
    // Verbatim "WHAT WE OFFER" bullets from the content document.
    offers: [
      "Aggregator–recycler linkages with assured, on-time payments to aggregators",
      "Quality assurance – sorted plastic with contamination below 3%",
      "Waste procurement and logistics – sourcing, grading and transport",
      "Recycling and EPR certificate facilitation through the CPCB centralised EPR portal [VERIFY]",
      "EPR compliance support – registration, targets, annual returns and audit readiness",
      "Plastic banks – community collection, segregation and aggregation points",
    ],
    whoFor: "Producers, importers and brand owners (PIBOs), ULBs, aggregators, recyclers",
    outcomes: "Met EPR targets, traceable material flows, fair income for collectors",
  },
  {
    slug: "e-waste-battery-recycling",
    name: "E-Waste & Battery Waste Recycling",
    pillar: 'A',
    icon: 'BatteryCharging',
    headline: "Secure, compliant recycling for electronics and batteries.",
    intro: "We collect and channel electronic and battery waste to authorised dismantlers and recyclers, with documentation that supports your obligations under the E-Waste (Management) Rules, 2022 and the Battery Waste Management Rules, 2022. [VERIFY]",
    // Verbatim "WHAT WE OFFER" bullets from the content document.
    offers: [
      "Collection and reverse logistics – scheduled pick-ups, collection drives and drop-off points",
      "Secure IT asset disposition – inventory, documented handover, data wiping or physical destruction",
      "Segregation and safe dismantling through authorised partners",
      "Resource recovery of metals, plastics and other materials",
      "Hazardous component handling – batteries and hazardous fractions to authorised facilities",
      "EPR documentation and traceability reports",
    ],
    whoFor: "Corporates, IT parks, institutions, manufacturers, government offices",
    outcomes: "Data security, compliance records, recovered materials",
  },
  {
    slug: "textile-recycling",
    name: "Textile Waste Recycling",
    pillar: 'A',
    icon: 'Shirt',
    headline: "Giving textiles a second life.",
    intro: "We run collection, sorting and recycling programmes for post-consumer and pre-consumer textile waste, working with women's groups and recyclers.",
    // Verbatim "WHAT WE OFFER" bullets from the content document.
    offers: [
      "Collection programmes – bins, drives and take-back for households, institutions, retailers and brands",
      "Sorting and grading by fibre, condition and end use",
      "Reuse and upcycling into bags, furnishings and other products",
      "Fibre recovery and recycling into yarn, wipes, insulation and stuffing",
      "Pre-consumer waste solutions for garment units – cutting scraps, offcuts and surplus stock",
      "Community and livelihood initiatives with women's groups",
    ],
    whoFor: "Fashion and retail brands, garment manufacturers, institutions, RWAs",
    outcomes: "Diverted textile waste, new livelihoods, circularity data for brands",
  },
  {
    slug: "urban-sanitation",
    name: "Urban Sanitation & City Planning",
    pillar: 'A',
    icon: 'Droplets',
    headline: "Turning sanitation mandates into results.",
    intro: "We help municipal and urban bodies translate national missions into practical, benchmarked sanitation strategies.",
    // Verbatim "WHAT WE OFFER" bullets from the content document.
    offers: [
      "City Sanitation Plans (CSPs) aligned with local development priorities",
      "Service Level Benchmarking (SLB) against national benchmarks",
      "ODF+, ODF++ and Water+ readiness assessments [VERIFY]",
      "Faecal sludge and septage management planning",
      "Systemic gap analysis of infrastructure, regulation and capacity",
      "Phased improvement roadmaps with capital and operating plans",
    ],
    whoFor: "ULBs, state urban departments, AMRUT 2.0 and SBM-U 2.0 cells",
    outcomes: "Better service levels, certification readiness, funded projects",
  },
  {
    slug: "climate-advisory",
    name: "Carbon Footprint & Climate Advisory",
    pillar: 'A',
    icon: 'Cloud',
    headline: "Measure emissions. Disclose with confidence. Decarbonise.",
    intro: "We help organisations measure emissions, strengthen disclosures and plan credible pathways to net zero, in line with India's climate commitments and the Carbon Credit Trading Scheme. [VERIFY]",
    // Verbatim "WHAT WE OFFER" bullets from the content document.
    offers: [
      "Carbon footprint assessment – organisation, facility and product level",
      "GHG inventories – Scope 1, 2 and 3, following the GHG Protocol",
      "Industrial GHG assessment, including effluent treatment plants",
      "Carbon accounting and MRV tools",
      "Decarbonisation and net-zero roadmaps",
      "ISO 14064 readiness and support for third-party verification",
      "Carbon and green credit project scoping (Carbon Credit Trading Scheme, Green Credit Programme) [VERIFY]",
      "Climate risk and resilience assessments for cities and assets",
    ],
    whoFor: "Listed and unlisted companies, MSMEs in supply chains, industrial units, cities",
    outcomes: "Reliable emissions data, reduction plans, disclosure readiness",
  },
  {
    slug: "esg-compliance",
    name: "ESG, BRSR & Environmental Compliance",
    pillar: 'A',
    icon: 'ClipboardCheck',
    headline: "From compliance to competitive advantage.",
    intro: "We support companies and projects with ESG assessment, Business Responsibility and Sustainability Reporting (BRSR), and environmental and safety compliance.",
    // Verbatim "WHAT WE OFFER" bullets from the content document.
    offers: [
      "ESG assessments and materiality analysis",
      "BRSR and BRSR Core reporting support; GRI-aligned sustainability reports [VERIFY]",
      "Environmental Impact Assessment (EIA) and Environmental Management Plans (EMP)",
      "Environmental, Health & Safety (EHS) audits of plants, MRFs and facilities",
      "Consent and authorisation support with State Pollution Control Boards",
      "Green certifications – support for green building, eco-label and zero-waste certifications",
      "Supply-chain sustainability assessments",
    ],
    whoFor: "Listed companies and their value chains, industries, infrastructure projects, waste facilities",
    outcomes: "Audit-ready disclosures, regulatory approvals, lower risk",
  },
  {
    slug: "natural-resource-management",
    name: "Natural Resource Management & Nature-based Solutions",
    pillar: 'A',
    icon: 'Trees',
    headline: "Restoring the ecosystems we depend on.",
    intro: "We plan and implement projects that restore land, water and biodiversity, often with communities as partners.",
    // Verbatim "WHAT WE OFFER" bullets from the content document.
    offers: [
      "Afforestation and forest restoration, including carbon sequestration planning",
      "Watershed development and rainwater harvesting",
      "Water resource management and efficient irrigation",
      "Biodiversity conservation and ecosystem services valuation",
      "Land and soil restoration of degraded sites",
      "Participatory resource governance with local institutions",
    ],
    whoFor: "CSR programmes, state forest and water departments, development partners, companies with land assets",
    outcomes: "Restored land and water, green credits, community benefits",
  },
  {
    slug: "social-development",
    name: "Social Development, IEC & Capacity Building",
    pillar: 'B',
    icon: 'Megaphone',
    headline: "People at the centre of every solution.",
    intro: "Environmental systems only work when people use them. We design and run programmes that build awareness, skills and fair livelihoods.",
    // Verbatim "WHAT WE OFFER" bullets from the content document.
    offers: [
      "Information, Education and Communication (IEC) and behaviour change campaigns",
      "Community engagement and citizen participation models",
      "Training and capacity building for ULB staff, industries, institutions and community groups",
      "Inclusion of waste pickers and sanitation workers – identification, safety, social security linkages and formal roles",
      "Women's empowerment and green livelihoods – SHG enterprises in recycling and upcycling",
      "CSR programme design, implementation and monitoring support",
    ],
    whoFor: "ULBs, CSR foundations, NGOs, development agencies",
    outcomes: "Higher segregation rates, safer and better-paid work, trained teams",
  },
  {
    slug: "research-surveys",
    name: "Research, Surveys & Impact Evaluation",
    pillar: 'B',
    icon: 'ChartNoAxesCombined',
    headline: "Evidence you can act on.",
    intro: "We run rigorous, well-managed field research – from household surveys to stakeholder studies – in India and internationally.",
    // Verbatim "WHAT WE OFFER" bullets from the content document.
    offers: [
      "Quantitative and qualitative surveys, including large-sample studies",
      "Baseline, midline and endline assessments",
      "Third-party monitoring and evaluation",
      "Feasibility studies and policy analysis",
      "Knowledge products – reports, toolkits, case studies and training material",
    ],
    whoFor: "Development partners, research firms, governments, foundations, companies",
    outcomes: "Credible baselines, clear findings, decision support",
  },
  {
    slug: "recycled-products",
    name: "Recycled Products & Circular Infrastructure",
    pillar: 'C',
    icon: 'Armchair',
    headline: "Products made from waste, built to last.",
    intro: "We supply durable products made from recycled materials for public spaces, schools and offices.",
    // Verbatim "WHAT WE OFFER" bullets from the content document.
    offers: [
      "Recycled plastic bins for segregated collection",
      "Recycled plastic school desks and eco-benches",
      "Recycled plastic structural boards for construction, furniture and infrastructure",
      "Sanitation stations and portable toilets made from recycled plastic",
      "Upcycled textile products",
      "Custom procurement for CSR and government programmes",
    ],
    whoFor: "Government offices, schools, CSR programmes, ULBs, corporates",
    outcomes: "Visible circularity, durable assets, landfill diversion",
  },
  {
    slug: "digital-systems",
    name: "Smart Digital & IT Systems",
    pillar: 'C',
    icon: 'LayoutDashboard',
    headline: "Every kilo accounted for, from collection to certificate.",
    intro: "We build digital systems that turn field data into decision-ready insight for waste operations, environmental monitoring and ESG reporting.",
    // Verbatim "WHAT WE OFFER" bullets from the content document.
    offers: [
      "Real-time analytics dashboards – customised performance dashboards",
      "Waste traceability platforms – tracking waste from collection to stock, dispatch and certificate",
      "Mobile apps for collection requests, field surveys and staff",
      "MIS architecture and system integration across departments and sites",
      "GIS mapping of assets, routes and service coverage",
      "Policy-aligned performance monitoring against national and local mandates",
      "Hosting, training and handover with documentation",
    ],
    whoFor: "ULBs, NGOs running waste programmes, recyclers, corporates",
    outcomes: "Transparent data, faster decisions, audit-ready records",
  },
  {
    slug: "infrastructure-turnkey",
    name: "Infrastructure, Turnkey Projects & O&M",
    pillar: 'C',
    icon: 'Factory',
    headline: "We build and run what we plan.",
    intro: "We deliver waste and environmental infrastructure on turnkey, PPP and operation-and-maintenance models.",
    // Verbatim "WHAT WE OFFER" bullets from the content document.
    offers: [
      "MRF, composting, biogas and recycling unit set-up – design, procurement, installation and commissioning",
      "Equipment supply – balers, shredders, compactors, conveyors, bins, monitoring instruments, solar systems",
      "Electric vehicles for waste collection – sourcing and fleet planning",
      "Operation and maintenance (O&M) of facilities",
      "Trained manpower and facility management – sanitation, housekeeping, waste handling",
      "Project management for infrastructure assignments",
    ],
    whoFor: "ULBs, industries, campuses, developers, CSR programmes",
    outcomes: "Working facilities, uptime, single point of accountability",
  },
  {
    slug: "transaction-advisory",
    name: "Transaction Advisory & Capital Project Support",
    pillar: 'C',
    icon: 'IndianRupee',
    headline: "Making environmental projects bankable.",
    intro: "We help clients structure, finance and procure environmental infrastructure.",
    // Verbatim "WHAT WE OFFER" bullets from the content document.
    offers: [
      "Bankable DPRs and financial models",
      "PPP structuring and viability assessments",
      "Funding applications to government schemes, CSR and development finance",
      "Bid process management – RFPs, evaluation and contract support",
      "Lender's and owner's engineer support",
    ],
    whoFor: "ULBs, state agencies, developers, investors, development finance institutions",
    outcomes: "Funded projects, sound contracts, reduced risk",
  },
];

export const getService = (slug) => services.find((s) => s.slug === slug);
export const servicesByPillar = (p) => services.filter((s) => s.pillar === p);

// Home SECTION 5 — the 12 tiles shown on the home page, in document order.
export const glanceSlugs = [
  'integrated-solid-waste-management',
  'bulk-waste-generator-services',
  'legacy-waste-remediation',
  'plastic-recycling-epr',
  'e-waste-battery-recycling',
  'textile-recycling',
  'recycled-products',
  'urban-sanitation',
  'climate-advisory',
  'esg-compliance',
  'digital-systems',
  'infrastructure-turnkey',
];
