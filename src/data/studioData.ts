export type ProjectCategory = 'all' | 'interiors' | 'architecture' | 'construction';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  status: string;
  location: string;
  year: string;
  areaSqFt: string;
  scope: string;
  consultationType: string;
  image: string;
  aspect: 'wide' | 'standard';
  summary: string;
  brief: string;
  materials: string[];
  deliverables: string[];
}

export interface SiteMilestone {
  label: string;
  stage: 'Complete' | 'Active' | 'Scheduled';
  percent: number;
  note: string;
}

export interface OngoingSite {
  id: string;
  code: string;
  name: string;
  location: string;
  type: string;
  areaSqFt: string;
  targetHandover: string;
  overallProgress: number;
  currentPhase: string;
  image: string;
  architectNote: string;
  milestones: SiteMilestone[];
}

export interface ServiceItem {
  number: string;
  title: string;
  summary: string;
  typicalTimeline: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  project: string;
}

export const IMAGES = {
  heroLiving: '/src/assets/images/hero_interior_architecture_1798392069228.jpg',
  buildingExterior: '/src/assets/images/building_exterior_modern_1798392068022.jpg',
  constructionSite: '/src/assets/images/construction_building_site_1798392071067.jpg',
  interiorWork: '/src/assets/images/interior_work_in_progress_1798392072697.jpg',
  kitchenDining: '/src/assets/images/completed_kitchen_dining_1798392072151.jpg',
  executiveSuite: '/src/assets/images/completed_executive_suite_1798392072000.jpg',
} as const;

export const STUDIO_METRICS = [
  { value: '14+', label: 'Years in Practice', detail: 'Est. 2012' },
  { value: '68', label: 'Completed Spaces', detail: 'Residential & Commercial' },
  { value: '6', label: 'Active Build Sites', detail: 'Structure & Interiors' },
  { value: '96%', label: 'On-Schedule Delivery', detail: 'Last 24 Turnkey Handovers' },
];

export const PORTFOLIO_PROJECTS: ProjectItem[] = [
  {
    id: 'kora-double-height-villa',
    index: '01',
    title: 'Kora Courtyard Residence',
    category: 'interiors',
    categoryLabel: 'Interior Architecture',
    status: 'Completed 2026',
    location: 'Jubilee Hills',
    year: '2026',
    areaSqFt: '5,400 sq ft',
    scope: 'Full Interior Architecture & Millwork',
    consultationType: 'Full Interior Design',
    image: IMAGES.heroLiving,
    aspect: 'wide',
    summary: 'Double-height limestone living pavilion anchored by blackened steel glazing and custom pale oak millwork.',
    brief: 'Designed as a quiet counterpoint to urban density, the Kora residence opens a 22-foot central volume toward garden trees. Honed limestone slabs, acoustic lime plaster, and seamless terrazzo flooring maintain cool interior temperatures year-round while letting daylight travel smoothly across every surface.',
    materials: ['Honed Kota Limestone', 'Blackened Mild Steel', 'Quarter-Sawn White Oak', 'Poured Terrazzo'],
    deliverables: ['Spatial Zoning', 'Lighting Layout', 'Custom Joinery Shop Drawings', 'Furniture Curation'],
  },
  {
    id: 'cantilever-stone-house',
    index: '02',
    title: 'Monolith Cantilever House',
    category: 'architecture',
    categoryLabel: 'Architecture & Exterior',
    status: 'Completed 2025',
    location: 'Indiranagar',
    year: '2025',
    areaSqFt: '6,200 sq ft',
    scope: 'Ground-Up Architecture & Landscape',
    consultationType: 'Construction + Interiors Turnkey',
    image: IMAGES.buildingExterior,
    aspect: 'standard',
    summary: 'Three-level board-formed concrete residence framed with vertical teak louvers and a reflective water court.',
    brief: 'Built on a tight corner plot, this residence uses stacked structural cantilevers to create shaded outdoor decks on every floor. Vertical timber screens regulate afternoon glare while preserving privacy from the street, meeting a basalt reflection pond at ground level.',
    materials: ['Board-Formed Architectural Concrete', 'Burma Teak Louvers', 'Low-Iron Structural Glass', 'Flamed Basalt'],
    deliverables: ['Structural Architecture', 'Facade Engineering', 'MEP Coordination', 'Water Court Landscape'],
  },
  {
    id: 'ridge-view-build-site',
    index: '03',
    title: 'Ridge View Concrete Frame',
    category: 'construction',
    categoryLabel: 'Active Construction',
    status: 'In Progress · 58%',
    location: 'Lonavala Hills',
    year: '2026',
    areaSqFt: '7,100 sq ft',
    scope: 'RCC Structure & Envelope Execution',
    consultationType: 'New Construction',
    image: IMAGES.constructionSite,
    aspect: 'standard',
    summary: 'Exposed concrete frame and cantilevered slab superstructure currently under active formwork execution.',
    brief: 'Positioned along a sloping ridge overlooking the valley, the structural shell is engineered to carry wide column-free spans facing the western horizon. Our site team manages daily reinforcement checks, custom shuttering alignment, and waterproofing sequences before interior glazing begins.',
    materials: ['M35 Exposed Concrete', 'TMT Structural Steel', 'Phenolic Shuttering Ply', 'Crystalline Waterproofing'],
    deliverables: ['Civil Excavation & Plinth', 'Post-Tensioned Slabs', 'Weekly Site QA Audits', 'Envelope Readiness'],
  },
  {
    id: 'atrium-interior-fitout',
    index: '04',
    title: 'Atrium Villa Interior Fit-Out',
    category: 'construction',
    categoryLabel: 'Active Interior Work',
    status: 'In Progress · 72%',
    location: 'Gurugram Sector 42',
    year: '2026',
    areaSqFt: '4,850 sq ft',
    scope: 'Turnkey Interior Civil & Joinery',
    consultationType: 'Construction + Interiors Turnkey',
    image: IMAGES.interiorWork,
    aspect: 'standard',
    summary: 'Double-height interior transformation entering marble cladding, recessed linear ceiling, and fluted oak installation.',
    brief: 'Following structural framing and concealed electrical/HVAC rough-in, the Atrium Villa has moved into precision finish execution. Book-matched marble slabs are staged on site for vertical wall application while carpenters calibrate fluted oak tall units directly against laser-plumbed datum lines.',
    materials: ['Italian Statuario Marble', 'Fluted Natural Oak Veneer', 'Recessed Aluminum Lighting Channels', 'Skim Lime Plaster'],
    deliverables: ['False Ceiling & Cove Framing', 'Stone Dry-Lay Approvals', 'Bespoke Cabinetry Install', 'Lighting Commissioning'],
  },
  {
    id: 'courtyard-culinary-wing',
    index: '05',
    title: 'Garden Pivot Kitchen & Dining',
    category: 'interiors',
    categoryLabel: 'Interior Architecture',
    status: 'Completed 2025',
    location: 'Banjara Hills',
    year: '2025',
    areaSqFt: '1,450 sq ft',
    scope: 'Kitchen Architecture & Renovation',
    consultationType: 'Renovation & Remodel',
    image: IMAGES.kitchenDining,
    aspect: 'standard',
    summary: 'Monolithic honed granite island paired with smoked walnut fluted cabinetry opening directly to a lush courtyard.',
    brief: 'Replacing a closed-off service kitchen with an open architectural anchor, a full-height steel pivot door connects cooking and dining straight to the garden path. Integrated appliance panels vanish into vertical smoked walnut millwork while a linear bronze pendant grounds the dining zone.',
    materials: ['Honed Black Galaxy Granite', 'Smoked Walnut Veneer', 'Solid Ash Timber', 'Brushed Blackened Bronze'],
    deliverables: ['Space Reconfiguration', 'Pivot Glazing Fabrication', 'Integrated Appliance Millwork', 'Courtyard Integration'],
  },
  {
    id: 'calm-mineral-suite',
    index: '06',
    title: 'Mineral Limewash Master Suite',
    category: 'interiors',
    categoryLabel: 'Interior Architecture',
    status: 'Completed 2026',
    location: 'South Extension',
    year: '2026',
    areaSqFt: '920 sq ft',
    scope: 'Suite Interiors & Custom Lighting',
    consultationType: 'Full Interior Design',
    image: IMAGES.executiveSuite,
    aspect: 'wide',
    summary: 'Tactile mineral limewash walls, slatted oak headboard paneling, and concealed cove lighting in a calm retreat.',
    brief: 'Designed for visual rest and acoustic softness, every fixture sits flush or concealed within the ceiling plane. A continuous travertine bedside ledge spans out of full-height oak slats, framed by sheer linen drapery that filters daylight across muted cool-stone walls.',
    materials: ['Matte Mineral Limewash', 'Vertical Oak Slat Paneling', 'Honed Roman Travertine', 'Unbleached Belgian Linen'],
    deliverables: ['Acoustic Wall Treatment', 'Concealed Cove Illumination', 'Custom Bed & Side Ledges', 'Soft Furnishing Package'],
  },
];

export const ONGOING_SITES: OngoingSite[] = [
  {
    id: 'site-atrium',
    code: 'SITE 01',
    name: 'Atrium Villa — Interior Execution',
    location: 'Gurugram Sector 42',
    type: 'Turnkey Interior Fit-Out',
    areaSqFt: '4,850 sq ft',
    targetHandover: 'March 2027',
    overallProgress: 72,
    currentPhase: 'Millwork installation & marble cladding preparation',
    image: IMAGES.interiorWork,
    architectNote: 'All recessed aluminum ceiling tracks and HVAC slot diffusers are locked to datum. Fluted oak tall units are being fitted along the main wall while marble slabs await final dry-lay sign-off.',
    milestones: [
      { label: 'Masonry, Plaster & Concealed MEP', stage: 'Complete', percent: 100, note: 'Pressure-tested plumbing and conduit routing signed off.' },
      { label: 'Ceiling Grid & Lighting Channels', stage: 'Complete', percent: 100, note: 'Shadow-gap profiles and cove troughs primed.' },
      { label: 'Fluted Millwork & Marble Staging', stage: 'Active', percent: 68, note: 'On-site cabinetry alignment and book-match layout.' },
      { label: 'Final Paint, Fixtures & Handover', stage: 'Scheduled', percent: 12, note: 'Scheduled immediately after stone polishing completes.' },
    ],
  },
  {
    id: 'site-ridge',
    code: 'SITE 02',
    name: 'Ridge View — Building Construction',
    location: 'Lonavala Hills',
    type: 'New Ground-Up Residence',
    areaSqFt: '7,100 sq ft',
    targetHandover: 'October 2027',
    overallProgress: 58,
    currentPhase: 'Upper-level RCC slab formwork & structural concrete pour',
    image: IMAGES.constructionSite,
    architectNote: 'Ground and first-floor cantilevered concrete slabs achieved full 28-day curing strength. Scaffolding is aligned for the roof parapet pour, after which window glazing measurements begin.',
    milestones: [
      { label: 'Site Grading, Excavation & Plinth', stage: 'Complete', percent: 100, note: 'Soil compaction and retaining walls verified.' },
      { label: 'Ground & First-Level RCC Structure', stage: 'Complete', percent: 100, note: 'Cube-test results passed architectural spec.' },
      { label: 'Roof Cantilever & Shuttering', stage: 'Active', percent: 55, note: 'Steel reinforcement binding under final engineer check.' },
      { label: 'Glazing, Facade & Interior Rough-In', stage: 'Scheduled', percent: 0, note: 'Begins once structural de-shuttering concludes.' },
    ],
  },
  {
    id: 'site-monolith',
    code: 'SITE 03',
    name: 'Monolith Courtyard — Final Finishing',
    location: 'Indiranagar',
    type: 'Architecture & Interiors',
    areaSqFt: '6,200 sq ft',
    targetHandover: 'Completed 2025',
    overallProgress: 100,
    currentPhase: 'Delivered & occupied — post-handover documentation complete',
    image: IMAGES.buildingExterior,
    architectNote: 'Delivered on schedule with full facade lighting calibration, reflection pond filtration commissioning, and complete architectural as-built drawings handed to the client.',
    milestones: [
      { label: 'Structural Shell & Concrete Finish', stage: 'Complete', percent: 100, note: 'Board-formed texture sealed against monsoon humidity.' },
      { label: 'Timber Louvers & Glazing Envelope', stage: 'Complete', percent: 100, note: 'Teak screens treated and acoustically sealed.' },
      { label: 'Interior Stone, Lighting & Joinery', stage: 'Complete', percent: 100, note: 'Custom kitchens and wardrobes delivered turnkey.' },
      { label: 'Landscape & Final Client Snagging', stage: 'Complete', percent: 100, note: 'All 18 final walkthrough points closed.' },
    ],
  },
];

export const STUDIO_SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Architectural Design & Planning',
    summary: 'Site-responsive floor plans, structural elevations, sun-path studies, 3D massing models, and municipal drawing coordination before a single brick is laid.',
    typicalTimeline: '6–10 weeks',
  },
  {
    number: '02',
    title: 'Turnkey Building Construction',
    summary: 'Single-point civil execution covering excavation, RCC framing, waterproofing, masonry, MEP systems, and weekly photographic site audits managed directly by our engineers.',
    typicalTimeline: '10–18 months',
  },
  {
    number: '03',
    title: 'Interior Architecture & Millwork',
    summary: 'Material palettes, false ceiling geometry, architectural lighting plans, stone detailing, bespoke cabinetry, and on-site installation supervised down to 2mm shadow gaps.',
    typicalTimeline: '12–24 weeks',
  },
  {
    number: '04',
    title: 'Commercial & Hospitality Spaces',
    summary: 'End-to-end spatial identity and fast-track build execution for boutique offices, design studios, showrooms, and dining spaces tailored for high daily footfall.',
    typicalTimeline: '8–16 weeks',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    quote: 'Having Rajeev Ram and his team handle both civil construction and interiors removed every gap between drawing and reality. Our double-height living room finished within four days of the target handover.',
    author: 'Vikramaditya & Neha Kulkarni',
    role: 'Homeowners',
    project: 'Kora Courtyard Residence · 5,400 sq ft',
  },
  {
    id: 't2',
    quote: 'During active construction we received weekly structural updates and material mockups before every order was placed. That discipline saved weeks of rework and kept the budget completely transparent.',
    author: 'Arjun Malhotra',
    role: 'Managing Director, Malhotra Holdings',
    project: 'Monolith Cantilever House · 6,200 sq ft',
  },
];

export const PROJECT_TYPES = [
  'New Construction',
  'Full Interior Design',
  'Construction + Interiors Turnkey',
  'Renovation & Remodel',
  'Commercial Space',
];

export const CONSULTATION_MODES = [
  'Site Visit',
  'Studio Meeting',
  'Video Call',
];

export const TIME_SLOTS = [
  '10:00 AM',
  '11:30 AM',
  '2:00 PM',
  '4:00 PM',
  '5:30 PM',
];

export const BUDGET_RANGES = [
  'Under ₹25 Lakhs',
  '₹25L – ₹60 Lakhs',
  '₹60L – ₹1.2 Crore',
  '₹1.2 Cr – ₹2.5 Crore',
  'Above ₹2.5 Crore',
];
