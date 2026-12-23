export type GalleryCategory =
  | "all"
  | "construction"
  | "shuttering-equipment"
  | "materials"
  | "site-support";

export interface GalleryImage {
  id: string;
  title: string;
  category: GalleryCategory;
  categoryDisplay: string;
  imageUrl: string;
  caption: string;
  isIllustrative: boolean;
  isClientProvided?: boolean;
}

export const galleryCategories = [
  { id: "all", label: "All Visuals" },
  { id: "construction", label: "Construction" },
  { id: "shuttering-equipment", label: "Shuttering & Equipment" },
  { id: "materials", label: "Materials" },
  { id: "site-support", label: "Site Support" }
] as const;

/**
 * Gallery combining authentic client-provided shuttering/equipment photographs
 * and representative Indian construction, materials, and engineering visuals.
 */
export const galleryImagesData: GalleryImage[] = [
  {
    id: "gal-client-1",
    title: "Adjustable Steel Shuttering Props (Stacked Yard)",
    category: "shuttering-equipment",
    categoryDisplay: "Shuttering & Equipment",
    imageUrl: "/assets/images/client/shuttering-props-horizontal.jpg",
    caption: "Adjustable telescopic steel shuttering props with threaded collars and base plates ready for formwork staging.",
    isIllustrative: false,
    isClientProvided: true
  },
  {
    id: "gal-client-2",
    title: "Telescopic Shuttering Props & Jack Assemblies",
    category: "shuttering-equipment",
    categoryDisplay: "Shuttering & Equipment",
    imageUrl: "/assets/images/client/shuttering-props-vertical.jpg",
    caption: "Heavy-duty steel shuttering props and vertical slab support jacks arranged for site deployment.",
    isIllustrative: false,
    isClientProvided: true
  },
  {
    id: "gal-client-3",
    title: "Formwork Support Pipes & Jack Munda Inventory",
    category: "shuttering-equipment",
    categoryDisplay: "Shuttering & Equipment",
    imageUrl: "/assets/images/client/formwork-support-pipes.jpg",
    caption: "Steel shuttering support pipes, Jack Munda assemblies, and formwork hardware stocked for project enquiries.",
    isIllustrative: false,
    isClientProvided: true
  },
  {
    id: "gal-4",
    title: "Gitti / Crushed Stone Aggregate Material",
    category: "materials",
    categoryDisplay: "Materials",
    imageUrl: "/assets/images/materials-aggregate.jpg",
    caption: "Graded crushed stone aggregate (Gitti) used in RCC concrete mixes, road sub-bases, and structural foundations.",
    isIllustrative: true
  },
  {
    id: "gal-5",
    title: "On-Site Engineering Supervision & Coordination",
    category: "site-support",
    categoryDisplay: "Site Support",
    imageUrl: "/assets/images/coordination.jpg",
    caption: "Site engineers and project management reviewing structural blueprints and progress on an active Indian RCC build.",
    isIllustrative: true
  },
  {
    id: "gal-6",
    title: "Reinforced Concrete Rebar Lattice Assembly",
    category: "site-support",
    categoryDisplay: "Site Support",
    imageUrl: "/assets/images/civil_construction.jpg",
    caption: "Steel reinforcement tying and foundational slab preparation adhering to on-site safety protocols.",
    isIllustrative: true
  },
  {
    id: "gal-7",
    title: "Mumbai & Thane Urban Residential Complex",
    category: "construction",
    categoryDisplay: "Construction",
    imageUrl: "/assets/images/residential.jpg",
    caption: "Representative multi-storey residential apartment development with contemporary facade and podium landscaping.",
    isIllustrative: true
  },
  {
    id: "gal-8",
    title: "BKC Corporate Commercial Tower, Mumbai",
    category: "construction",
    categoryDisplay: "Construction",
    imageUrl: "/assets/images/commercial.jpg",
    caption: "Representative corporate office complex combining masonry cladding and structural glass glazing.",
    isIllustrative: true
  },
  {
    id: "gal-9",
    title: "Multi-Level RCC & Structural Steel Framework",
    category: "construction",
    categoryDisplay: "Construction",
    imageUrl: "/assets/images/structural.jpg",
    caption: "Post-tensioned concrete floor slabs and structural steel framing during multi-storey civil execution.",
    isIllustrative: true
  },
  {
    id: "gal-10",
    title: "Elevated Urban Flyover & Civil Infrastructure, Mumbai",
    category: "construction",
    categoryDisplay: "Construction",
    imageUrl: "/assets/images/infrastructure.jpg",
    caption: "Representative civil infrastructure and elevated carriageway servicing urban commercial corridors.",
    isIllustrative: true
  }
];
