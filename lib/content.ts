export const companyDetails = {
  legalName: "Northline Build Co. Sdn. Bhd.",
  tradingName: "Northline Build Co.",
  addressLines: [
    "Lot 12, Jalan Perindustrian 3",
    "Kawasan Perindustrian Bukit Rambai",
    "Melaka 75250",
    "Melaka",
  ],
  website: "northlinebuild.my",
  serviceArea: "Melaka, Negeri Sembilan, and Johor (Central & Southern Region)",
  projectCoverage: "12 representative entries across Malaysia and Taiwan",
  registration: "202401012345 (1234567-X)",
  hours: [
    { label: "Monday – Friday", value: "8:30 AM – 5:30 PM" },
    { label: "Saturday", value: "8:30 AM – 12:30 PM" },
    { label: "Sundays & public holidays", value: "Closed" },
  ],
  description:
    "Northline Build Co. is a Melaka-based construction firm specialising in civic, workplace, and waterfront structures. We manage site preparation, structural envelopes, and interior build-outs with a focus on clear scope, safety, and day-one readiness.",
} as const;

export const capabilities = [
  {
    title: "Site preparation",
    description:
      "Survey, access, temporary services, and protection of what stays.",
  },
  {
    title: "Structure and envelope",
    description: "Frame, slab, façade, and the details that keep water out.",
  },
  {
    title: "Interior build-out",
    description: "Partitions, services, finishes, and fixtures in a usable order.",
  },
  {
    title: "Inspection support",
    description:
      "Checklists, certificates, and snagging records gathered as work closes out.",
  },
] as const;

export const serviceOfferings = [
  {
    title: "Site preparation",
    description:
      "Survey, access planning, temporary services, and a sequenced start that respects the neighbours.",
  },
  {
    title: "Structure and envelope",
    description:
      "Frame, slab, façade, and weatherproofing coordinated as one continuous piece of work.",
  },
  {
    title: "Interior build-out",
    description:
      "Partitions, services, finishes, and fixtures delivered room by room with the client in the loop.",
  },
] as const;

export const processSteps = [
  {
    title: "Look",
    description:
      "Walk the site, read the drawings, and write down the constraints.",
  },
  {
    title: "Plan",
    description:
      "Agree scope, programme, access, and decision points in one document.",
  },
  {
    title: "Build",
    description: "Short work packages and visible progress records.",
  },
  {
    title: "Hand over",
    description:
      "Snagging, documentation, and a walkthrough that leaves nothing unexplained.",
  },
] as const;

export const briefPreparationCards = [
  {
    title: "Site facts",
    description:
      "Address, access hours, neighbouring uses, and any known ground, drainage, or utility limits.",
  },
  {
    title: "Scope edges",
    description:
      "What must stay, what can move, and which spaces need to work from day one.",
  },
  {
    title: "Decision points",
    description:
      "Who signs off on cost, design changes, and access before the programme moves.",
  },
  {
    title: "Handover target",
    description:
      "The finish standard, documents, and date that will make the handover feel complete.",
  },
] as const;

export const scopeDefinition = [
  {
    term: "Included work",
    description:
      "The packages Northline is responsible for, written against drawings and site conditions.",
  },
  {
    term: "Excluded work",
    description:
      "Interfaces that stay with the client, other contractors, or a later phase.",
  },
  {
    term: "Access and logistics",
    description:
      "Delivery routes, working hours, storage, protection, and neighbouring uses.",
  },
  {
    term: "Decision points",
    description:
      "The named approvals that release cost, design changes, and the next work package.",
  },
] as const;

export const stageOutputs = [
  {
    term: "Look",
    description:
      "Site notes, drawing register, access observations, and a list of constraints to confirm.",
  },
  {
    term: "Plan",
    description:
      "One scope document with programme, work packages, decision points, and exclusions.",
  },
  {
    term: "Build",
    description:
      "A short weekly record: finished, moving, blocked, next, and who decides.",
  },
  {
    term: "Hand over",
    description:
      "Snagging list, certificates, system guides, warranties, and a walkthrough record.",
  },
] as const;

export const decisionGates = [
  {
    title: "Scope released",
    description:
      "Drawings, exclusions, and site constraints agree before the first work package starts.",
  },
  {
    title: "Change approved",
    description:
      "Cost and programme effects are written down and signed before work changes.",
  },
  {
    title: "Package handed over",
    description:
      "The next trade accepts the completed work with its checks and records attached.",
  },
  {
    title: "Final close-out",
    description:
      "Snagging, documents, and the walkthrough are complete before the building is used.",
  },
] as const;

export const siteControls = [
  {
    term: "Access control",
    description:
      "Deliveries, pedestrians, and work areas are separated before plant moves in.",
  },
  {
    term: "Method statements",
    description:
      "The sequence, temporary works, and exclusions are written before the task starts.",
  },
  {
    term: "Toolbox talks",
    description:
      "The day’s work and its risks are discussed with the crew at the point of work.",
  },
  {
    term: "Reporting",
    description:
      "Near misses, incidents, and stopped work are recorded with the corrective action.",
  },
] as const;

export const preStartChecks = [
  {
    term: "Drawings",
    description: "Current revisions are on site and superseded copies are removed.",
  },
  {
    term: "Services",
    description: "Buried and overhead services are marked and confirmed before excavation.",
  },
  {
    term: "Temporary works",
    description: "Supports, edges, and openings are checked before the area is opened.",
  },
  {
    term: "Deliveries",
    description: "Routes, lifting plans, and storage areas are agreed with the neighbours.",
  },
] as const;

export const siteRecords = [
  {
    term: "Daily record",
    description: "Crew, plant, weather, and completed work in plain language.",
  },
  {
    term: "Check record",
    description: "Inspections, hold points, and who released the next step.",
  },
  {
    term: "Change record",
    description: "The instruction, reason, cost effect, and programme effect.",
  },
  {
    term: "Handover record",
    description: "Snagging, certificates, guides, warranties, and walkthrough notes.",
  },
] as const;

export const frequentlyAskedQuestions = [
  {
    question: "What kinds of buildings does Northline work on?",
    answer:
      "The demonstrated scope covers civic, workplace, and waterfront structures. The published project entries are representative scopes, not verified client histories.",
  },
  {
    question: "Where does the team work?",
    answer:
      "The supplied service area is Melaka, Negeri Sembilan, and Johor in the Central and Southern Region.",
  },
  {
    question: "Can Northline start from a rough brief?",
    answer:
      "Yes. The first record needs the site, the constraints, the decisions that cannot wait, and the standard expected at handover. A full drawing set is not required for the first conversation.",
  },
  {
    question: "What is included in a scope document?",
    answer:
      "Included work, excluded work, access and logistics, programme, work packages, decision points, and handover records.",
  },
  {
    question: "How is progress reported?",
    answer:
      "A short weekly note records what finished, what moved, what is blocked, what happens next, and who decides.",
  },
  {
    question: "How are changes handled?",
    answer:
      "A change is written down with its reason, cost effect, programme effect, and approval before the work changes.",
  },
  {
    question: "What happens at handover?",
    answer:
      "Snagging, certificates, system guides, warranties, and a walkthrough are gathered so the client is not left guessing how the building works.",
  },
  {
    question: "Are the photographs on this site from Northline projects?",
    answer:
      "No. They are licensed stand-in photographs used to demonstrate layout and visual hierarchy. Sources and creators are listed in the image credits file.",
  },
  {
    question: "How do I contact the company?",
    answer:
      "Verified phone and email details were not supplied, so none are published. The Contact page shows the owner-supplied company details and the exact information still needed before publication.",
  },
] as const;

export type ProjectCountry = "Malaysia" | "Taiwan";

type ProjectImage = {
  src: string;
  alt: string;
};

export type RepresentativeProject = {
  title: string;
  description: string;
  country: ProjectCountry;
  meta: string;
  image: ProjectImage;
};

type RepresentativeProjectInput = {
  title: string;
  description: string;
  country: ProjectCountry;
  imageIndex: number;
};

const projectImages: readonly ProjectImage[] = [
  {
    src: "/img/project-cranes.jpg",
    alt: "Cranes and excavations across an active site",
  },
  {
    src: "/img/project-modern.jpg",
    alt: "Concrete frame and safety netting on a building under construction",
  },
  {
    src: "/img/hero-site.jpg",
    alt: "Steel frame and scaffolding at a building construction site",
  },
  {
    src: "/img/hero-crane-sunset.jpg",
    alt: "A tower crane silhouetted against an evening sky",
  },
  {
    src: "/img/about-worker.jpg",
    alt: "Ironworkers erecting a steel frame on a construction site",
  },
  {
    src: "/img/project-waterfront-edge.jpg",
    alt: "Waterfront edge construction with retaining works",
  },
  {
    src: "/img/project-industrial.jpg",
    alt: "Industrial support building on an active site",
  },
  {
    src: "/img/project-workplace-envelope.jpg",
    alt: "Workplace envelope and façade installation",
  },
  {
    src: "/img/project-interior-buildout.jpg",
    alt: "Interior build-out with partitions and services",
  },
  {
    src: "/img/project-waterfront-interface.jpg",
    alt: "Waterfront interface and public realm",
  },
  {
    src: "/img/project-site-a.jpg",
    alt: "Construction site with crane and framing",
  },
  {
    src: "/img/project-site-b.jpg",
    alt: "Active building construction with scaffolding",
  },
];

function createRepresentativeProject(
  number: number,
  input: RepresentativeProjectInput,
): RepresentativeProject {
  const image = projectImages[input.imageIndex % projectImages.length];

  if (!image) {
    throw new Error(`Missing project image for representative entry ${number}`);
  }

  const sequence = String(number).padStart(2, "0");

  return {
    title: input.title,
    description: input.description,
    country: input.country,
    meta: `Representative scope ${sequence} · ${input.country} · Details pending`,
    image,
  };
}

export const representativeProjects: readonly RepresentativeProject[] = [
  createRepresentativeProject(1, {
    title: "Civic structure",
    description:
      "Structure and envelope for a public-facing building, written as checkable work packages.",
    country: "Malaysia",
    imageIndex: 0,
  }),
  createRepresentativeProject(2, {
    title: "Workplace fit-out",
    description:
      "Partitions, services, and finishes inside an existing frame, protected in stages.",
    country: "Malaysia",
    imageIndex: 1,
  }),
  createRepresentativeProject(3, {
    title: "Waterfront edge",
    description:
      "Retaining edges and public routes planned around tide, access, and exposure.",
    country: "Malaysia",
    imageIndex: 2,
  }),
  createRepresentativeProject(4, {
    title: "Community hall",
    description:
      "Shared internal spaces and clear access planned with the people who run the building.",
    country: "Malaysia",
    imageIndex: 3,
  }),
  createRepresentativeProject(5, {
    title: "Industrial support building",
    description:
      "Practical envelope and service routes drawn for day-one operations.",
    country: "Malaysia",
    imageIndex: 4,
  }),
  createRepresentativeProject(6, {
    title: "Site preparation package",
    description:
      "Survey, access, temporary services, and protection written before the first package.",
    country: "Malaysia",
    imageIndex: 5,
  }),
  createRepresentativeProject(7, {
    title: "Civic structure",
    description:
      "A comparable public-building scope shown in the same record format.",
    country: "Taiwan",
    imageIndex: 6,
  }),
  createRepresentativeProject(8, {
    title: "Workplace envelope",
    description:
      "Frame, façade, and weatherproofing coordinated as one continuous sequence.",
    country: "Taiwan",
    imageIndex: 7,
  }),
  createRepresentativeProject(9, {
    title: "Interior build-out",
    description:
      "Room-by-room delivery with decisions and handover points written down.",
    country: "Taiwan",
    imageIndex: 8,
  }),
  createRepresentativeProject(10, {
    title: "Waterfront interface",
    description:
      "Public-realm edges and exposure details treated as one scope.",
    country: "Taiwan",
    imageIndex: 9,
  }),
  createRepresentativeProject(11, {
    title: "Adaptive reuse",
    description:
      "New work inside an existing frame, sequenced around the fabric that stays.",
    country: "Taiwan",
    imageIndex: 10,
  }),
  createRepresentativeProject(12, {
    title: "Close-out package",
    description:
      "Snagging, documents, and the walkthrough record gathered as one final package.",
    country: "Taiwan",
    imageIndex: 1,
  }),
];

export const projectCountries: readonly ProjectCountry[] = ["Malaysia", "Taiwan"];

export const selectedProjects = representativeProjects.slice(0, 3);

export const malaysiaProjects = representativeProjects.filter(
  (project) => project.country === "Malaysia",
);

export const taiwanProjects = representativeProjects.filter(
  (project) => project.country === "Taiwan",
);

export const publicRoutes = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/process", label: "Process" },
  { href: "/safety", label: "Safety & Quality" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/faq", label: "FAQ" },
] as const;
