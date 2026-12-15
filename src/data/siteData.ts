export interface ServiceInclusion {
  title: string;
  description: string;
}

export interface ServiceProcessStep {
  title: string;
  description: string;
}

export interface ServiceDetailSpec {
  heading: string;
  body: string;
}

export interface FaqItem {
  question: string;
  answer: string;
  defaultOpen?: boolean;
}

export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  sectorGroup: 'Substructure & Foundations' | 'Slabs, Beams & Multi-Storey' | 'Subcontract Labour';
  description: string;
  customerBenefit: string;
  heroHeadline: string;
  heroSummary: string;
  heroImage: string;
  iconPath: string;
  delayClass: string;
  problemHeading: string;
  problemSummary: string;
  problemPoints: string[];
  inclusions: ServiceInclusion[];
  technicalSpecs: ServiceDetailSpec[];
  prepareChecklist: string[];
  deliverables: string[];
  whySuitable: string[];
  processSteps: ServiceProcessStep[];
  pricingFactors: string[];
  faqs: FaqItem[];
  relatedWorkSlugs: string[];
  relatedProblemSlugs: string[];
  relatedCostSlug: string;
}

export type WorkCategory = 'All' | 'Foundations & Beams' | 'Slabs & Multi-Storey';

export interface WorkItem {
  slug: string;
  label: string;
  category: Exclude<WorkCategory, 'All'>;
  location: string;
  summary: string;
  scopeDetails: string;
  requirementSummary: string;
  challenge: string;
  workCompleted: string;
  materialsAndMethods: string;
  finalOutcome: string;
  relatedServiceSlug: string;
  gridClass: string;
  image: string;
  delayClass: string;
}

export interface ProcessStep {
  title: string;
  description: string;
  image: string;
}

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
}

export interface TrackRecordItem {
  metric: string;
  title: string;
  description: string;
  scope: string;
}

export interface WhyChooseItem {
  title: string;
  description: string;
  iconPath: string;
}

export interface CostGuide {
  slug: string;
  serviceSlug: string;
  serviceTitle: string;
  shortLabel: string;
  heroTitle: string;
  directAnswer: string;
  quoteBasisSummary: string;
  includedItems: string[];
  additionalCostTriggers: string[];
  scaleScenarios: { title: string; detail: string }[];
  pricingFactors: string[];
  upgradesOrOptions: string[];
  howToGetAccurateQuote: string;
  faqs: FaqItem[];
}

export interface ProblemGuide {
  slug: string;
  title: string;
  shortLabel: string;
  heroSummary: string;
  symptoms: string[];
  causes: string[];
  whyItMatters: string;
  safeChecks: string[];
  professionalWork: string[];
  howMcaHelps: string;
  relatedServiceSlugs: string[];
  relatedCostSlug: string;
  faqs: FaqItem[];
}

export interface CustomerQuestionItem {
  id: string;
  category: string;
  question: string;
  shortAnswer: string;
  detailedAnswer: string;
  serviceSlug: string;
  serviceTitle: string;
}

export interface AreaRegion {
  name: string;
  slug: string;
  boroughs: string;
  summary: string;
  typicalPackages: string;
  contextDetail: string;
  accessConsiderations: string;
  featuredWorkSlugs: string[];
  areaFaqs: FaqItem[];
}

export interface SectorGroup {
  title: string;
  slug: string;
  description: string;
  targetRoute: string;
}

export const BUSINESS = {
  name: 'MCA Reinforcement Ltd',
  shortName: 'MCA Reinforcement',
  owner: 'Max Cera',
  role: 'Director',
  description:
    'Specialist steel fixing and concrete reinforcement subcontractor led by Director Max Cera with 21+ years construction experience across London and UK developments.',
  primaryColor: '#D1202F',
  secondaryColor: '#8E0F1B',
  darkColor: '#0F0B0B',
  paperColor: '#FAF8F5',
  roseColor: '#E4E0DA',
  email: 'mcamax18@gmail.com',
  emailHref: 'mailto:mcamax18@gmail.com',
  location: 'London, England, United Kingdom',
  coverageLabel: 'London · Greater London · UK',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=London,+United+Kingdom',
  // Unverified / unavailable external details — keep null rather than fabricating
  phone: null as string | null,
  phoneHref: null as string | null,
  secondaryPhone: null as string | null,
  whatsappNumber: null as string | null,
  googleReviewUrl: null as string | null,
  verifiedRating: null as string | null,
  verifiedReviewCount: null as number | null,
  publicAddress: null as string | null,
  companyRegistration: null as string | null,
  openingHours: 'Site-led subcontract scheduling across London & UK programmes',
  emergencyAvailability: null as string | null,
} as const;

export const HERO_STATS: StatItem[] = [
  { value: 21, suffix: '+', label: 'Years in construction' },
  { value: 100, suffix: '%', label: 'Health & safety focus' },
  { value: 3000, suffix: '+', label: 'Industry followers' },
  { value: 500, suffix: '+', label: 'Trade connections' },
];

export const TRUST_STRIP_ITEMS = [
  {
    label: '21+ Years Experience',
    detail: 'Hands-on construction & rebar supervision',
    iconPath: 'M12 8v4l3 3m6-3a9 9 0 1 1-18 0 9 9 0 0 1 18 0z',
  },
  {
    label: 'Director-Led Gangs',
    detail: 'Direct oversight from Max Cera on site',
    iconPath: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2m8-10a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
  },
  {
    label: 'Pour-Ready Discipline',
    detail: 'Cover, laps & bar centres verified clean',
    iconPath: 'M9 12l2 2 4-4m6 2a9 9 0 1 1-18 0 9 9 0 0 1 18 0z',
  },
  {
    label: 'London & UK Coverage',
    detail: 'Mobilising across Greater London frames',
    iconPath: 'M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z',
  },
];

export const ABOUT_CHECKS = [
  '21+ years of hands-on construction & steel fixing experience',
  'Fast, disciplined teams for high-volume slabs, beams and bases',
  'Strict commitment to site health, safety and clean pour-ready handovers',
];

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    title: 'Clear scope from drawings',
    description:
      'We price and plan directly from structural drawings and bar bending schedules so tonnage, fixing sequence and site access are clear before start.',
    iconPath: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6',
  },
  {
    title: '21+ years on UK concrete frames',
    description:
      'Led by Director Max Cera, our gangs know how London main contractors, formwork crews and crane schedules operate under pressure.',
    iconPath: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zM9 12l2 2 4-4',
  },
  {
    title: 'Tidy, safety-first work zones',
    description:
      'Bar caps, clean walkways, disciplined rebar storage and full PPE compliance are treated as daily essentials rather than afterthoughts.',
    iconPath: 'M3 7h18M3 12h18M3 17h18M7 3v18M12 3v18M17 3v18',
  },
  {
    title: 'Ready for concrete pour sign-off',
    description:
      'Bottom and top mats, chairs, spacers, shear links and starter bars are tied tight and checked before your inspection and concrete wagon arrive.',
    iconPath: 'M5 13l4 4L19 7',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    slug: 'slab-reinforcement',
    title: 'Slab Reinforcement',
    shortTitle: 'Slab Reinforcement',
    category: 'Slabs & Decks',
    sectorGroup: 'Slabs, Beams & Multi-Storey',
    description:
      'High-speed, accurate slab mesh and loose-bar fixing engineered to keep concrete pour dates on schedule.',
    customerBenefit: 'Pour-ready bottom and top mats aligned to protect concrete bookings.',
    heroHeadline: 'Slab Reinforcement Across London — Fixed Cleanly For On-Time Pours.',
    heroSummary:
      'From ground-bearing slabs to suspended multi-storey concrete decks across London, MCA Reinforcement Ltd fixes bottom and top mats, punching shear reinforcement and edge details accurately.',
    heroImage: 'work-1.jpg',
    iconPath: 'M3 7h18M3 12h18M3 17h18M7 3v18M12 3v18M17 3v18',
    delayClass: 'delay-[0ms]',
    problemHeading: 'Tight pour windows leave no margin for slow or inaccurate slab fixing.',
    problemSummary:
      'When formwork is struck and concrete pumps are booked, delayed steel fixing stalls the entire site programme. Incorrect cover, missing chairs or rushed edge U-bars also risk failed pre-pour inspections.',
    problemPoints: [
      'Tight single-day or multi-zone slab pour deadlines',
      'Congested column heads requiring accurate punching-shear links',
      'Coordinating top and bottom reinforcement around cast-in MEP penetrations',
      'Maintaining exact cover across large suspended decking spans',
    ],
    inclusions: [
      {
        title: 'Mesh & Loose-Bar Fixing',
        description: 'A-mesh, B-mesh and full loose-bar bottom and top reinforcement mats tied to drawing.',
      },
      {
        title: 'Chairs, Spacers & Support',
        description: 'Properly spaced steel chairs and concrete spacers so top mats stay true under foot traffic.',
      },
      {
        title: 'Shear Studs & Edge Details',
        description: 'Column punching-shear rails, U-bars, trimmer bars around slab openings and construction joints.',
      },
      {
        title: 'Pre-Pour Verification',
        description: 'Final bar centre, lap length and cover check ready for engineer and clerk-of-works sign-off.',
      },
    ],
    technicalSpecs: [
      {
        heading: 'Reinforcement Options & Deck Systems',
        body: 'We fix traditional loose-bar slabs, structural fabric mesh (A393, B-series and custom mesh), one-way and two-way spanning flat slabs, and edge-trimmed decking for post-tensioned slabs.',
      },
      {
        heading: 'Bar Spacing, Laps & Concrete Cover Control',
        body: 'Every bottom mat rests on specified concrete spacer blocks matched to exposure class. Top mats are supported on continuous high chairs or zig-zag spacers so design effective depth stays intact during concreting.',
      },
      {
        heading: 'Openings, Services & Punching Shear',
        body: 'Trimmer bars around risers, soil pipes and electrical penetrations are installed cleanly alongside punching-shear rails and links around column drops.',
      },
      {
        heading: 'Deck Safety & Housekeeping',
        body: 'Exposed vertical starter bars are capped, tie-wire offcuts are cleared from formwork prior to blow-out, and access routes remain uncluttered for following trades.',
      },
    ],
    prepareChecklist: [
      'Latest Issued-for-Construction (IFC) slab general arrangement and reinforcement drawings',
      'Full Bar Bending Schedules (BBS) with confirmed rebar delivery phasing',
      'Clean, level decking inspected by the formwork contractor with edge protection in place',
      'Confirmed tower crane hook allocation or telehandler deck loading access',
    ],
    deliverables: [
      'Rigidly tied bottom and top reinforcement mats at specified bar centres',
      'Verified soffit and top cover using proprietary spacers and heavy-duty chairs',
      'Completed edge U-bars, construction-joint stop ends and column punching-shear links',
      'Clean, tie-wire-free shutter ready for pre-pour engineer walk-through',
    ],
    whySuitable: [
      'High-output steel fixing gangs sized to match your decking programme',
      'Experience across both residential and commercial London concrete frames',
      'Direct coordination with formwork carpenters and concrete gangs',
    ],
    processSteps: [
      {
        title: 'Review Slab Drawings & BBS',
        description: 'We assess slab thickness, bar diameters, opening details and crane hook time.',
      },
      {
        title: 'Mobilise Gang To Deck',
        description: 'Fixers land on clean shuttering with chairs, tie wire and rebar staged safely.',
      },
      {
        title: 'Tie Bottom, Top & Punching Steel',
        description: 'Bottom mat, chairs, top mat and shear reinforcement fixed in sequence.',
      },
      {
        title: 'Inspection & Pour Handover',
        description: 'Walk-through verification of cover, laps and cleanliness ahead of concrete.',
      },
    ],
    pricingFactors: [
      'Total steel tonnage and bar diameter mix (mesh vs loose-bar intensity)',
      'Number of slab zones, penetrations and punching-shear concentrations',
      'Tower crane hook availability and deck loading access in London',
      'Target turnaround window between decking sign-off and concrete pour',
    ],
    faqs: [
      {
        question: 'Can your gangs complete fast-turnaround slab pours?',
        answer:
          'Yes. Subject to drawing complexity and site readiness, our crews regularly deliver tight single-day and phased slab packages to keep concrete bookings on date.',
      },
      {
        question: 'Do you fix both loose-bar and prefabricated mesh slabs?',
        answer:
          'Yes. We handle traditional loose-bar reinforcement, fabric mesh sheets and hybrid post-tensioned/traditional edge details.',
      },
      {
        question: 'Who clears the deck before concrete inspection?',
        answer:
          'Our fixers keep offcuts and wire clear during fixing so the shutter is tidy ahead of formwork blow-out and engineer inspection.',
      },
    ],
    relatedWorkSlugs: ['slab-reinforcement', 'core-deck-pour-prep'],
    relatedProblemSlugs: ['pour-date-delays', 'reinforcement-cover-and-sign-off'],
    relatedCostSlug: 'slab-reinforcement',
  },
  {
    slug: 'ground-beams-core-decks',
    title: 'Ground Beams & Core Decks',
    shortTitle: 'Ground Beams & Cores',
    category: 'Substructure',
    sectorGroup: 'Substructure & Foundations',
    description:
      'Precision-tied ground beam cages set cleanly for core decks, backfill and structural concrete pours.',
    customerBenefit: 'Square, rigid beam cages aligned with pile starters for smooth groundworks.',
    heroHeadline: 'Ground Beams & Core Decks Across London — Clean Substructure Steel.',
    heroSummary:
      'Accurate ground beam cages, pile cap connections and core decks installed across London sites so substructure programmes stay dry, safe and ready to pour.',
    heroImage: 'work-2.jpg',
    iconPath: 'M3 16h18M5 12h14v4H5zM7 8h10v4H7z',
    delayClass: 'delay-[60ms]',
    problemHeading: 'Substructure steel has to navigate pile heads, shutters and ground conditions.',
    problemSummary:
      'Ground beams and core decks sit at the critical start of the build. Clashes with pile starter bars, congested junctions or slow cage assembly delay backfill and ground-floor slab progress.',
    problemPoints: [
      'Tying heavy main bars and links around cropped pile heads and starters',
      'Assembling continuous beam junctions in tight London excavation trenches',
      'Maintaining side and soffit concrete cover inside trench formwork',
      'Meeting strict engineer sign-off before concrete and backfill operations',
    ],
    inclusions: [
      {
        title: 'In-Situ & Banked Beam Cages',
        description: 'Pre-assembled or trench-built cages with accurate link spacing and starter continuity.',
      },
      {
        title: 'Pile Cap Integration',
        description: 'Tie-in of pile starter bars, L-bars and U-bars across intersecting ground beams.',
      },
      {
        title: 'Core Base & Lift Pit Steel',
        description: 'Heavy bottom mats, sump pits and wall starter dowels for central cores.',
      },
      {
        title: 'Spacer & Cover Control',
        description: 'Robust concrete spacer blocks fitted on soffits and sides prior to shutter closure.',
      },
    ],
    technicalSpecs: [
      {
        heading: 'Pre-Tied On Trestles vs In-Situ Trench Fixing',
        body: 'Depending on crane/excavator capacity and site laydown space, we either pre-tie complete beam sections on trestles for fast lifting or assemble cages directly inside blinded trench formwork.',
      },
      {
        heading: 'Junction Continuity & Pile Head Tie-In',
        body: 'Careful threading of T-junction L-bars, corner U-bars and cropped pile starter dowels guarantees structural continuity without trapping later longitudinal bars.',
      },
      {
        heading: 'Core Bases & Lift Pit Stepped Details',
        body: 'Lift shaft pits, shear wall kickers and basement sump depressions are reinforced cleanly with accurate bar lap lengths and waterbar clearances.',
      },
      {
        heading: 'Substructure Safety Practice',
        body: 'Trench access ladders, edge awareness and immediate protective bar capping keep excavation zones compliant with site RAMS.',
      },
    ],
    prepareChecklist: [
      'Cropped pile heads set to level with pile starter drawings confirmed',
      'Dry blinding layer and clean trench shuttering / cordex heave protection',
      'Laydown area close to trenches for beam assembly and steel sorting',
      'Ground beam, pile cap and core pit reinforcement drawings with BBS',
    ],
    deliverables: [
      'Square ground beam cages braced tightly so sides do not foul shuttering',
      'Full splice laps and U-bar/L-bar corner continuity across intersecting beams',
      'Aligned vertical core wall and column starter bars protruding to drawing',
      'Verified ground cover spacers across blinding soffit and side shutters',
    ],
    whySuitable: [
      '21+ years working alongside groundworks and formwork contractors in London',
      'Safe trench working practices and disciplined rebar staging',
      'Clean, rigid cages that stay square during crane lifting and pouring',
    ],
    processSteps: [
      {
        title: 'Inspect Drawings & Pile Schedules',
        description: 'Cross-check beam sizes, cranked bars and starter bar positions.',
      },
      {
        title: 'Fabricate & Stage Cages',
        description: 'Tie beam cages cleanly at ground level or directly in prepared trenches.',
      },
      {
        title: 'Drop, Splice & Set Cover',
        description: 'Lower cages into position, complete lap splices and fit side/soffit spacers.',
      },
      {
        title: 'Sign-Off For Concrete',
        description: 'Final inspection of junctions and starter alignment ready for pour.',
      },
    ],
    pricingFactors: [
      'Linear metres and cross-section complexity of ground beams',
      'Bar sizes, link density and pile-head intersection count',
      'Whether cages can be pre-tied on banks and craned vs built in trench',
      'Site logistics, trench shoring and delivery phasing',
    ],
    faqs: [
      {
        question: 'Can you tie ground beam cages off-line for crane lifting?',
        answer:
          'Yes. Where craneage and laydown space allow, we pre-assemble beam cages on trestles for fast, safe lowering into formwork.',
      },
      {
        question: 'Do you also fix lift pit bases and core starter bars?',
        answer:
          'Yes. Core decks, lift shaft bases and wall starter dowels are a core part of our substructure scope.',
      },
    ],
    relatedWorkSlugs: ['ground-beams', 'core-deck-pour-prep'],
    relatedProblemSlugs: ['pour-date-delays', 'reinforcement-cover-and-sign-off'],
    relatedCostSlug: 'ground-beams-core-decks',
  },
  {
    slug: 'transfer-beams',
    title: 'Transfer Beams',
    shortTitle: 'Transfer Beams',
    category: 'Heavy Structural',
    sectorGroup: 'Slabs, Beams & Multi-Storey',
    description:
      'Heavy-gauge Level 1 and podium transfer beam reinforcement built strong, exact and to structural spec.',
    customerBenefit: 'Conflict-free heavy bar layering preserving vibration pockets and cover.',
    heroHeadline: 'Level 1 & Podium Transfer Beams — Heavy Steel Fixed To Spec.',
    heroSummary:
      'Level 1 and podium transfer beams carry immense upper-frame loads. MCA Reinforcement Ltd brings experienced steel fixers who handle dense multi-layer heavy bar configurations cleanly.',
    heroImage: 'work-4.jpg',
    iconPath: 'M3 8h18M3 16h18M7 8v8M12 8v8M17 8v8',
    delayClass: 'delay-[120ms]',
    problemHeading: 'Dense multi-layer bars and coupler joints demand precision sequencing.',
    problemSummary:
      'Transfer beams are among the most heavily reinforced elements on any multi-storey frame. Poor sequencing leads to trapped link sets, misaligned couplers or concrete vibration blockages.',
    problemPoints: [
      'Multiple layers of H32–H40 longitudinal bars and heavy shear links',
      'Tight spacing rules requiring clear poker-vibrator access lanes',
      'Mechanical couplers, anchor heads and column starter congestion',
      'Complex Level 1 podium geometry supporting upper residential or commercial grids',
    ],
    inclusions: [
      {
        title: 'Multi-Layer Heavy Bar Fixing',
        description: 'Accurate layering with spacer bars ensuring designed concrete flow and compaction.',
      },
      {
        title: 'Closed & Multi-Leg Shear Links',
        description: 'Exact link pitch and end-anchorage detailing around column nodes.',
      },
      {
        title: 'Coupler & Continuity Detailing',
        description: 'Clean alignment of threaded couplers and upper column starter projections.',
      },
      {
        title: 'Pre-Inspection Rigidity',
        description: 'Double-tied critical intersections so heavy cages hold tolerance under pour pressure.',
      },
    ],
    technicalSpecs: [
      {
        heading: 'Sequencing Multi-Layer Longitudinal Bars',
        body: 'Transfer cages with 3 to 6 layers of H32–H40 bars cannot simply be assembled out of sequence. We thread outer links, inner legs, U-links and longitudinal layers in deliberate order.',
      },
      {
        heading: 'Poker Vibrator Gaps & Concrete Flow',
        body: 'Spacer bars between longitudinal layers are aligned vertically to preserve clean poker pockets so heavy structural concrete compacts without honeycombing.',
      },
      {
        heading: 'Column Node & Upper Starter Integration',
        body: 'Incoming lower columns and outgoing offset upper column starters are set using surveyor gridlines before shutters close.',
      },
      {
        heading: 'Heavy Lifting & Cage Support',
        body: 'Deep beam cages are supported securely with braced falsework clearances and double-tied intersections.',
      },
    ],
    prepareChecklist: [
      'Approved transfer beam elevations, sections and node junction details',
      'Structural gridlines marked clearly on soffit decking for upper starter alignment',
      'Tower crane hook priority for heavy H32–H40 bundles',
      'Confirmed sequence with formwork carpenters regarding single-side shutter closure',
    ],
    deliverables: [
      'Multi-layer longitudinal main steel accurate to layer count and bar diameter',
      'Closed perimeter and inner multi-leg shear links at tight node centres',
      'Aligned couplers and offset upper-storey column/wall starter dowels',
      'Full inspection readiness for structural engineer sign-off before side closing',
    ],
    whySuitable: [
      'Proven experience delivering Level 1 transfer beams across London schemes',
      'Careful sequence planning so bars lock together without clashes',
      'Strict attention to cover, bar spacing and column node accuracy',
    ],
    processSteps: [
      {
        title: 'Sequence Heavy Bar Layers',
        description: 'Plan link threading, bottom layers and column starter intersections before lifting.',
      },
      {
        title: 'Assemble Bottom & Web Steel',
        description: 'Set soffit cover, bottom longitudinal layers and multi-leg shear links.',
      },
      {
        title: 'Lock Top Bars & Node Starters',
        description: 'Thread upper layers, spacer bars and upper-level column/wall starters.',
      },
      {
        title: 'Engineer Inspection Sign-Off',
        description: 'Verify bar counts, diameters, laps and vibrator access ahead of pour.',
      },
    ],
    pricingFactors: [
      'Bar diameters (H25–H40), layer count and link density per beam',
      'Presence of mechanical couplers, headed bars or cranked laps',
      'Elevation height (podium / Level 1) and tower crane hook allocation',
    ],
    faqs: [
      {
        question: 'Have you delivered Level 1 transfer beams in London?',
        answer:
          'Yes. Level 1 transfer beams are one of our core specialisms, including dense multi-layer cages with upper frame starters.',
      },
      {
        question: 'Can you work alongside single-side shuttering sequences?',
        answer:
          'Yes. Where deep transfer beams are shut on one face first to allow link threading, we coordinate hand-in-hand with your formwork team.',
      },
    ],
    relatedWorkSlugs: ['level-1-transfer-beam', 'ground-beams'],
    relatedProblemSlugs: ['congested-transfer-beam-steel', 'reinforcement-cover-and-sign-off'],
    relatedCostSlug: 'transfer-beams',
  },
  {
    slug: 'crane-bases-foundations',
    title: 'Crane Bases & Foundations',
    shortTitle: 'Crane Bases',
    category: 'Foundations',
    sectorGroup: 'Substructure & Foundations',
    description:
      'Heavy-duty tower crane base cages, pile caps and foundation mats fixed safely for demanding loads.',
    customerBenefit: 'Accurate anchor-stool clearances protecting tower crane erection dates.',
    heroHeadline: 'Tower Crane Bases & Foundation Mats Across London — Exact & Safely Fixed.',
    heroSummary:
      'Tower crane bases cannot slip on schedule or structural accuracy. Our gangs tie heavy bottom and top mats, vertical lacer bars and anchor-stool surround steel cleanly across London.',
    heroImage: 'work-3.jpg',
    iconPath: 'M6 21V5l12-2v4M6 10h10M15 7v7m-3 7h9',
    delayClass: 'delay-[180ms]',
    problemHeading: 'Crane erection dates depend on zero-fault base reinforcement.',
    problemSummary:
      'Any clash with cast-in crane anchor bolts or grillages delays tower crane erection and holds up the entire site programme. Heavy mat steel also demands safe lifting and lacing.',
    problemPoints: [
      'Coordinating reinforcement grids around cast-in crane mast anchors or grillages',
      'Supporting deep top mats safely on heavy U-stands and lacer bars',
      'High bar tonnage concentrated inside compact deep foundation pits',
      'Zero tolerance on erection-programme handovers',
    ],
    inclusions: [
      {
        title: 'Heavy Bottom & Top Foundation Mats',
        description: 'Large-diameter bars fixed cleanly at exact spacing across deep base pits.',
      },
      {
        title: 'Anchor Bolt & Grillage Surround Steel',
        description: 'Accurate trimming and bursting links positioned cleanly around crane anchor frames.',
      },
      {
        title: 'Perimeter U-Bars & Shear Links',
        description: 'Full edge confinement and diagonal trimming reinforcement per structural spec.',
      },
      {
        title: 'Load-Bearing Chair & Support Frames',
        description: 'Heavy-duty support stools engineered to hold upper mats rigidly.',
      },
    ],
    technicalSpecs: [
      {
        heading: 'Crane Supplier Template & Bolt Coordination',
        body: 'We cross-reference temporary works crane-base drawings against mast anchor leg templates so surrounding heavy bars clear holding-down pockets cleanly.',
      },
      {
        heading: 'Deep Pit Lacer Steel & Top Mat Support',
        body: 'Deep crane pads require substantial support stools, diagonal lacer bars and side-face U-bars to hold top mats level safely under gang weight.',
      },
      {
        heading: 'Pile Cap & Raft Continuity',
        body: 'Where crane pads sit atop structural pile groups, pile starters and punching-shear cages are integrated tightly before top steel is locked in.',
      },
      {
        heading: 'Safe Pit Access & Heavy Handling',
        body: 'Safe slinging points, protected vertical bars and clear pit ladders ensure high tonnage moves cleanly without manual strain.',
      },
    ],
    prepareChecklist: [
      'Temporary works crane-base drawings plus manufacturer anchor-leg template details',
      'Blinding completed cleanly with shored excavation pit access ladder installed',
      'Heavy-duty concrete cover blocks and mobile crane / Hiab availability for bar bundles',
      'Holding-down anchor frame delivered to site ready for two-stage coordination',
    ],
    deliverables: [
      'Bottom and top heavy mats tied rigidly on purpose-made heavy steel chairs',
      'Unobstructed positioning around cast-in crane anchors or grillage legs',
      'Full perimeter edge U-bars and bursting links inspected cleanly',
      'Pour-ready pit ready for engineer check ahead of concrete delivery',
    ],
    whySuitable: [
      'Dedicated experience fixing tower crane bases and deep pile caps in London',
      'Disciplined safety approach for deep excavation working',
      'Consistent programme reliability ahead of crane erection bookings',
    ],
    processSteps: [
      {
        title: 'Check Anchor Template & BBS',
        description: 'Verify mast anchor clearances against main bar centres before starting.',
      },
      {
        title: 'Fix Bottom Mat & Perimeter Steel',
        description: 'Lay blinding spacers, bottom layers and outer U-bar confinement.',
      },
      {
        title: 'Set Mast Anchors & Top Mat',
        description: 'Coordinate around crane engineer anchor frame installation and tie top layers.',
      },
      {
        title: 'Pour-Ready Clearance',
        description: 'Confirm full cover, bolt clearance and structural sign-off.',
      },
    ],
    pricingFactors: [
      'Base footprint, depth and total reinforcement tonnage',
      'Cast-in anchor bolt or grillage coordination requirements',
      'Excavation access and crane/telehandler loading conditions',
    ],
    faqs: [
      {
        question: 'Do you coordinate around cast-in tower crane anchor frames?',
        answer:
          'Yes. We work cleanly around crane base templates, anchor stools and mast frames so bars achieve full cover without obstructing bolts.',
      },
      {
        question: 'Can you also fix surrounding pile caps at the same time?',
        answer:
          'Yes. Our gangs routinely deliver both the crane base and adjacent pile cap or raft packages in a single coordinated mobilisation.',
      },
    ],
    relatedWorkSlugs: ['crane-base-fixing', 'ground-beams'],
    relatedProblemSlugs: ['crane-base-anchor-clashes', 'reinforcement-cover-and-sign-off'],
    relatedCostSlug: 'crane-bases-foundations',
  },
  {
    slug: 'multi-storey-roofs-frames',
    title: 'Multi-Storey Roofs & Frames',
    shortTitle: 'Multi-Storey & Roofs',
    category: 'Superstructure',
    sectorGroup: 'Slabs, Beams & Multi-Storey',
    description:
      'Columns, shear walls, lift cores and upper-level roof slabs up to Level 6 and beyond across London.',
    customerBenefit: 'Consistent repeat floor-cycle output up to Level 6+ roof decks.',
    heroHeadline: 'Multi-Storey Frames & Level 6 Roofs — Reliable Upper-Deck Output.',
    heroSummary:
      'Keep upper-floor cycles moving smoothly. MCA Reinforcement Ltd fixes columns, jump-form/traditional cores, perimeter edge beams and Level 6+ roof slabs safely at height.',
    heroImage: 'work-5.jpg',
    iconPath: 'M4 21h16M6 21V7l6-4 6 4v14M10 11h4M10 15h4',
    delayClass: 'delay-[240ms]',
    problemHeading: 'Upper-level floor cycles stall when columns, walls and roof steel fall behind.',
    problemSummary:
      'At height, wind exposure, edge protection, crane hook time and repeating floor cycles test every trade. Consistent gang output keeps weekly deck pours predictable.',
    problemPoints: [
      'Maintaining fast weekly or bi-weekly floor-to-floor cycle times',
      'Coordinating vertical wall and column cages ahead of shutter closing',
      'Safety and wind-aware material handling at Level 6 and roof levels',
      'Clean roof parapet, upstand and plant-deck reinforcement detailing',
    ],
    inclusions: [
      {
        title: 'Columns & Shear Walls',
        description: 'Pre-tied or in-situ vertical cages with accurate kicker alignment and spacer wheels.',
      },
      {
        title: 'Lift Shaft & Stair Cores',
        description: 'Double-layer core wall mats, lintel beams and door opening trimmers.',
      },
      {
        title: 'Upper Slabs & Level 6 Roofs',
        description: 'Complete upper deck steel, parapet upstands and roof slab reinforcement.',
      },
      {
        title: 'Safe At-Height Staging',
        description: 'Tidy deck bundles, edge-protection awareness and full rebar cap discipline.',
      },
    ],
    technicalSpecs: [
      {
        heading: 'Synchronised Floor-Cycle Cadence',
        body: 'We size steel fixing squads around your formwork table or traditional falsework cycle so vertical columns, cores and horizontal decks close in predictable weekly turns.',
      },
      {
        heading: 'Core Walls, Lintels & Stair Landings',
        body: 'Double-layer wall meshes, coupling beams over lift openings and stair half-landing coupler pockets are fixed cleanly to avoid stripping clashes.',
      },
      {
        heading: 'Level 6+ Roof Decks & Parapet Upstands',
        body: 'Top-storey roof slabs often carry thickened plant pads, fallscreeds, lift overrun roofs and continuous perimeter parapet upstands.',
      },
      {
        heading: 'Working At Height Discipline',
        body: 'Materials are landed strictly inside loading zones clear of safety screens, with continuous bar capping across exposed wall and column starters.',
      },
    ],
    prepareChecklist: [
      'Repeatable floor-by-floor drawing set and BBS sorted by level and zone',
      'Column/wall kickers cast cleanly and checked to gridlines',
      'Perimeter edge protection, loading bays and tower crane schedule agreed',
      'Agreed coordination windows between formwork closing and concrete pumping',
    ],
    deliverables: [
      'Vertical column and shear wall cages fitted with circular plastic spacer wheels',
      'Aligned door/window trimmers and stair coupler rebates across lift cores',
      'Complete intermediate and Level 6+ roof slabs with parapet upstand starters',
      'Consistent handover rhythm matching your concrete frame programme',
    ],
    whySuitable: [
      'Track record delivering upper levels up to Level 6 roofs across London',
      'Reliable repeat-cycle gangs accustomed to multi-storey concrete frames',
      'Zero compromise on working-at-height and housekeeping standards',
    ],
    processSteps: [
      {
        title: 'Align With Floor Cycle',
        description: 'Synchronise gang size with formwork strike and crane hook schedule.',
      },
      {
        title: 'Fix Verticals Ahead Of Shutters',
        description: 'Prepare column and shear-wall cages so carpenters close shutters without waiting.',
      },
      {
        title: 'Complete Deck & Roof Steel',
        description: 'Tie floor slabs, edge beams, parapets and roof details cleanly.',
      },
      {
        title: 'Handover Next Floor Cycle',
        description: 'Leave starter bars true and clean for the next storey.',
      },
    ],
    pricingFactors: [
      'Number of storeys, floor plate area and typical floor cycle duration',
      'Ratio of pre-tied vertical cages vs in-situ wall fixing',
      'Tower crane hook availability and upper-level edge logistics',
    ],
    faqs: [
      {
        question: 'Can you take on both vertical frames and upper roof slabs?',
        answer:
          'Yes. We deliver complete superstructure packages covering columns, cores, shear walls, intermediate slabs and Level 6+ roof slabs.',
      },
      {
        question: 'Do you handle stair core wall trimmers and coupler strips?',
        answer:
          'Yes. Lift doors, stair flights, coupler rebate boxes and coupling beams are standard daily scope on our frame packages.',
      },
    ],
    relatedWorkSlugs: ['level-6-roof-steel', 'slab-reinforcement'],
    relatedProblemSlugs: ['pour-date-delays', 'reinforcement-cover-and-sign-off'],
    relatedCostSlug: 'multi-storey-roofs-frames',
  },
  {
    slug: 'subcontract-labour-packages',
    title: 'Subcontract Labour Packages',
    shortTitle: 'Labour Packages',
    category: 'Subcontracting',
    sectorGroup: 'Subcontract Labour',
    description:
      'Experienced gangs ready to mobilise on site in London for main contractors and formwork specialists.',
    customerBenefit: 'Director-led steel fixing squads ready to protect critical programmes.',
    heroHeadline: 'Steel Fixing Subcontract Gangs For London Contractors.',
    heroSummary:
      'Whether you need a complete measured steel fixing package or experienced extra gangs to protect a critical concrete pour, Max Cera mobilises disciplined fixers who integrate straight onto site.',
    heroImage: 'work-6.jpg',
    iconPath: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zM9 12l2 2 4-4',
    delayClass: 'delay-[300ms]',
    problemHeading: 'Unreliable labour puts concrete bookings, cranes and site safety at risk.',
    problemSummary:
      'Main contractors and RC frame specialists need gangs who read structural drawings independently, follow site RAMS and turn up ready to produce clean work.',
    problemPoints: [
      'Shortage of experienced fixers who can read complex BBS and RC details cleanly',
      'Programme slippage from inconsistent daily squad attendance',
      'Housekeeping or PPE non-compliance creating site safety friction',
      'Need for responsive Director-level communication when drawings change',
    ],
    inclusions: [
      {
        title: 'Measured Package Subcontracting',
        description: 'Fixed-scope or schedule-of-rates subcontracting aligned to project drawings.',
      },
      {
        title: 'Scalable Experienced Gangs',
        description: 'Right-sized steel fixing squads scaled up or down across build phases.',
      },
      {
        title: 'Direct Supervision By Max Cera',
        description: '21+ years of construction leadership ensuring quality and site coordination.',
      },
      {
        title: 'Full Site Safety Compliance',
        description: 'Strict PPE, tidy rebar staging and bar-cap standards on every shift.',
      },
    ],
    technicalSpecs: [
      {
        heading: 'Direct Drawing & BBS Autonomy',
        body: 'Our leading hands read structural drawings and bending schedules without holding up your site engineer for routine queries, escalating genuine RFIs promptly.',
      },
      {
        heading: 'Flexible Engagement Models',
        body: 'Available for full measured-tonnage packages, zone-by-zone subcontract orders or programme recovery gangs supporting existing RC frame operations.',
      },
      {
        heading: 'Daily Integration With Site Teams',
        body: 'Smooth coordination with crane supervisors, formwork foremen and concrete finishing crews so adjacent trades never wait on unready cages.',
      },
      {
        heading: 'Accountable Site Leadership',
        body: 'Direct communication with Director Max Cera from tender review through live variations and weekly progress handovers.',
      },
    ],
    prepareChecklist: [
      'Contract drawings, bar schedules and anticipated programme milestones',
      'Site induction times, PPE rules and welfare/access arrangements',
      'Confirmed division of supply (rebar, chairs, spacers and craneage)',
      'Commercial structure preference (measured tonnage or daywork programme support)',
    ],
    deliverables: [
      'Inducted, experienced steel fixers arriving on programme across London zones',
      'Consistent daily tonnage output with clean, compliant rebar tying',
      'Daily attention to site housekeeping, bar caps and crane safety',
      'Clear communication with site managers and quantity surveyors',
    ],
    whySuitable: [
      'Over 21 years in the UK construction industry',
      'Trusted by 500+ trade connections and 3,000+ industry followers',
      'Clear, direct communication from tender stage through final handover',
    ],
    processSteps: [
      {
        title: 'Share Package Scope & Dates',
        description: 'Email drawings, bar schedules or labour requirements to mcamax18@gmail.com.',
      },
      {
        title: 'Agree Commercial & Site Plan',
        description: 'Confirm rates, gang size, induction requirements and start date.',
      },
      {
        title: 'Mobilise On Site',
        description: 'Gangs arrive inducted, equipped and ready to fix to programme.',
      },
      {
        title: 'Ongoing Progress Handovers',
        description: 'Clean weekly pours and transparent sign-offs through completion.',
      },
    ],
    pricingFactors: [
      'Measured tonnage package vs daywork/programme support requirement',
      'Project duration, shift patterns and London site location',
      'Complexity of structural elements and crane availability',
    ],
    faqs: [
      {
        question: 'Do you work directly for RC frame and formwork subcontractors?',
        answer:
          'Yes. We regularly partner with main contractors, groundwork specialists and concrete frame/formwork contractors across London.',
      },
      {
        question: 'Can gang sizes scale up for peak slab and transfer beam phases?',
        answer:
          'Yes. Where advance notice is provided against the frame schedule, gang numbers can scale to match peak programme peaks.',
      },
    ],
    relatedWorkSlugs: ['slab-reinforcement', 'level-1-transfer-beam'],
    relatedProblemSlugs: ['pour-date-delays', 'congested-transfer-beam-steel'],
    relatedCostSlug: 'subcontract-labour-packages',
  },
];

export const SERVICE_OPTIONS = SERVICES.map((s) => s.title);

export const TICKER_ITEMS = [
  ...SERVICES.map((s) => ({ label: s.title, iconPath: s.iconPath })),
  {
    label: 'London Steel Fixing Subcontractor',
    iconPath: 'M12 2 3 7v10l9 5 9-5V7l-9-5z',
  },
];

export const WORKS: WorkItem[] = [
  {
    slug: 'slab-reinforcement',
    label: 'Slab Reinforcement',
    category: 'Slabs & Multi-Storey',
    location: 'London, UK',
    summary: 'High-volume slab mesh and loose-bar reinforcement prepared cleanly on programme.',
    scopeDetails:
      'Bottom and top slab reinforcement mats, spacer chairs and perimeter U-bar detailing fixed tight ahead of concrete pour inspection.',
    requirementSummary:
      'Deliver a clean, pour-ready structural slab package with accurate punching shear and edge details within a tight programme window.',
    challenge:
      'Maintaining exact bar centres, punching-shear clearances around columns, and rigid top-mat height across suspended formwork.',
    workCompleted:
      'Fixed full bottom reinforcement layers, spaced support chairs, top loose-bar and mesh mats, plus column punching shear links and edge U-bars.',
    materialsAndMethods:
      'Cut-and-bent carbon steel rebar, concrete cover spacer blocks, continuous high-chair supports and double-tied critical perimeter bars.',
    finalOutcome:
      'Deck signed off cleanly ahead of scheduled concrete delivery with unobstructed walkways and compliant cover.',
    relatedServiceSlug: 'slab-reinforcement',
    gridClass: 'w1',
    image: 'work-1.jpg',
    delayClass: 'delay-[0ms]',
  },
  {
    slug: 'ground-beams',
    label: 'Ground Beams',
    category: 'Foundations & Beams',
    location: 'London, UK',
    summary: 'Precision-tied ground beam cages set cleanly inside prepared substructure formwork.',
    scopeDetails:
      'Continuous longitudinal bars, multi-leg links and pile-cap tie-in reinforcement assembled with verified soffit and side concrete cover.',
    requirementSummary:
      'Assemble continuous substructure ground beam reinforcement connecting cropped pile heads and core bases.',
    challenge:
      'Navigating tight excavation trench tolerances while ensuring starter bars and beam junctions stayed square with full side cover.',
    workCompleted:
      'Tied longitudinal beam steel, closed shear links, corner L-bars and intersecting pile cap splices across the substructure footprint.',
    materialsAndMethods:
      'Banked pre-assembly and in-trench splice tying using concrete soffit spacers and side wheel spacers.',
    finalOutcome:
      'Clean substructure sign-off allowing prompt concrete pours and backfill progression.',
    relatedServiceSlug: 'ground-beams-core-decks',
    gridClass: 'w2',
    image: 'work-2.jpg',
    delayClass: 'delay-[60ms]',
  },
  {
    slug: 'crane-base-fixing',
    label: 'Crane Base Fixing',
    category: 'Foundations & Beams',
    location: 'London, UK',
    summary: 'Heavy-duty tower crane base cage built safely to carry demanding structural loads.',
    scopeDetails:
      'Multi-layer large-diameter bottom and top mats, lacer bars, heavy U-stands and accurate mast anchor clearances.',
    requirementSummary:
      'Fix high-tonnage crane base reinforcement aligned cleanly around cast-in tower crane anchor frames ahead of crane erection.',
    challenge:
      'Coordinating dense large-diameter bar mats inside a deep excavation pit while preserving exact holding-down bolt clearances.',
    workCompleted:
      'Laid bottom heavy mats, perimeter U-bars, load-bearing support chairs, mast surround trimmers and full top reinforcement mat.',
    materialsAndMethods:
      'Large-diameter loose bars, heavy-duty support stools, perimeter lacer steel and crane template clearance checks.',
    finalOutcome:
      'Structural inspection cleared cleanly so concrete pouring and tower crane erection proceeded on schedule.',
    relatedServiceSlug: 'crane-bases-foundations',
    gridClass: 'w3',
    image: 'work-3.jpg',
    delayClass: 'delay-[120ms]',
  },
  {
    slug: 'level-1-transfer-beam',
    label: 'Level 1 Transfer Beam',
    category: 'Foundations & Beams',
    location: 'London, UK',
    summary: 'Heavy-gauge Level 1 podium transfer beam reinforcement built to exact structural spec.',
    scopeDetails:
      'Dense multi-layer longitudinal bars, shear link sets and column continuity starters fixed cleanly for concrete compaction.',
    requirementSummary:
      'Construct heavily reinforced Level 1 transfer beam cages capable of carrying upper multi-storey column grids.',
    challenge:
      'Threading multiple layers of heavy longitudinal bars and dense multi-leg links while preserving clear poker-vibrator channels.',
    workCompleted:
      'Sequenced multi-layer bottom, web and top steel with closed shear links, spacer bars and upper-frame column starters.',
    materialsAndMethods:
      'Staged heavy-bar threading, layer spacer bars, calibrated torque coupler checks and rigid double-tying.',
    finalOutcome:
      'Transfer beam approved cleanly by project structural engineers prior to formwork closure and concrete placement.',
    relatedServiceSlug: 'transfer-beams',
    gridClass: 'w4',
    image: 'work-4.jpg',
    delayClass: 'delay-[180ms]',
  },
  {
    slug: 'level-6-roof-steel',
    label: 'Level 6 Roof Steel',
    category: 'Slabs & Multi-Storey',
    location: 'London, UK',
    summary: 'Upper-level roof slab and edge-beam reinforcement fixed safely at height.',
    scopeDetails:
      'Complete Level 6 roof mat reinforcement, parapet upstand starters and opening trimmers ready for upper-level concrete pour.',
    requirementSummary:
      'Complete upper-level concrete frame and roof deck steel safely at height to top out the building structure.',
    challenge:
      'Managing at-height edge logistics, crane hook discipline and congested parapet upstand details cleanly.',
    workCompleted:
      'Fixed upper floor columns, roof slab bottom and top mats, perimeter edge beams, roof plant pads and parapet starters.',
    materialsAndMethods:
      'Secured deck rebar staging, continuous bar-cap safety controls and clean roof slab chair supports.',
    finalOutcome:
      'Smooth upper-level pour completion enabling roof weatherproofing and following internal fit-out.',
    relatedServiceSlug: 'multi-storey-roofs-frames',
    gridClass: 'w5',
    image: 'work-5.jpg',
    delayClass: 'delay-[240ms]',
  },
  {
    slug: 'core-deck-pour-prep',
    label: 'Core Deck & Pour Prep',
    category: 'Slabs & Multi-Storey',
    location: 'London, UK',
    summary: 'Core deck reinforcement and final cover verification ready for pour sign-off.',
    scopeDetails:
      'Core slab continuity bars, lift shaft starters and pre-pour cover spacer verification delivered on schedule.',
    requirementSummary:
      'Tie central core deck steel and vertical wall/shaft starters neatly so upper core and slab cycles remain aligned.',
    challenge:
      'Coordinating congested core wall starter dowels, doorway trimmers and slab continuity details in central access zones.',
    workCompleted:
      'Completed core deck reinforcement mats, lift pit trimmers, wall continuity starters and final spacer verification.',
    materialsAndMethods:
      'Clean bar alignment against surveyor kickers, full protective bar caps and final deck sweep ahead of pour.',
    finalOutcome:
      'Delivered tidy, inspection-ready core steel supporting dependable multi-storey floor progression.',
    relatedServiceSlug: 'ground-beams-core-decks',
    gridClass: 'w6',
    image: 'work-6.jpg',
    delayClass: 'delay-[300ms]',
  },
];

// 6-step process matching V3 Section 08
export const PROCESS_STEPS: ProcessStep[] = [
  {
    title: 'Get in Touch',
    description:
      'Reach out via our enquiry form, Scope Builder or email mcamax18@gmail.com with your project location and target dates.',
    image: 'step-1.jpg',
  },
  {
    title: 'Drawings & Requirements',
    description:
      'Share structural general arrangement drawings, bar bending schedules (BBS) and pour sequence priorities.',
    image: 'step-1.jpg',
  },
  {
    title: 'Site & Access Review',
    description:
      'We assess London site access, crane hook availability, shuttering readiness and reinforcement complexity.',
    image: 'step-2.jpg',
  },
  {
    title: 'Clear Quotation',
    description:
      'Receive a transparent, written subcontract price tailored directly to your steel tonnage and programme.',
    image: 'step-2.jpg',
  },
  {
    title: 'On-Site Steel Fixing',
    description:
      'Director-led gangs mobilise cleanly on site to fix ground beams, crane bases, transfer beams and slabs.',
    image: 'step-3.jpg',
  },
  {
    title: 'Inspection & Pour Handover',
    description:
      'Concrete cover, lap lengths, starter positions and deck cleanliness are verified ready for pour sign-off.',
    image: 'step-4.jpg',
  },
];

export const TRACK_RECORD: TrackRecordItem[] = [
  {
    metric: '21+ Years',
    title: 'Director-Led Site Supervision',
    description:
      'Max Cera brings over two decades of UK concrete frame and reinforcement fixing leadership directly to every London package.',
    scope: 'Leadership & Quality',
  },
  {
    metric: 'Ground to L6+',
    title: 'Full Multi-Storey Capability',
    description:
      'Proven gang output from deep pile caps, crane bases and Level 1 transfer beams through to Level 6 roof slabs and lift cores.',
    scope: 'Structural Scope',
  },
  {
    metric: 'Zero Delays',
    title: 'Pour-Date Programme Discipline',
    description:
      'Experienced steel fixers sized to your formwork schedule so concrete wagons, tower cranes and inspections stay on track.',
    scope: 'Programme Delivery',
  },
  {
    metric: '100% Focus',
    title: 'Safe, Clean Pour-Ready Decks',
    description:
      'Every cage, lap length and cover spacer is checked before handover with tidy work zones and full site PPE compliance.',
    scope: 'Health & Safety',
  },
];

export const COST_GUIDES: CostGuide[] = [
  {
    slug: 'slab-reinforcement',
    serviceSlug: 'slab-reinforcement',
    serviceTitle: 'Slab Reinforcement',
    shortLabel: 'Slab Fixing Factors',
    heroTitle: 'What Affects Slab Reinforcement Costs in London?',
    directAnswer:
      'MCA Reinforcement Ltd prices slab steel fixing packages directly from your Issued-for-Construction drawings and bar bending schedules rather than flat-rate guesses. Key cost drivers are total tonnage, loose-bar vs mesh ratio, punching shear concentration, and London crane access.',
    quoteBasisSummary:
      'Written quotations are confirmed per measured package or schedule of rates once drawings and programme windows are reviewed — never inflated after start when scope stays as tendered.',
    includedItems: [
      'Trained steel fixing gang mobilisation and supervision by Director Max Cera',
      'Fixing of bottom mats, support chairs, top mats, U-bars and perimeter trimmers',
      'Installation of specified punching-shear links/studs and penetration trimmers',
      'Final tie-wire cleanup and pre-pour cover/spacing self-check ahead of inspection',
    ],
    additionalCostTriggers: [
      'Supply vs labour-only scope (whether main contractor supplies rebar, chairs, spacers and tie wire)',
      'Late structural revisions, extra penetrations or unplanned out-of-hours pour acceleration',
      'Extended waiting time if formwork decking or crane hook loading is unavailable on arrival',
    ],
    scaleScenarios: [
      {
        title: 'Ground-Bearing Mesh Slab',
        detail:
          'Fastest fixing rate per tonne when flat blinding is prepared, fabric sheets are craned close to bay, and openings are minimal.',
      },
      {
        title: 'Suspended Transfer / Podium Slab',
        detail:
          'Higher labour intensity due to heavy bottom/top loose bars, stepped drop beams, MEP risers and dense punching-shear reinforcement.',
      },
      {
        title: 'Multi-Storey Repeating Floor Plate',
        detail:
          'Predictable weekly cycle efficiency once repeating details, crane zones and formwork table strikes lock into rhythm.',
      },
    ],
    pricingFactors: [
      'Total reinforcement tonnage and mix of small-diameter mesh vs H16–H32 loose bars',
      'Complexity of punching shear rails, recessed slab steps and cast-in penetrations',
      'Tower crane hook time and London site delivery staging constraints',
      'Programme urgency and gang size needed to meet booked concrete pumps',
    ],
    upgradesOrOptions: [
      'Labour-only steel fixing subcontract vs assisted supply of tie wire & small consumables',
      'Dedicated pour-watch fixer staying on deck during concrete placement to guard starter positions',
    ],
    howToGetAccurateQuote:
      'Email slab general arrangement drawings, bending schedules and target pour windows to mcamax18@gmail.com or complete our Scope Estimate Builder.',
    faqs: [
      {
        question: 'Why are exact per-tonne prices not listed online?',
        answer:
          'Fixing time per tonne varies dramatically between open fabric mesh (fast) and congested punching-shear heads or thin perimeter trimmers (slower). Quoting from your actual BBS prevents guesswork.',
      },
      {
        question: 'Is supply of rebar and chairs included?',
        answer:
          'MCA Reinforcement Ltd specialises in subcontract steel fixing labour and package installation; material supply responsibilities are confirmed cleanly in your written quotation.',
      },
    ],
  },
  {
    slug: 'ground-beams-core-decks',
    serviceSlug: 'ground-beams-core-decks',
    serviceTitle: 'Ground Beams & Core Decks',
    shortLabel: 'Ground Beam Factors',
    heroTitle: 'What Affects Ground Beam & Core Deck Fixing Costs in London?',
    directAnswer:
      'Substructure ground beam and core deck packages depend primarily on whether beam cages can be pre-assembled off-line on trestles or must be tied in-situ inside narrow excavation trenches around cropped pile heads.',
    quoteBasisSummary:
      'We inspect beam cross-sections, trench depth and pile starter frequency on your drawings to provide a clear, dependable quotation.',
    includedItems: [
      'Assembly of longitudinal beam cages, shear links and T/corner L-bar junctions',
      'Integration with cropped pile starter bars and lift pit/core base mats',
      'Placement of specified soffit cover spacers and side wheel spacers',
      'Protective bar capping across protruding core wall and column starters',
    ],
    additionalCostTriggers: [
      'Restricted trench widths or wet ground delaying safe fixing productivity',
      'Excavator/crane availability delays when dropping heavy banked cages',
      'Re-bending or straightening severely misaligned pile starter dowels outside normal fixing scope',
    ],
    scaleScenarios: [
      {
        title: 'Standard Perimeter Ground Beams',
        detail:
          'Clean rectangular cages pre-tied on banks and craned into prepared trench shutters keep site hours lean and predictable.',
      },
      {
        title: 'Complex Pile Caps & Core Lift Pits',
        detail:
          'Stepped lift shaft sumps, overlapping pile groups and multi-layer core bases require careful sequencing and vertical starter templates.',
      },
    ],
    pricingFactors: [
      'Linear metres of ground beam and cross-sectional bar/link density',
      'Availability of laydown space for off-line cage fabrication vs in-trench fixing',
      'Number of corner/T-junction intersections and pile-head tie-ins',
      'Excavation access and substructure water management conditions',
    ],
    upgradesOrOptions: [
      'Off-line banked pre-assembly to save critical trench open-time in wet weather',
    ],
    howToGetAccurateQuote:
      'Send foundation layouts, ground beam schedules and core pit details to mcamax18@gmail.com for a prompt written subcontract quote.',
    faqs: [
      {
        question: 'Is it cheaper to pre-tie ground beams on trestles?',
        answer:
          'When crane or excavator lifting is available and junctions permit, bank pre-tying is usually faster, safer and reduces trench open time.',
      },
    ],
  },
  {
    slug: 'transfer-beams',
    serviceSlug: 'transfer-beams',
    serviceTitle: 'Transfer Beams',
    shortLabel: 'Transfer Beam Factors',
    heroTitle: 'What Affects Level 1 Transfer Beam Fixing Costs in London?',
    directAnswer:
      'Transfer beams carry high tonnage concentrated in deep, multi-layer structural cages with heavy H32–H40 bars, multi-leg shear links and couplers. Pricing reflects heavy-bar handling, precision sequencing and surveyor-aligned starter nodes.',
    quoteBasisSummary:
      'Every transfer beam quotation is built line-by-line from your beam elevation drawings and bar bending schedules so congested node detailing is properly resourced.',
    includedItems: [
      'Staged assembly of multi-layer H25–H40 top, bottom and side-face bars',
      'Threading of outer closed links and inner multi-leg shear links at tight centres',
      'Installation and alignment of layer spacer bars to keep vibrator channels open',
      'Setting upper offset column starters and mechanical couplers prior to side closure',
    ],
    additionalCostTriggers: [
      'Torque wrench calibration / witnessed coupler sign-off waiting periods',
      'Single-side formwork shutter sequencing requiring split fixing phases',
      'Major last-minute bar-size upgrades or late structural node revisions',
    ],
    scaleScenarios: [
      {
        title: 'Single Podium Transfer Spine',
        detail:
          'Concentrated deep beam requiring tight crane allocation for heavy bar bundles and meticulous link threading order.',
      },
      {
        title: 'Full Level 1 Transfer Grid',
        detail:
          'Multiple intersecting transfer beams and core heads benefitting from dedicated multi-fixer phasing alongside formwork carpenters.',
      },
    ],
    pricingFactors: [
      'Maximum bar diameters (H32–H40), number of horizontal bar layers and link legs',
      'Frequency of mechanical couplers, T-heads and offset upper column nodes',
      'Tower crane capacity/hook time and Level 1 podium deck access',
    ],
    upgradesOrOptions: [
      'Coordinated two-stage fixing when shutters close on one beam face first',
    ],
    howToGetAccurateQuote:
      'Share transfer beam sections, node details and BBS files with Max at mcamax18@gmail.com.',
    faqs: [
      {
        question: 'Why do transfer beams take longer per tonne than typical floor slabs?',
        answer:
          'Heavy bars need crane handling, inner shear links must be threaded in strict sequence, and coupler/node joints require exact alignment before formwork closes.',
      },
    ],
  },
  {
    slug: 'crane-bases-foundations',
    serviceSlug: 'crane-bases-foundations',
    serviceTitle: 'Crane Bases & Foundations',
    shortLabel: 'Crane Base Factors',
    heroTitle: 'What Affects Tower Crane Base & Foundation Fixing Costs?',
    directAnswer:
      'Tower crane base quotations depend on foundation tonnage, pit depth, top-mat stool fabrication, and multi-visit coordination around cast-in crane mast anchor bolts or grillages.',
    quoteBasisSummary:
      'We agree clear access and hold-point dates upfront so crane supplier anchor installation and structural pour inspections stay completely aligned.',
    includedItems: [
      'Bottom and top heavy reinforcement mats plus side-face perimeter U-bars',
      'Installation of heavy support chairs, vertical lacers and bursting links',
      'Clean trimming around cast-in crane mast anchors or grillage legs',
    ],
    additionalCostTriggers: [
      'Split-visit waiting if crane anchor templates arrive after bottom mat completion',
      'Unshored/wet pit delays preventing continuous safe fixing',
    ],
    scaleScenarios: [
      {
        title: 'Stand-Alone Tower Crane Pad',
        detail:
          'Compact, high-density H25–H40 pad requiring crane/Hiab loading into pit and precision surround steel around cast-in anchors.',
      },
      {
        title: 'Integrated Crane Base & Adjacent Pile Caps',
        detail:
          'Combined mobilisation tackling surrounding foundation bases together to streamline craneage and pump days.',
      },
    ],
    pricingFactors: [
      'Total pad footprint, concrete depth and total steel tonnage',
      'Cast-in anchor template complexity and two-stage bolt installation',
      'Pit depth, access ladders and mobile crane / telehandler lifting logistics',
    ],
    upgradesOrOptions: [
      'Standby fixer during crane anchor levelling checks prior to top mat closure',
    ],
    howToGetAccurateQuote:
      'Send temporary works crane-base drawings and anchor bolt layout details to mcamax18@gmail.com.',
    faqs: [
      {
        question: 'Can you schedule around the crane engineer’s anchor bolt survey?',
        answer:
          'Yes. We lay bottom mats and chairs cleanly so the anchor frame can be levelled and surveyed, then complete top mat tying right away.',
      },
    ],
  },
  {
    slug: 'multi-storey-roofs-frames',
    serviceSlug: 'multi-storey-roofs-frames',
    serviceTitle: 'Multi-Storey Roofs & Frames',
    shortLabel: 'Multi-Storey Factors',
    heroTitle: 'What Affects Multi-Storey Frame & Roof Steel Costs in London?',
    directAnswer:
      'Upper-storey frame packages up to Level 6+ are priced based on total frame tonnage, column/shear wall pre-tying capability, core complexity and weekly crane-cycle cadence.',
    quoteBasisSummary:
      'Consistent repeating floor plates unlock strong daily productivity once formwork table cycles and crane hook schedules run smoothly.',
    includedItems: [
      'Column cages, shear wall double-mats and central lift/stair core steel',
      'Floor-cycle deck steel, perimeter beams and stair landing continuity',
      'Top-storey Level 6+ roof slabs, plant pads and parapet upstand starters',
    ],
    additionalCostTriggers: [
      'Tower crane downtime or severe high-wind delays outside programme allowances',
      'Frequent variation orders changing wall core door heights or plant-deck pads',
    ],
    scaleScenarios: [
      {
        title: '3–6 Storey Residential Concrete Frame',
        detail:
          'Balanced combination of columns, lift core and suspended slabs topped with parapet roof details.',
      },
      {
        title: 'Commercial Core + Upper Roof Plant Slab',
        detail:
          'Heavier shear-wall cores, thickened roof plant plinths and stringent tolerance control for facade brackets.',
      },
    ],
    pricingFactors: [
      'Vertical vs horizontal tonnage ratio (columns/walls vs flat slabs)',
      'Floor-to-floor target cycle days and gang size allocation',
      'Height, loading bay access and tower crane hook sharing',
    ],
    upgradesOrOptions: [
      'Pre-tying vertical column cages on ground/podium level ready for single crane lifts',
    ],
    howToGetAccurateQuote:
      'Email full frame drawing packages and target programme milestones to mcamax18@gmail.com.',
    faqs: [
      {
        question: 'Are columns and walls priced differently from horizontal slabs?',
        answer:
          'Yes. Vertical elements involve pre-tying, crane plumbing and spacer wheels, whereas flat slabs fix faster by area—so we review both elements in your schedule.',
      },
    ],
  },
  {
    slug: 'subcontract-labour-packages',
    serviceSlug: 'subcontract-labour-packages',
    serviceTitle: 'Subcontract Labour Packages',
    shortLabel: 'Labour Package Factors',
    heroTitle: 'How Steel Fixing Subcontract & Labour Packages Are Structured',
    directAnswer:
      'Main contractors and RC frame specialists typically engage MCA Reinforcement Ltd either on a fixed measured-tonnage subcontract basis or structured programme-support daywork rates when guarding urgent pour milestones.',
    quoteBasisSummary:
      'Commercial structure, payment terms and scope boundaries (rebar/consumables vs fixing labour) are agreed transparently in writing before site mobilisation.',
    includedItems: [
      'Inducted, experienced steel fixers supervised by Director Max Cera',
      'Full drawing and bar-bending-schedule reading autonomy on deck',
      'Consistent adherence to site PPE, bar-cap safety and pour-ready checks',
    ],
    additionalCostTriggers: [
      'Extended weekend/night shifts requested for programme recovery',
      'Non-productive standing time caused by missing steel deliveries or incomplete shutters',
    ],
    scaleScenarios: [
      {
        title: 'Measured Package Order',
        detail:
          'Ideal when full IFC drawings, BBS and master frame programmes are fixed from start to Level 6+ roof.',
      },
      {
        title: 'Short-Notice Pour Recovery Squad',
        detail:
          'Experienced fixers deployed cleanly alongside existing frame crews to hit critical concrete bookings.',
      },
    ],
    pricingFactors: [
      'Measured package vs structured gang-day programme support',
      'Total gang count, duration and shift hours across London sites',
      'Complexity of reinforcement drawings and lifting logistics',
    ],
    upgradesOrOptions: [
      'Scale gang size up for heavy transfer/podium phases and streamline on repeating upper slabs',
    ],
    howToGetAccurateQuote:
      'Get in touch with Max at mcamax18@gmail.com with package scope, site postcode and start dates.',
    faqs: [
      {
        question: 'Can you provide measured price quotations quickly from BBS files?',
        answer:
          'Yes. Send your GA drawings and bar bending schedules so Max can assess element types and turn around a clear subcontract quote.',
      },
    ],
  },
];

export const PROBLEM_GUIDES: ProblemGuide[] = [
  {
    slug: 'pour-date-delays',
    title: 'Slab & Frame Steel Falling Behind Concrete Pour Dates',
    shortLabel: 'Pour Date Delays',
    heroSummary:
      'Concrete pumps, wagons and crane slots are expensive to cancel. When steel fixing falls behind decking or formwork strikes, every following trade stalls.',
    symptoms: [
      'Formwork completed across zones but bottom/top mats still half-tied before booked pour morning',
      'Punching-shear rails or penetration trimmers left until last hour',
      'Missing chairs and unfixed perimeter U-bars holding up engineer walk-through',
    ],
    causes: [
      'Undermanned or inexperienced squads unable to read BBS schedules efficiently',
      'Poor deck staging leaving rebar bundles blocking fixing walkways',
      'No sequencing plan between column heads, MEP cast-in boxes and main slab mats',
    ],
    whyItMatters:
      'Missed concrete pours trigger pump cancellation costs, idle crane days, knock-on weekly floor delays and strained main contractor handovers.',
    safeChecks: [
      'Verify rebar deliveries match the BBS zone sequence on deck before fixers start',
      'Confirm formwork blow-out and penetration box-outs are marked clearly ahead of fixing',
      'Allocate dedicated crane slots for landing bundles cleanly across pour bays',
    ],
    professionalWork: [
      'Sized, experienced fixing squads deployed proportionally to deck tonnage and cycle days',
      'Sequenced bottom mat, chair layout, top mat and shear details without double-handling',
      'Self-inspection checks completed before the structural engineer arrives on deck',
    ],
    howMcaHelps:
      'MCA Reinforcement Ltd provides fast, disciplined London fixing teams led directly by Max Cera to protect programme dates across slabs, beams and multi-storey frames.',
    relatedServiceSlugs: ['slab-reinforcement', 'subcontract-labour-packages', 'multi-storey-roofs-frames'],
    relatedCostSlug: 'slab-reinforcement',
    faqs: [
      {
        question: 'Can MCA help recover a programme where formwork is already waiting?',
        answer:
          'Subject to current gang commitments and clear drawings/steel on site, contact Max at mcamax18@gmail.com with your pour dates and site postcode.',
      },
    ],
  },
  {
    slug: 'congested-transfer-beam-steel',
    title: 'Congested Level 1 Transfer Beams & Multi-Layer Rebar Clashes',
    shortLabel: 'Congested Transfer Beams',
    heroSummary:
      'Dense H32–H40 transfer beams and column starter nodes can quickly lock up if bars and multi-leg shear links are installed out of sequence.',
    symptoms: [
      'Closed inner shear links unable to pass around crowded top/bottom layers',
      'Insufficient clear gaps for concrete poker vibrators to pass cleanly into soffit',
      'Offset upper-column starter dowels clashing with heavy beam top bars',
    ],
    causes: [
      'Attempting to fix outer bars before threading inner stirrup legs and U-links',
      'Missing or thin layer spacer bars causing stacked layers to pinch',
      'Lack of early coordination between column node starters and beam elevations',
    ],
    whyItMatters:
      'Improperly spaced transfer steel risks concrete honeycombing around heavy load-bearing nodes and failed engineer pre-pour sign-off.',
    safeChecks: [
      'Review transfer node details against column starter drawings before bar cutting',
      'Confirm single-side shutter closure sequence with formwork carpenters upfront',
      'Ensure heavy H32–H40 bars and spacer bars are segregated cleanly by beam ID',
    ],
    professionalWork: [
      'Deliberate step-by-step link threading and multi-layer sequencing by seasoned heavy-steel fixers',
      'Aligned vertical poker gaps verified through all longitudinal bar layers',
      'Accurate setting of couplers and offset column starter templates against surveyor grids',
    ],
    howMcaHelps:
      'Transfer beams are a proven specialism for MCA Reinforcement Ltd, backed by completed Level 1 podium transfer beams across London.',
    relatedServiceSlugs: ['transfer-beams', 'multi-storey-roofs-frames'],
    relatedCostSlug: 'transfer-beams',
    faqs: [
      {
        question: 'Do you check coupler and starter clashes before shutting the beam sides?',
        answer:
          'Yes. We verify bar layers, inner link spacing, couplers and starter alignment openly before single-side shutters close.',
      },
    ],
  },
  {
    slug: 'crane-base-anchor-clashes',
    title: 'Tower Crane Base Mat Clashes Around Cast-In Anchor Frames',
    shortLabel: 'Crane Base Anchor Clashes',
    heroSummary:
      'Deep crane foundation mats combine large-diameter rebar with tight cast-in mast anchor bolts — leaving zero margin for misaligned bars.',
    symptoms: [
      'Main top or bottom mat bars crossing directly through cast-in anchor bolt positions',
      'Sagging heavy top mats under foot traffic before concreting',
      'Delayed crane erection slots waiting on rework around mast feet',
    ],
    causes: [
      'Fixing base steel solely from structural slab drawings without overlaying crane manufacturer bolt templates',
      'Undersized light chairs buckling beneath dense H25–H40 top layers',
    ],
    whyItMatters:
      'If a tower crane base fails pre-pour inspection or bolts lose tolerance, crane erection cranes wait idle and the entire building frame stalls.',
    safeChecks: [
      'Have both the temporary works rebar drawing and the crane supplier mast template on site',
      'Check pit dimensions, blinding level and sump position prior to steel arrival',
    ],
    professionalWork: [
      'Coordinated two-stage mat fixing around cast-in anchor stools with proper cover clearance',
      'Fabrication and placement of heavy load-bearing support chairs and perimeter lacers',
      'Rigid double-tying around bursting links so nothing shifts during deep mass pours',
    ],
    howMcaHelps:
      'MCA Reinforcement Ltd fixes heavy-duty London crane bases cleanly so anchor alignment, engineer inspection and erection dates stay on schedule.',
    relatedServiceSlugs: ['crane-bases-foundations', 'ground-beams-core-decks'],
    relatedCostSlug: 'crane-bases-foundations',
    faqs: [
      {
        question: 'Do we need the crane anchor frame on site before steel fixing starts?',
        answer:
          'Ideally yes, or confirmed bolt layout coordinates—we regularly lay the bottom mat cleanly so the crane team can set and level anchors before top mat completion.',
      },
    ],
  },
  {
    slug: 'reinforcement-cover-and-sign-off',
    title: 'Failed Pre-Pour Inspections: Concrete Cover, Laps & Housekeeping',
    shortLabel: 'Cover & Sign-Off Issues',
    heroSummary:
      'Even structurally sound steel can fail pre-pour engineer sign-off if concrete cover spacers are missing, laps fall short, or tie-wire offcuts litter the shutter.',
    symptoms: [
      'Rebar cages touching side shutters or trench blinding without sufficient spacers',
      'Short lap splices or flattened top mats bent underfoot',
      'Loose wire clippings, rust debris and uncapped vertical starter bars on deck',
    ],
    causes: [
      'Sparse spacer or chair placement unable to carry dense steel loads',
      'Rushed unsupervised fixing without final pre-inspection checks',
    ],
    whyItMatters:
      'Insufficient cover causes long-term corrosion and spalling, while failed engineer inspections force expensive standing concrete trucks back to plant.',
    safeChecks: [
      'Ensure correct millimeter-size concrete spacers and high chairs are delivered alongside rebar',
      'Schedule time for formwork air-blow and visual cover inspection ahead of wagon dispatch',
    ],
    professionalWork: [
      'Consistent placement of concrete soffit blocks, circular wall spacer wheels and rigid chairs',
      'Verified lap splice lengths, tied perimeter U-bars and plumb starter alignment',
      'Disciplined daily clean-up and protective bar-cap discipline across every work zone',
    ],
    howMcaHelps:
      'Clean finishes and 100% health & safety discipline are core standards for Director Max Cera—leaving cages tied tight, clean and ready for engineer sign-off.',
    relatedServiceSlugs: ['slab-reinforcement', 'ground-beams-core-decks', 'transfer-beams'],
    relatedCostSlug: 'slab-reinforcement',
    faqs: [
      {
        question: 'What concrete cover checks do you perform before handover?',
        answer:
          'We verify soffit spacer spacing, side shutter clearance wheels, top mat chair support height, lap lengths and overall deck cleanliness before pour sign-off.',
      },
    ],
  },
];

// Section 12 — Real Questions Contractors Commonly Ask (Straight Answers)
export const CUSTOMER_QUESTIONS: CustomerQuestionItem[] = [
  {
    id: 'drawings-vs-bbs',
    category: 'Tendering & Scope',
    question: 'Do we need Bar Bending Schedules ready before requesting a subcontract quote?',
    shortAnswer:
      'Architectural/structural general arrangement drawings plus tonnage guidance are enough to review early scope; full BBS schedules give the tightest fixed package quotation.',
    detailedAnswer:
      'If you are at early tender stage, you can send structural general arrangement drawings and element sizes so Max can review the build method and programme demands. Once Bar Bending Schedules (BBS) are issued, we verify bar diameters, link density and tonnage to finalise an exact subcontract price.',
    serviceSlug: 'subcontract-labour-packages',
    serviceTitle: 'Subcontract Labour Packages',
  },
  {
    id: 'fast-slab-turnaround',
    category: 'Slabs & Programme',
    question: 'How quickly can your gangs turn around tight slab concrete pour deadlines?',
    shortAnswer:
      'We size experienced gangs directly around your formwork strike and booked concrete pump dates once drawings and rebar deliveries are confirmed.',
    detailedAnswer:
      'Fast-turnaround slab pours succeed when steel deliveries, crane hook allocations and gang headcount are planned together. Share your pour calendar and square-metre/tonnage volume, and we structure squad sizes so bottom mats, chairs, top mats and shear steel finish cleanly before inspection.',
    serviceSlug: 'slab-reinforcement',
    serviceTitle: 'Slab Reinforcement',
  },
  {
    id: 'pre-tie-vs-insitu-beams',
    category: 'Ground Beams',
    question: 'Should ground beam cages be pre-tied on banks or built inside the trench?',
    shortAnswer:
      'Banked pre-tying on trestles is usually faster and safer when craneage/excavators and laydown space are available; tight intersecting junctions are tied in-situ.',
    detailedAnswer:
      'Pre-assembling ground beams above ground allows ergonomic tying, crisp link spacing and fast dropping into prepared trenches. Where multiple beams intersect around cropped pile heads or restricted shoring prevents lifting complete lengths, we splice and complete corners directly inside the blinded formwork.',
    serviceSlug: 'ground-beams-core-decks',
    serviceTitle: 'Ground Beams & Core Decks',
  },
  {
    id: 'transfer-beam-sequencing',
    category: 'Transfer Beams',
    question: 'How do you prevent concrete compaction gaps inside heavy Level 1 transfer beams?',
    shortAnswer:
      'By using strict multi-layer sequencing and aligning layer spacer bars vertically so poker vibrators pass cleanly through every bar zone.',
    detailedAnswer:
      'Level 1 transfer beams carry dense H32–H40 longitudinal steel and tight multi-leg links. Our gangs stack spacer bars cleanly in line, maintain design vertical gaps, coordinate with formwork carpenters on single-side shutter timing, and verify upper starter positions before closing.',
    serviceSlug: 'transfer-beams',
    serviceTitle: 'Transfer Beams',
  },
  {
    id: 'crane-base-anchor-coordination',
    category: 'Crane Bases',
    question: 'How do you coordinate base reinforcement around tower crane mast anchors?',
    shortAnswer:
      'We overlay the crane supplier’s anchor template onto structural pad drawings so surrounding heavy steel clears cast-in bolts without losing cover.',
    detailedAnswer:
      'Tower crane foundations often run in two stages: bottom mat and chair assembly, crane-engineer placement and levelling of the anchor stool/bolts, followed immediately by top mat, bursting links and edge U-bar completion. Working in that clean sequence avoids bar cutting or erection delays.',
    serviceSlug: 'crane-bases-foundations',
    serviceTitle: 'Crane Bases & Foundations',
  },
  {
    id: 'safety-housekeeping-standards',
    category: 'Health & Safety',
    question: 'What site safety and deck housekeeping standards do MCA fixers maintain?',
    shortAnswer:
      'Full PPE compliance, immediate protective bar capping on exposed starters, clear deck walkways and tie-wire clearing ahead of every pour.',
    detailedAnswer:
      'Health and safety focus is 100% non-negotiable across every job led by Director Max Cera. Rebar bundles are landed safely clear of loading edges, protruding dowels are capped cleanly, and decks are swept free of wire offcuts before pre-pour blow-out.',
    serviceSlug: 'multi-storey-roofs-frames',
    serviceTitle: 'Multi-Storey Roofs & Frames',
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'What types of steel fixing work does MCA Reinforcement Ltd take on?',
    answer:
      'We handle full reinforcement subcontract packages including ground beams, core decks, Level 1 transfer beams, heavy crane bases, concrete slabs and multi-storey roof levels.',
    defaultOpen: true,
  },
  {
    question: 'Where are your steel fixing teams based?',
    answer:
      'We are based in London, England, United Kingdom and work on-site across Central, North, South, East and West London as well as Greater London and surrounding UK developments.',
  },
  {
    question: 'How experienced is the MCA Reinforcement Ltd leadership?',
    answer:
      'Director Max Cera brings 21+ years of hands-on experience in the construction industry, leading hardworking gangs focused on quality finishes and safe workspaces.',
  },
  {
    question: 'Can you hit tight concrete pour deadlines?',
    answer:
      'Yes. Our experienced crews regularly turn around demanding slab, ground beam and deck packages on tight programmes when scheduled with drawings and site readiness.',
  },
  {
    question: 'How do we request a subcontract quote?',
    answer:
      'Use our interactive Scope Estimate Builder, submit the enquiry or callback form on our Contact page, or email structural drawings and bar bending schedules directly to mcamax18@gmail.com.',
  },
  {
    question: 'What happens after I submit an enquiry?',
    answer:
      'We review your structural scope, London site location and target pour timeframe, then reply directly to arrange drawings review and issue a clear written subcontract quotation.',
  },
];

export const SERVICE_AREAS = [
  'Central London',
  'North London',
  'South London',
  'East London',
  'West London',
  'Greater London & UK',
];

export const AREA_REGIONS: AreaRegion[] = [
  {
    name: 'Central London',
    slug: 'central-london',
    boroughs: 'City of London, Westminster, Camden, Southwark, Lambeth',
    summary: 'Tight-access commercial cores, podium transfer beams and multi-storey slabs.',
    typicalPackages: 'Transfer beams, core decks, crane bases & upper slabs',
    contextDetail:
      'Central London sites operate under tight timed delivery slots, restricted laydown space and strict street-side crane radii. Our fixers stage bundles cleanly on deck and fix quickly to keep crane hook queues clear.',
    accessConsiderations:
      'FORS delivery coordination, timed lorry bays, congested basement boxes and podium transfer spans.',
    featuredWorkSlugs: ['level-1-transfer-beam', 'core-deck-pour-prep'],
    areaFaqs: [
      {
        question: 'Can your gangs work with tight timed deliveries in Central London?',
        answer:
          'Yes. We align squad workflow with timed rebar deliveries and tight tower crane hook schedules in City, Westminster and Southwark zones.',
      },
    ],
  },
  {
    name: 'East London',
    slug: 'east-london',
    boroughs: 'Tower Hamlets, Hackney, Newham, Greenwich, Barking & Dagenham',
    summary: 'High-density residential frames, deep foundations and rapid floor-cycle packages.',
    typicalPackages: 'Multi-storey slabs, lift cores, pile caps & roof decks',
    contextDetail:
      'Major regeneration sites across Docklands, Stratford and Greenwich demand repeating weekly slab-cycle productivity alongside heavy pile-cap foundations and crane bases.',
    accessConsiderations:
      'High-volume repeating floor plates, podium slabs, lift cores and Level 6+ roof structures.',
    featuredWorkSlugs: ['slab-reinforcement', 'level-6-roof-steel'],
    areaFaqs: [
      {
        question: 'Do you cover multi-storey residential frames across East London?',
        answer:
          'Yes. Our crews fix substructure bases, repeating floor slabs and Level 6+ roof slabs across East London residential and mixed-use frames.',
      },
    ],
  },
  {
    name: 'North London',
    slug: 'north-london',
    boroughs: 'Islington, Barnet, Haringey, Enfield, Finchley',
    summary: 'Substructure ground beams, basement boxes and residential frame packages.',
    typicalPackages: 'Ground beams, suspended slabs & retaining wall steel',
    contextDetail:
      'North London developments frequently combine tight infill sites, piled substructure ground beams, cantilevered transfer details and concrete apartment frames.',
    accessConsiderations:
      'Mixed infill access, trenched ground beams, pile caps and upper apartment slabs.',
    featuredWorkSlugs: ['ground-beams', 'slab-reinforcement'],
    areaFaqs: [
      {
        question: 'Can you tackle smaller ground beam packages as well as multi-storey frames in North London?',
        answer:
          'Yes. Share your site postcode and drawings via email or our enquiry form to check package sizing and start dates.',
      },
    ],
  },
  {
    name: 'South London',
    slug: 'south-london',
    boroughs: 'Wandsworth, Croydon, Lewisham, Bromley, Merton',
    summary: 'Mixed-use concrete frames, crane base mats and multi-storey roof reinforcement.',
    typicalPackages: 'Crane bases, transfer beams, Level 6 roof steel & decks',
    contextDetail:
      'Across Wandsworth, Croydon and South-East London corridors, multi-storey mixed-use frames rely on disciplined steel fixing from deep tower crane pads right through roof parapet pours.',
    accessConsiderations:
      'Deep crane foundation pits, multi-storey concrete cores and roof slab pours.',
    featuredWorkSlugs: ['crane-base-fixing', 'level-6-roof-steel'],
    areaFaqs: [
      {
        question: 'Do you handle both the crane base and upper concrete frame in South London?',
        answer:
          'Yes. We regularly deliver full continuity from early tower crane bases and ground beams up to upper roof decks.',
      },
    ],
  },
  {
    name: 'West London',
    slug: 'west-london',
    boroughs: 'Kensington & Chelsea, Hammersmith & Fulham, Ealing, Hounslow, Brent',
    summary: 'Basement substructures, transfer structures and high-spec concrete frame pours.',
    typicalPackages: 'Slabs, basement walls, ground beams & labour packages',
    contextDetail:
      'West London builds include complex basement retaining boxes, deep transfer beams and residential RC frames requiring strict cover control and quiet, orderly housekeeping.',
    accessConsiderations:
      'Neighbouring-property site discipline, deep excavation bases and transfer structures.',
    featuredWorkSlugs: ['level-1-transfer-beam', 'ground-beams'],
    areaFaqs: [
      {
        question: 'Can MCA supply steel fixers for basement slab and wall packages in West London?',
        answer:
          'Yes. Retaining walls, deep mats, ground beams and transfer slabs are core areas of experience across West London.',
      },
    ],
  },
  {
    name: 'Greater London & UK',
    slug: 'greater-london-uk',
    boroughs: 'M25 corridor, Home Counties & regional UK concrete frame developments',
    summary: 'Scalable subcontract gangs available for larger regional UK concrete packages.',
    typicalPackages: 'Full measured subcontract reinforcement packages',
    contextDetail:
      'Beyond Greater London, MCA Reinforcement Ltd mobilises gangs for main contractors and concrete frame specialists across M25 and wider UK programmes where tonnage and duration align.',
    accessConsiderations:
      'Multi-week commercial/residential RC frames, crane bases and distribution slab foundations.',
    featuredWorkSlugs: ['slab-reinforcement', 'crane-base-fixing'],
    areaFaqs: [
      {
        question: 'How far outside London does MCA Reinforcement Ltd travel?',
        answer:
          'We operate primarily across London & Greater London and travel to UK sites for larger concrete frame and foundation subcontract packages.',
      },
    ],
  },
];

export const SECTOR_GROUPS: SectorGroup[] = [
  {
    title: 'Main Contractors',
    slug: 'main-contractors',
    description: 'Dependable measured steel fixing packages aligned to master build schedules.',
    targetRoute: '/services/subcontract-labour-packages',
  },
  {
    title: 'RC Frame Specialists',
    slug: 'rc-frame-specialists',
    description: 'High-output floor cycle gangs for columns, cores, transfer beams and decks.',
    targetRoute: '/services/multi-storey-roofs-frames',
  },
  {
    title: 'Groundworks & Civil',
    slug: 'groundworks-civil',
    description: 'Ground beams, pile caps, lift pits and tower crane foundation mats.',
    targetRoute: '/services/ground-beams-core-decks',
  },
  {
    title: 'Formwork Contractors',
    slug: 'formwork-contractors',
    description: 'Disciplined fixers working cleanly alongside tableform and shutter crews.',
    targetRoute: '/services/slab-reinforcement',
  },
  {
    title: 'Residential Frames',
    slug: 'residential-frames',
    description: 'Apartment slabs, transfer podiums and Level 6+ roof steel across London.',
    targetRoute: '/areas/east-london',
  },
  {
    title: 'Commercial Cores',
    slug: 'commercial-cores',
    description: 'Heavy-gauge transfer beams, crane bases and lift core reinforcement.',
    targetRoute: '/services/transfer-beams',
  },
];
