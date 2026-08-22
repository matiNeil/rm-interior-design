// Brand content for RM Interior Design (trading name of the client business
// behind this project — discovery form on file with ForgeStackX).
// Swap placeholders (address, phone, WhatsApp number, business email domain,
// brand colours) once the client confirms them.

export const brand = {
  name: "RM Interior Design",
  shortName: "RM Interiors",
  founder: "Ruth Mahachi",
  tagline: "Interiors, considered. Beautifully.",
  subline:
    "A luxury interior design studio where creativity meets refined living — we blend creativity, functionality and refined aesthetics to transform interiors into beautiful experiences that reflect our clients' lifestyle.",
  differentiator:
    "We don't just design spaces — we define how they feel.",
  location: "Harare, Zimbabwe",
  regionsServed: "Harare & Zimbabwe wide, plus remote and international projects",
  phone: "+263 71 967 9440",
  whatsapp: "263719679440",
  email: "info@rminteriordesigns.co.zw",
  instagram: "@rm_interior_design_firm",
  instagramUrl:
    "https://www.instagram.com/rm_interior_design_firm?igsh=ZXQ4enJ2azE2MWxk&utm_source=qr",
  facebookUrl: "https://facebook.com/rminteriordesign",
  address: "Harare, Zimbabwe",
};

export const services = [
  {
    slug: "interior-design-consultation",
    name: "Interior Design Consultation",
    description:
      "An in-depth conversation about your space, lifestyle and vision — the starting point for every project.",
  },
  {
    slug: "space-planning",
    name: "Space Planning",
    description:
      "Layout and spatial strategy that resolves how a room is used before a single finish is chosen.",
  },
  {
    slug: "3d-visualization",
    name: "3D Visualisation & Rendering",
    description:
      "Photorealistic renders so you can see and approve your space before anything is built.",
  },
  {
    slug: "interior-styling",
    name: "Interior Styling",
    description:
      "The finishing layer — art, objects and textiles that make a space feel complete and undeniably yours.",
  },
  {
    slug: "color-material-selection",
    name: "Colour & Material Selection",
    description:
      "Considered palettes and finishes chosen to work together across every surface and material.",
  },
  {
    slug: "furniture-decor",
    name: "Furniture & Decor Selection",
    description:
      "Sourcing and specifying furniture and decor pieces that fit each space precisely, in scale and character.",
  },
  {
    slug: "residential-interior-design",
    name: "Residential Interior Design",
    description:
      "Full-service design for homes, from concept through to final styling, tailored to how you live.",
  },
];

// The subset called out as "key services" in the client's brief — used for
// shorter homepage teasers.
export const keyServiceSlugs = [
  "residential-interior-design",
  "3d-visualization",
  "space-planning",
  "interior-styling",
];

export const process = [
  {
    step: "01",
    title: "Consultation",
    description:
      "We start with a conversation about how you live and want to feel in the space.",
  },
  {
    step: "02",
    title: "Concept & Design",
    description:
      "A considered design direction — mood, materials and spatial planning tailored to the brief.",
  },
  {
    step: "03",
    title: "3D Visualisation",
    description:
      "Photorealistic renders so you can see and approve the space before anything is built.",
  },
  {
    step: "04",
    title: "Material Selection",
    description:
      "Finishes, fabrics and furnishings sourced and specified down to the last detail.",
  },
  {
    step: "05",
    title: "Project Execution",
    description:
      "On-site coordination to bring the design to life on schedule and on budget.",
  },
  {
    step: "06",
    title: "Final Styling",
    description:
      "The finishing layer — art, objects and styling that make the space feel complete.",
  },
];

export type Project = {
  slug: string;
  name: string;
  location: string;
  type: string;
  year: string;
  concept: string;
  materials: string[];
  cover: string;
  gallery: string[];
};

export const projects: Project[] = [
  {
    slug: "borrowdale-residence",
    name: "Borrowdale Residence",
    location: "Borrowdale, Harare",
    type: "Residential",
    year: "2025",
    concept:
      "A warm, minimal renovation for a family home that opens the ground floor to light, built around natural stone, oak and hand-plastered walls.",
    materials: ["White oak", "Limewash plaster", "Travertine", "Brushed brass"],
    cover: "/interior-living-01.jpg",
    gallery: [
      "/interior-living-01.jpg",
      "/interior-kitchen-02.jpg",
      "/interior-kitchen-04.jpg",
      "/interior-living-03.jpg",
    ],
  },
  {
    slug: "glen-lorne-family-home",
    name: "Glen Lorne Family Home",
    location: "Glen Lorne, Harare",
    type: "Residential",
    year: "2024",
    concept:
      "A full reimagining of a family home, prioritising natural light and garden views with a restrained palette of stone, boucle and warm metals.",
    materials: ["Calacatta marble", "Boucle", "Smoked oak", "Antique brass"],
    cover: "/interior-living-03.jpg",
    gallery: [
      "/interior-living-03.jpg",
      "/interior-kitchen-01.jpg",
      "/interior-living-02.jpg",
      "/interior-kitchen-03.jpg",
    ],
  },
  {
    slug: "highlands-apartment",
    name: "Highlands Apartment",
    location: "Highlands, Harare",
    type: "Residential",
    year: "2024",
    concept:
      "A considered refresh of an apartment interior, using texture and warm materials to make a compact footprint feel generous and calm.",
    materials: ["Oak veneer", "Venetian plaster", "Woven jute", "Powder-coated steel"],
    cover: "/interior-living-02.jpg",
    gallery: [
      "/interior-living-02.jpg",
      "/interior-kitchen-04.jpg",
      "/interior-kitchen-01.jpg",
      "/interior-living-01.jpg",
    ],
  },
  {
    slug: "mount-pleasant-home",
    name: "Mount Pleasant Home",
    location: "Mount Pleasant, Harare",
    type: "Residential",
    year: "2023",
    concept:
      "A bedroom and living suite renovation built around soft, tactile materials and a muted, restful colour palette.",
    materials: ["Limewash", "Raw linen", "French oak", "Aged brass"],
    cover: "/interior-kitchen-03.jpg",
    gallery: [
      "/interior-kitchen-03.jpg",
      "/interior-living-01.jpg",
      "/interior-kitchen-02.jpg",
      "/interior-living-03.jpg",
    ],
  },
  {
    slug: "avondale-kitchen",
    name: "Avondale Kitchen & Living",
    location: "Avondale, Harare",
    type: "Residential",
    year: "2023",
    concept:
      "An open-plan kitchen and living renovation designed around natural light, durable stone surfaces and warm timber joinery.",
    materials: ["Reclaimed teak", "Terracotta tile", "Brushed brass", "Linen"],
    cover: "/interior-kitchen-01.jpg",
    gallery: [
      "/interior-kitchen-01.jpg",
      "/interior-kitchen-02.jpg",
      "/interior-kitchen-04.jpg",
      "/interior-kitchen-03.jpg",
    ],
  },
  {
    slug: "victoria-falls-retreat",
    name: "Victoria Falls Retreat",
    location: "Victoria Falls, Zimbabwe",
    type: "Residential",
    year: "2022",
    concept:
      "A remote-managed holiday home project designed around the surrounding bushveld, with a muted, tactile palette suited to the setting.",
    materials: ["Rattan", "White oak", "Limewash plaster", "Stone"],
    cover: "/interior-kitchen-04.jpg",
    gallery: [
      "/interior-kitchen-04.jpg",
      "/interior-living-02.jpg",
      "/interior-kitchen-01.jpg",
      "/interior-living-01.jpg",
    ],
  },
];

export type Review = {
  quote: string;
  name: string;
  project: string;
  rating: number;
};

export const reviews: Review[] = [
  {
    quote:
      "Ruth understood the brief better than we could articulate it ourselves. Every decision felt considered, not decorative.",
    name: "Tendai M.",
    project: "Borrowdale Residence",
    rating: 5,
  },
  {
    quote:
      "The process was seamless from concept to install. What impressed us most was how calm they kept a genuinely complex renovation.",
    name: "Farai & N. Chikwava",
    project: "Glen Lorne Family Home",
    rating: 5,
  },
  {
    quote:
      "We managed the whole project remotely and still felt fully involved at every stage. The 3D renders made all the difference.",
    name: "Rutendo S.",
    project: "Victoria Falls Retreat",
    rating: 5,
  },
  {
    quote:
      "A small apartment that finally feels intentional. The material choices completely changed how the space reads.",
    name: "Kudzai P.",
    project: "Highlands Apartment",
    rating: 5,
  },
];

// Kept as an alias so any earlier references still resolve; prefer `reviews`.
export const testimonials = reviews;

export const values = [
  {
    title: "Considered, not decorative",
    description:
      "Every material and layout decision is made in service of how the space will actually be used.",
  },
  {
    title: "We define how it feels",
    description:
      "We don't just design spaces — we give each one character, purpose and identity.",
  },
  {
    title: "Detail-obsessed",
    description:
      "From joinery tolerances to switch-plate finishes, the small decisions are where the quality shows.",
  },
  {
    title: "Honest process",
    description:
      "Clear timelines, transparent budgets and direct communication from first sketch to final styling.",
  },
];
