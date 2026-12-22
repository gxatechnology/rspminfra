export type GalleryCategory = "all" | "residential" | "commercial" | "infrastructure" | "construction-sites";

export interface GalleryImage {
  id: string;
  title: string;
  category: GalleryCategory;
  categoryDisplay: string;
  imageUrl: string;
  caption: string;
  isIllustrative: boolean;
}

export const galleryCategories = [
  { id: "all", label: "All Photographs" },
  { id: "residential", label: "Residential" },
  { id: "commercial", label: "Commercial" },
  { id: "infrastructure", label: "Infrastructure" },
  { id: "construction-sites", label: "Construction Sites" }
] as const;

/**
 * Representative Indian & Mumbai architectural and construction visuals.
 * Marked as illustrative until verified RSPM site photography is published.
 */
export const galleryImagesData: GalleryImage[] = [
  {
    id: "gal-1",
    title: "Mumbai & Thane Urban Residential Complex",
    category: "residential",
    categoryDisplay: "Residential",
    imageUrl: "/assets/images/residential.jpg",
    caption: "Modern multi-storey residential apartment development with sandstone facade, glass balconies, and landscaped podium courtyard.",
    isIllustrative: true
  },
  {
    id: "gal-2",
    title: "BKC Corporate Commercial Tower, Mumbai",
    category: "commercial",
    categoryDisplay: "Commercial",
    imageUrl: "/assets/images/commercial.jpg",
    caption: "Contemporary corporate office facade in Bandra-Kurla Complex combining granite masonry and structural glass glazing.",
    isIllustrative: true
  },
  {
    id: "gal-3",
    title: "Elevated Urban Flyover & Road Infrastructure, Mumbai",
    category: "infrastructure",
    categoryDisplay: "Infrastructure",
    imageUrl: "/assets/images/infrastructure.jpg",
    caption: "Heavy civil engineering and elevated concrete carriageway servicing Mumbai's commercial district.",
    isIllustrative: true
  },
  {
    id: "gal-4",
    title: "Multi-Level RCC & Structural Steel Framework",
    category: "construction-sites",
    categoryDisplay: "Construction Sites",
    imageUrl: "/assets/images/structural.jpg",
    caption: "Post-tensioned concrete floor slabs and cellular structural steel framing during multi-storey execution.",
    isIllustrative: true
  },
  {
    id: "gal-5",
    title: "Mumbai High-Rise Residential Facade",
    category: "residential",
    categoryDisplay: "Residential",
    imageUrl: "/assets/images/gallery_villa.jpg",
    caption: "High-density urban residential tower design showcasing vertical ventilation shafts and balcony protection.",
    isIllustrative: true
  },
  {
    id: "gal-6",
    title: "Coastal Infrastructure & Urban Skyline, Mumbai",
    category: "infrastructure",
    categoryDisplay: "Infrastructure",
    imageUrl: "/assets/images/who_we_are_civil.jpg",
    caption: "Large-scale coastal transport infrastructure connecting Mumbai's western suburbs and commercial hubs.",
    isIllustrative: true
  },
  {
    id: "gal-7",
    title: "Commercial & Transit Plaza Interior Concourse",
    category: "commercial",
    categoryDisplay: "Commercial",
    imageUrl: "/assets/images/gallery_retail.jpg",
    caption: "High-traffic granite and stone interior concourse with stainless-steel balustrades and linear architectural lighting.",
    isIllustrative: true
  },
  {
    id: "gal-8",
    title: "On-Site Project Engineering & Coordination",
    category: "construction-sites",
    categoryDisplay: "Construction Sites",
    imageUrl: "/assets/images/coordination.jpg",
    caption: "Civil engineers and project supervisors reviewing structural blueprints and site milestones on an active Indian RCC build.",
    isIllustrative: true
  },
  {
    id: "gal-9",
    title: "Contemporary Facade Upgrade & Cladding",
    category: "construction-sites",
    categoryDisplay: "Construction Sites",
    imageUrl: "/assets/images/renovation.jpg",
    caption: "Precision stone cladding and architectural glass modernization during building redevelopment.",
    isIllustrative: true
  },
  {
    id: "gal-10",
    title: "Reinforced Concrete Rebar Lattice Assembly",
    category: "construction-sites",
    categoryDisplay: "Construction Sites",
    imageUrl: "/assets/images/civil_construction.jpg",
    caption: "Structural steel reinforcement tying and foundational slab preparation adhering to site safety gear standards.",
    isIllustrative: true
  }
];
