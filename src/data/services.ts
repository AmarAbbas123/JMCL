export interface CoreService {
  slug: string;
  href: string;
  number: string;
  title: string;
  shortTitle: string;
  summary: string;
  highlights: string[];
  image: string;
  ctaLabel: string;
}

export const CORE_SERVICES: CoreService[] = [
  {
    slug: "supply-to-port",
    href: "/services/supply-to-port",
    number: "01",
    title: "Supply Pre-Fabricated Home Kits to Jamaica Port",
    shortTitle: "Supply to Port",
    summary:
      "We coordinate precision manufacturing, containerized flat-packing, marine insurance, and ocean freight delivery directly to Kingston or Montego Bay port in 1, 2, or 3-bedroom configurations.",
    highlights: [
      "1-Bed, 2-Bed & 3-Bed ready-to-ship steel kits",
      "Numbered parts, CAD plans & assembly manual included",
      "Port delivery to Kingston Freeport or Montego Bay",
      "Transparent CIF pricing with customs pack documentation",
    ],
    image: "/images/service-port.jpg",
    ctaLabel: "Explore Port Kit Supply",
  },
  {
    slug: "assemble-on-site",
    href: "/services/assemble-on-site",
    number: "02",
    title: "Assemble Pre-Fabricated Kits On Site",
    shortTitle: "Assemble On-Site",
    summary:
      "Once your kit clears port, our experienced Jamaican build teams handle port haulage, foundation coordination, structural erection, roof lock-up, utilities, and ongoing maintenance.",
    highlights: [
      "Islandwide coverage across all 14 parishes",
      "Structural lock-up in 7–22 days depending on model",
      "Full electrical, plumbing, solar & finishing options",
      "Post-handover hurricane & coastal maintenance plans",
    ],
    image: "/images/framer-crane-sunset.jpg",
    ctaLabel: "Explore On-Site Assembly",
  },
  {
    slug: "bespoke-design",
    href: "/services/bespoke-design",
    number: "03",
    title: "Bespoke Design Service",
    shortTitle: "Bespoke Design",
    summary:
      "Your land and lifestyle are unique. Our end-to-end Design, Build, Ship & Assemble studio tailors custom floor plans, hillside foundations, multi-unit developments, and signature finishes.",
    highlights: [
      "Custom floor plans for sloped or narrow lots",
      "Full Design / Build / Ship / Assemble management",
      "Personalized cladding, roof, glazing & kitchen finishes",
      "Ideal for eco-resorts, duplexes & custom residences",
    ],
    image: "/images/framer-blueprint-model.jpg",
    ctaLabel: "Start a Bespoke Design",
  },
];

export interface TeamMember {
  name: string;
  role: string;
  location: string;
  bio: string;
  image: string;
}

export const LEADERSHIP_TEAM: TeamMember[] = [
  {
    name: "Devon Campbell",
    role: "Founder & Managing Director",
    location: "Kingston, Jamaica",
    bio: "Leads land-to-key delivery strategy, connecting international factory precision with practical Jamaican homeownership.",
    image: "/images/team-1.jpg",
  },
  {
    name: "Simone Reid, RIBA",
    role: "Lead Modular Architect",
    location: "Kingston & London",
    bio: "Specializes in passive tropical cooling, cross-ventilation breezeways, and adaptable 1-to-3 bedroom floor plans.",
    image: "/images/team-2.jpg",
  },
  {
    name: "Marcus Bennett, PE",
    role: "Head of Structural Engineering",
    location: "Montego Bay, Jamaica",
    bio: "Oversees G550 cold-formed steel engineering, Category 5 wind-uplift certification, and hillside pier foundations.",
    image: "/images/team-3.jpg",
  },
  {
    name: "Keisha Brown",
    role: "Port Logistics & Customs Lead",
    location: "Kingston Freeport",
    bio: "Coordinates container loading schedules, bills of lading, marine transit, and smooth port clearance across Jamaica.",
    image: "/images/team-4.jpg",
  },
  {
    name: "Andre Thompson",
    role: "On-Site Erection Director",
    location: "Ocho Rios, St. Ann",
    bio: "Directs local crane, framing, and MEP finishing crews across all 14 parishes with strict lock-up timelines.",
    image: "/images/team-5.jpg",
  },
  {
    name: "Nadia Chen",
    role: "Bespoke Interiors & Maintenance",
    location: "Mandeville, Jamaica",
    bio: "Curates coastal-durable cabinetry, solar-ready specifications, and annual preventative maintenance care.",
    image: "/images/team-6.jpg",
  },
];

export const ENGINEERING_PILLARS = [
  {
    title: "Cat-5 Hurricane Engineered",
    description:
      "Galvanized cold-formed steel portal frames and impact-rated glazing engineered up to 165 mph wind uplift.",
  },
  {
    title: "Termite & Rot Proof",
    description:
      "Zero structural timber framing exposed to ground moisture—eliminating termites, mold, and dry rot.",
  },
  {
    title: "3× Faster Than Concrete Block",
    description:
      "Factory-punched kits arrive ready to bolt together, slashing months of weather delays and labor overruns.",
  },
  {
    title: "Cooler Tropical Interiors",
    description:
      "High-R insulated wall & roof panels paired with deep shaded verandas drop indoor cooling demand.",
  },
  {
    title: "Solar & Rainwater Ready",
    description:
      "Standing-seam roofs and pre-sleeved conduits make off-grid solar and cistern hookups seamless.",
  },
  {
    title: "Built-In Maintenance Care",
    description:
      "Beyond handover, our Jamaican technical team offers annual roof, fastener, and coastal seal inspections.",
  },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Choose Kit or Bespoke Brief",
    detail:
      "Select a 1-Bed, 2-Bed, or 3-Bed model—or share your lot dimensions and goals with our bespoke design team.",
  },
  {
    step: "02",
    title: "Precision Factory Production",
    detail:
      "Your steel chassis, insulated panels, and fixtures are CNC-fabricated, labeled, and quality-checked before crating.",
  },
  {
    step: "03",
    title: "Ocean Freight to Jamaica Port",
    detail:
      "We ship directly to Kingston or Montego Bay port with full manifest, engineering stamps, and clearing paperwork.",
  },
  {
    step: "04",
    title: "On-Site Assembly & Ongoing Care",
    detail:
      "Your local builder or our islandwide erection crew bolts, locks up, and finishes your home—backed by long-term maintenance.",
  },
];
