export interface RoomSpec {
  id: string;
  name: string;
  dimensions: string;
  areaSqFt: number;
  notes: string;
  x: number;
  y: number;
  w: number;
  h: number;
  fill?: string;
}

export interface SpecCategory {
  id: string;
  title: string;
  items: { label: string; detail: string }[];
}

export interface HomeModel {
  slug: "1-bed" | "2-bed" | "3-bed";
  series: string;
  name: string;
  bedrooms: number;
  bathrooms: number;
  stories: number;
  areaSqFt: number;
  verandaSqFt: number;
  footprint: string;
  windRating: string;
  containerFit: string;
  assemblyDays: string;
  supplyPortPriceUsd: number;
  assembledTurnkeyPriceUsd: number;
  tagline: string;
  description: string;
  idealFor: string[];
  highlights: string[];
  image: string;
  interiorImage: string;
  rooms: RoomSpec[];
  shippingManifest: { item: string; qty: string; spec: string }[];
  includedSpecs: SpecCategory[];
  faqs: { q: string; a: string }[];
}

export const HOME_MODELS: HomeModel[] = [
  {
    slug: "1-bed",
    series: "Compact Caribbean Series",
    name: "The Blue Mountain 520",
    bedrooms: 1,
    bathrooms: 1,
    stories: 1,
    areaSqFt: 520,
    verandaSqFt: 160,
    footprint: "26' × 20' + 8' Veranda",
    windRating: "160 mph (Cat 5 Engineered)",
    containerFit: "1 × 40ft High-Cube Container",
    assemblyDays: "7–10 Days Lock-Up",
    supplyPortPriceUsd: 38500,
    assembledTurnkeyPriceUsd: 62000,
    tagline:
      "A hurricane-resilient 1-bedroom modular villa engineered for fast island delivery and effortless tropical living.",
    description:
      "Designed for compact coastal or hillside plots across Jamaica, The Blue Mountain 520 pairs a galvanized light-gauge steel chassis with thermally insulated wall panels and a shaded teak veranda. Ideal as a starter residence, diaspora retreat, or high-yield short-term rental unit.",
    idealFor: [
      "Starter homeowners & couples",
      "Eco-resort & Airbnb guest villas",
      "Returning residents & backyard ADUs",
    ],
    highlights: [
      "1-bedroom, 1-bath open-concept floor plan",
      "520 sq ft conditioned living + 160 sq ft covered veranda",
      "Fits cleanly inside a single 40ft HQ shipping container",
      "Pre-wired for solar inverter & rainwater cistern tie-in",
    ],
    image: "/images/model-1bed.jpg",
    interiorImage: "/images/interior-living.jpg",
    rooms: [
      {
        id: "living-kitchen",
        name: "Living & Galley Kitchen",
        dimensions: "15' 6\" × 14' 0\"",
        areaSqFt: 217,
        notes: "Vaulted insulated ceiling, quartz counter, sliding glass to veranda.",
        x: 30,
        y: 30,
        w: 220,
        h: 195,
        fill: "#EAE5DA",
      },
      {
        id: "primary-bed",
        name: "Primary Bedroom",
        dimensions: "12' 6\" × 12' 0\"",
        areaSqFt: 150,
        notes: "Queen/King layout, cross-ventilation louvers, built-in wardrobe.",
        x: 255,
        y: 30,
        w: 165,
        h: 135,
        fill: "#F4F1EA",
      },
      {
        id: "bath-laundry",
        name: "Bathroom & Utility",
        dimensions: "8' 6\" × 9' 0\"",
        areaSqFt: 77,
        notes: "Walk-in rain shower, moisture-resistant board, stacked laundry nook.",
        x: 255,
        y: 170,
        w: 165,
        h: 85,
        fill: "#E2DDD1",
      },
      {
        id: "veranda",
        name: "Shaded Timber Veranda",
        dimensions: "26' 0\" × 8' 0\"",
        areaSqFt: 160,
        notes: "Hardwood decking, deep roof overhang for tropical rain & sun shade.",
        x: 30,
        y: 230,
        w: 220,
        h: 75,
        fill: "#DCE6D5",
      },
    ],
    shippingManifest: [
      { item: "Galvanized Cold-Formed Steel Frame Kit", qty: "1 Set", spec: "Pre-punched & numbered G550 steel" },
      { item: "Insulated Structural Wall & Roof Panels", qty: "34 Panels", spec: "R-22 Polyurethane core + marine coat" },
      { item: "Hurricane-Rated Glazing & Sliding Doors", qty: "5 Units", spec: "Low-E laminated impact glass" },
      { item: "Kitchen Cabinetry & Bath Fixture Pack", qty: "1 Crate", spec: "Moisture-sealed marine ply & matte hardware" },
      { item: "Fasteners, Seals & Engineering Stamp", qty: "1 Crate", spec: "316 stainless steel coastal hardware" },
    ],
    includedSpecs: [
      {
        id: "structure",
        title: "Structure & Steel Envelope",
        items: [
          { label: "Primary Framing", detail: "G550 galvanized light-gauge steel (termite & rot proof)" },
          { label: "Wind Uplift Rating", detail: "Engineered up to 160 mph (Category 5 compliant)" },
          { label: "Foundation Compatibility", detail: "Concrete pier footings or reinforced slab-on-grade" },
          { label: "Wall Insulation", detail: "High-density polyurethane core (keeps interiors cool)" },
        ],
      },
      {
        id: "windows",
        title: "Windows, Doors & Veranda",
        items: [
          { label: "Glazing", detail: "Powder-coated aluminum frames with double-glazed impact glass" },
          { label: "Ventilation", detail: "Integrated storm louvers for natural Caribbean trade-wind flow" },
          { label: "Outdoor Deck", detail: "Pressure-treated or tropical hardwood veranda kit included" },
        ],
      },
      {
        id: "interior",
        title: "Kitchen, Bath & Interior",
        items: [
          { label: "Kitchenette", detail: "Compact stone-look counter, stainless sink & soft-close cabinetry" },
          { label: "Bathroom", detail: "Frameless glass shower screen, water-saving toilet & vanity" },
          { label: "Flooring", detail: "Waterproof SPC architectural plank flooring throughout" },
        ],
      },
      {
        id: "mep",
        title: "Electrical, Solar & Maintenance",
        items: [
          { label: "Electrical Conduit", detail: "Pre-chased 110V/220V 50Hz Jamaica standard conduit" },
          { label: "Solar Readiness", detail: "Standing-seam roof clamps ready for 3kW–5kW solar array" },
          { label: "Warranty & Care", detail: "10-year structural frame warranty + annual coastal check option" },
        ],
      },
    ],
    faqs: [
      {
        q: "Does the 1-Bed kit fit in a single shipping container?",
        a: "Yes. All structural steel, insulated panels, windows, roofing, and interior finishes pack cleanly into one 40ft High-Cube container shipped directly to Kingston or Montego Bay port.",
      },
      {
        q: "What foundation is required before assembly?",
        a: "We provide stamped pier or slab foundation drawings immediately after order confirmation so a local mason or our partner crew can prepare the pad prior to port arrival.",
      },
      {
        q: "Can I use Supply-Only and assemble with my own builder?",
        a: "Yes. Every Supply-to-Port kit ships with numbered framing diagrams, assembly manuals, and remote engineering support—or you can add our Jamaica on-site erection crew.",
      },
    ],
  },
  {
    slug: "2-bed",
    series: "Island Residence Series",
    name: "The Ocho Rios 920",
    bedrooms: 2,
    bathrooms: 2,
    stories: 1,
    areaSqFt: 920,
    verandaSqFt: 240,
    footprint: "38' × 26' L-Plan",
    windRating: "160 mph (Cat 5 Engineered)",
    containerFit: "1 × 40ft HC + 1 × 20ft Container",
    assemblyDays: "12–16 Days Lock-Up",
    supplyPortPriceUsd: 64500,
    assembledTurnkeyPriceUsd: 98000,
    tagline:
      "A bright L-shaped 2-bedroom, 2-bath modern pre-fab home built for Jamaican families and returning diaspora.",
    description:
      "Our flagship two-bedroom layout separates the social living pavilion from two private en-suite bedrooms via a sunlit glass corridor. Wide L-shaped verandas protect the interior from midday sun while framing tropical garden views.",
    idealFor: [
      "Growing families across all 14 parishes",
      "Diaspora families building a permanent Jamaica base",
      "Dual-suite boutique vacation rentals",
    ],
    highlights: [
      "2 private bedrooms & 2 full modern bathrooms",
      "920 sq ft interior + 240 sq ft wrap-around veranda",
      "L-shaped footprint creates a sheltered courtyard breeze",
      "Full U-shaped modern kitchen with breakfast island",
    ],
    image: "/images/model-2bed.jpg",
    interiorImage: "/images/framer-interior-movein.jpg",
    rooms: [
      {
        id: "great-room",
        name: "Open Great Room & Island Kitchen",
        dimensions: "21' 0\" × 16' 0\"",
        areaSqFt: 336,
        notes: "Generous island kitchen, dining space, and 10ft corner glass sliders.",
        x: 30,
        y: 30,
        w: 230,
        h: 170,
        fill: "#EAE5DA",
      },
      {
        id: "suite-1",
        name: "Primary Suite + En-Suite",
        dimensions: "14' 0\" × 13' 6\"",
        areaSqFt: 215,
        notes: "Private veranda access, walk-in closet, dual-fixture bath.",
        x: 265,
        y: 30,
        w: 165,
        h: 130,
        fill: "#F4F1EA",
      },
      {
        id: "suite-2",
        name: "Bedroom 2 + Guest Bath",
        dimensions: "13' 0\" × 12' 0\"",
        areaSqFt: 195,
        notes: "Separated wing for guests or family, full adjacent bathroom.",
        x: 265,
        y: 165,
        w: 165,
        h: 130,
        fill: "#E2DDD1",
      },
      {
        id: "wrap-veranda",
        name: "Covered L-Veranda",
        dimensions: "30' 0\" × 8' 0\"",
        areaSqFt: 240,
        notes: "Wrap-around shaded dining deck with exterior recessed LED soffits.",
        x: 30,
        y: 205,
        w: 230,
        h: 90,
        fill: "#DCE6D5",
      },
    ],
    shippingManifest: [
      { item: "G550 Galvanized Steel Portal & Wall System", qty: "1 Full Set", spec: "CNC-labeled modular cassettes" },
      { item: "Insulated Roof & Acoustic Partition Panels", qty: "58 Panels", spec: "Thermal + sound-damped core" },
      { item: "Coastal Impact Window & Slider Package", qty: "9 Units", spec: "Marine anodized dark charcoal frames" },
      { item: "Full Island Kitchen & Twin Bath Fit-Out", qty: "2 Crates", spec: "Quartz tops, porcelain basins, matte taps" },
      { item: "Standing Seam Roof & Gutters", qty: "1 Bundle", spec: "Rainwater-harvesting ready profile" },
    ],
    includedSpecs: [
      {
        id: "structure",
        title: "Structure & Steel Envelope",
        items: [
          { label: "Framing", detail: "Precision FRAMECAD-style cold-formed galvanized steel" },
          { label: "Climate Defense", detail: "160 mph hurricane uplift anchors & seismic bracing" },
          { label: "Roofing", detail: "24-gauge standing-seam metal roof with radiant heat barrier" },
        ],
      },
      {
        id: "windows",
        title: "Windows, Doors & Veranda",
        items: [
          { label: "Glass Sliders", detail: "Heavy-duty multi-point lock hurricane sliding glass doors" },
          { label: "Shading", detail: "4ft deep architectural eaves + cedar-look soffit cladding" },
          { label: "Screens", detail: "Removable fine-mesh tropical insect screens included" },
        ],
      },
      {
        id: "interior",
        title: "Kitchen, Bath & Interior",
        items: [
          { label: "Kitchen", detail: "Full modular cabinetry, stone island & pantry tower" },
          { label: "Bathrooms", detail: "2 complete baths with tiled wet zones & extractor fans" },
          { label: "Ceiling Height", detail: "9ft 6in sloped ceilings for enhanced airflow" },
        ],
      },
      {
        id: "mep",
        title: "Electrical, Solar & Maintenance",
        items: [
          { label: "A/C Ready", detail: "Pre-sleeved mini-split inverter routes in living & both bedrooms" },
          { label: "Solar & Water", detail: "Includes gutter downspouts sized for 1,000-gal tank tie-in" },
          { label: "Warranty & Care", detail: "10-year structural warranty + optional 6-month service checks" },
        ],
      },
    ],
    faqs: [
      {
        q: "How long does on-site assembly take for the 2-Bed model?",
        a: "Once your foundation pad has cured and the containers clear port, our erection crew typically achieves structural lock-up in 12–16 working days, with full interior handover in 4–6 weeks.",
      },
      {
        q: "Can we flip or mirror the L-shape layout for our lot?",
        a: "Yes. At zero extra architectural cost, we can mirror the plan left-to-right so the veranda faces your preferred breeze, ocean, or mountain view.",
      },
    ],
  },
  {
    slug: "3-bed",
    series: "Twin-Pavilion Family Series",
    name: "The Negril 1340",
    bedrooms: 3,
    bathrooms: 2.5,
    stories: 1,
    areaSqFt: 1340,
    verandaSqFt: 360,
    footprint: "48' × 32' Twin Pavilion",
    windRating: "165 mph (Cat 5+ Coastal Spec)",
    containerFit: "2 × 40ft High-Cube Containers",
    assemblyDays: "18–22 Days Lock-Up",
    supplyPortPriceUsd: 92000,
    assembledTurnkeyPriceUsd: 139000,
    tagline:
      "A spacious 3-bedroom, 2.5-bath family residence connecting two sleek pavilions with a breezy Caribbean breezeway.",
    description:
      "The Negril 1340 brings resort-grade architecture within reach of everyday Jamaican budgets. Twin steel-framed pavilions house a central entertaining core on one wing and three quiet bedrooms on the other, bridged by a covered outdoor dining veranda.",
    idealFor: [
      "Multi-generational & growing families",
      "Executive coastal homes & hillside estates",
      "Investors building turnkey multi-bedroom villas",
    ],
    highlights: [
      "3 spacious bedrooms + 2.5 bathrooms + laundry room",
      "1,340 sq ft conditioned area + 360 sq ft breezeway & deck",
      "Coastal marine-grade corrosion protection as standard",
      "Dedicated dining, lounge & outdoor entertaining zone",
    ],
    image: "/images/model-3bed.jpg",
    interiorImage: "/images/modora-wide-interior.jpg",
    rooms: [
      {
        id: "pavilion-living",
        name: "Social Pavilion (Living, Dining & Kitchen)",
        dimensions: "26' 0\" × 18' 0\"",
        areaSqFt: 468,
        notes: "Expansive open-plan entertaining core with island bar & half bath.",
        x: 25,
        y: 30,
        w: 205,
        h: 185,
        fill: "#EAE5DA",
      },
      {
        id: "breezeway",
        name: "Central Covered Breezeway",
        dimensions: "18' 0\" × 20' 0\"",
        areaSqFt: 360,
        notes: "Signature shaded outdoor lounge & dining pavilion bridging both wings.",
        x: 25,
        y: 220,
        w: 205,
        h: 85,
        fill: "#DCE6D5",
      },
      {
        id: "master-wing",
        name: "Primary Suite & Dual-Vanity Bath",
        dimensions: "16' 0\" × 15' 0\"",
        areaSqFt: 240,
        notes: "Walk-in robe, dual-sink en-suite, private patio sliders.",
        x: 235,
        y: 30,
        w: 195,
        h: 105,
        fill: "#F4F1EA",
      },
      {
        id: "bed-2-3",
        name: "Bedrooms 2 & 3 + Shared Full Bath",
        dimensions: "22' 0\" × 14' 0\"",
        areaSqFt: 308,
        notes: "Two full-size bedrooms separated by acoustic insulated walls & bath.",
        x: 235,
        y: 140,
        w: 195,
        h: 110,
        fill: "#E2DDD1",
      },
      {
        id: "laundry-mud",
        name: "Laundry & Solar Utility Bay",
        dimensions: "11' 0\" × 8' 0\"",
        areaSqFt: 88,
        notes: "Dedicated inverter/battery wall, linen storage & side yard entry.",
        x: 235,
        y: 255,
        w: 195,
        h: 50,
        fill: "#D8D3C6",
      },
    ],
    shippingManifest: [
      { item: "Dual-Pavilion G550 Galvanized Steel Kit", qty: "1 Complete", spec: "Coastal epoxy-primed anchor bolts" },
      { item: "Insulated Structural Wall & Roof System", qty: "82 Panels", spec: "R-24 thermal + Class-A fire core" },
      { item: "Impact Glass Sliders & Louver Windows", qty: "14 Units", spec: "Cat-5 hurricane glazed openings" },
      { item: "Chef Island Kitchen & 2.5 Bath Suites", qty: "3 Crates", spec: "Soft-close cabinetry & stone counters" },
      { item: "Breezeway Hardwood Deck & Pergola Kit", qty: "1 Bundle", spec: "Pre-cut tropical timber & stainless screws" },
    ],
    includedSpecs: [
      {
        id: "structure",
        title: "Structure & Steel Envelope",
        items: [
          { label: "Coastal Spec", detail: "Enhanced zinc-magnesium coating for oceanfront lots" },
          { label: "Wind Rating", detail: "Tested to 165 mph coastal uplift & lateral shear" },
          { label: "Acoustic Comfort", detail: "Rockwool-lined interior partitions between wings" },
        ],
      },
      {
        id: "windows",
        title: "Windows, Doors & Veranda",
        items: [
          { label: "Indoor-Outdoor Flow", detail: "12ft wide stackable patio doors into the central breezeway" },
          { label: "Daylighting", detail: "Clerestory transom windows for bright, low-energy interiors" },
        ],
      },
      {
        id: "interior",
        title: "Kitchen, Bath & Interior",
        items: [
          { label: "Kitchen", detail: "9ft entertaining island, full pantry & appliance housings" },
          { label: "Bathrooms", detail: "2 full tiled wet-room baths + guest powder room" },
          { label: "Storage", detail: "Built-in floor-to-ceiling wardrobes in all 3 bedrooms" },
        ],
      },
      {
        id: "mep",
        title: "Electrical, Solar & Maintenance",
        items: [
          { label: "Hybrid Solar Prep", detail: "Dedicated utility bay wired for 8kW solar + battery backup" },
          { label: "Rainwater Integration", detail: "Dual-roof gutter convergence for 2,500-gal storage" },
          { label: "Warranty & Care", detail: "10-year structural warranty + scheduled maintenance plans" },
        ],
      },
    ],
    faqs: [
      {
        q: "Can The Negril 1340 be shipped to Montego Bay instead of Kingston?",
        a: "Yes. Both 40ft High-Cube containers can be routed to either Kingston Freeport Terminal or Port of Montego Bay depending on which parish your site is located in.",
      },
      {
        q: "Is it possible to expand or add a garage/carport later?",
        a: "Absolutely. Because the steel portal system is modular, a covered carport or fourth studio module can be bolted onto the utility bay later with minimal disruption.",
      },
    ],
  },
];

export function getHomeBySlug(slug: string): HomeModel | undefined {
  return HOME_MODELS.find((m) => m.slug === slug);
}
