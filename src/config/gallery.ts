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
  { id: "shuttering-equipment", label: "Shuttering & Equipment" },
  { id: "materials", label: "Materials" },
  { id: "construction", label: "Construction" },
  { id: "site-support", label: "Site Support" }
] as const;

/**
 * Gallery combining actual client-provided shuttering/equipment photographs
 * and clearly labeled illustrative Indian construction, machinery, and material visuals.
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
    title: "Telescopic Shuttering Props & Prop Jacks",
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
    id: "gal-jcb",
    title: "JCB / Backhoe Loader at Indian Construction Site",
    category: "shuttering-equipment",
    categoryDisplay: "Shuttering & Equipment",
    imageUrl: "/assets/images/illustrative/jcb-backhoe-india.jpg",
    caption: "Illustrative image of a yellow backhoe loader supporting site excavation, earthmoving, and soil handling.",
    isIllustrative: true
  },
  {
    id: "gal-welding",
    title: "Structural Steel Arc Welding Equipment",
    category: "shuttering-equipment",
    categoryDisplay: "Shuttering & Equipment",
    imageUrl: "/assets/images/illustrative/welding-equipment.jpg",
    caption: "Illustrative image of steel fabrication and structural metal joining work.",
    isIllustrative: true
  },
  {
    id: "gal-cutting",
    title: "Steel & Material Cutting Equipment",
    category: "shuttering-equipment",
    categoryDisplay: "Shuttering & Equipment",
    imageUrl: "/assets/images/illustrative/cutting-equipment.jpg",
    caption: "Illustrative image of construction metal cutting and site preparation activity.",
    isIllustrative: true
  },
  {
    id: "gal-gitti",
    title: "Gitti — Crushed Stone Aggregates",
    category: "materials",
    categoryDisplay: "Materials",
    imageUrl: "/assets/images/illustrative/material-gitti-aggregate.jpg",
    caption: "Illustrative image of graded crushed stone aggregate (Gitti) used in RCC mixes and road sub-bases.",
    isIllustrative: true
  },
  {
    id: "gal-balu",
    title: "Balu — Construction Sand",
    category: "materials",
    categoryDisplay: "Materials",
    imageUrl: "/assets/images/illustrative/material-balu-sand.jpg",
    caption: "Illustrative image of construction sand (Balu) used in mortar, plastering, and concrete batching.",
    isIllustrative: true
  },
  {
    id: "gal-morrum",
    title: "Morrum / Murum Earthwork Fill",
    category: "materials",
    categoryDisplay: "Materials",
    imageUrl: "/assets/images/illustrative/material-morrum.jpg",
    caption: "Illustrative image of excavated lateritic earth (Morrum / Murum) for plinth filling and road sub-grades.",
    isIllustrative: true
  },
  {
    id: "gal-plywood",
    title: "Shuttering Plywood Formwork Panels",
    category: "materials",
    categoryDisplay: "Materials",
    imageUrl: "/assets/images/illustrative/material-shuttering-plywood.jpg",
    caption: "Illustrative image of multi-layer shuttering plywood panel used in concrete slab and column centering.",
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
  }
];
