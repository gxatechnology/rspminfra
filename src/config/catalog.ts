export type CatalogGroup = "machinery" | "shuttering" | "materials";

export interface CatalogItem {
  id: string;
  group: CatalogGroup;
  categoryLabel: string;
  name: string;
  shortDesc: string;
  typicalUses: string[];
  image: string;
  imageAlt: string;
  isClientPhoto: boolean;
  availabilityNote: string;
  defaultEnquiryType:
    | "Equipment Hire / Rental Enquiry"
    | "Equipment Purchase Enquiry"
    | "Shuttering Material Enquiry"
    | "Building Material Enquiry";
  enquiryItemValue: string;
  /** Set true only for client-confirmed offerings. Unconfirmed optional entries stay hidden. */
  isConfirmed: boolean;
}

export const jcbSpotlightData = {
  title: "JCB & Earthmoving Equipment",
  badge: "Machinery & Site Support",
  image: "/assets/images/illustrative/jcb-backhoe-india.jpg",
  imageAlt: "Yellow JCB backhoe loader at an Indian construction site (Illustrative Image)",
  summary:
    "Support enquiries for JCB / backhoe loader earthmoving operations across active residential, commercial, and civil project sites in Vasai, Thane, and surrounding Maharashtra areas. Equipment deployment is evaluated on project requirement and schedule confirmation.",
  applications: [
    "Excavation and Earthmoving",
    "Site Preparation",
    "Foundation Excavation",
    "Soil Loading and Handling",
    "Site Clearing",
    "Construction Material Handling",
    "Earthwork Support"
  ],
  disclosure:
    "Illustrative Image — Representative photograph of a backhoe loader at an Indian construction site. Equipment availability, operator coordination, and schedules are confirmed upon enquiry."
};

export const machineryEquipmentCatalog: CatalogItem[] = [
  {
    id: "jcb-backhoe-loader",
    group: "machinery",
    categoryLabel: "Earthmoving Machinery",
    name: "JCB / Backhoe Loader",
    shortDesc:
      "Site excavation, foundation trenching, land clearing, soil loading, and earthwork handling support enquiries.",
    typicalUses: [
      "Foundation Excavation & Footing Trenches",
      "Site Clearing, Leveling & Earthmoving",
      "Soil Loading & Loose Material Handling"
    ],
    image: "/assets/images/illustrative/jcb-backhoe-india.jpg",
    imageAlt: "Yellow JCB backhoe loader operating at an Indian construction site (Illustrative Image)",
    isClientPhoto: false,
    availabilityNote: "Hire & site availability subject to enquiry confirmation.",
    defaultEnquiryType: "Equipment Hire / Rental Enquiry",
    enquiryItemValue: "JCB / Backhoe Loader",
    isConfirmed: true
  },
  {
    id: "welding-machines",
    group: "machinery",
    categoryLabel: "Fabrication Equipment",
    name: "Welding Machines",
    shortDesc:
      "Site-ready welding machine enquiries for structural steel joining, rebar fabrication, and on-site repair support.",
    typicalUses: [
      "Structural Steel Fabrication & Framing",
      "Metal Joining & Reinforcement Assemblies",
      "On-Site Gate, Grill & Bracket Repairs"
    ],
    image: "/assets/images/illustrative/welding-equipment.jpg",
    imageAlt: "Technician performing arc welding on structural steel (Illustrative Image)",
    isClientPhoto: false,
    availabilityNote: "Equipment availability confirmed on enquiry.",
    defaultEnquiryType: "Equipment Hire / Rental Enquiry",
    enquiryItemValue: "Welding Machine",
    isConfirmed: true
  },
  {
    id: "cutting-machines",
    group: "machinery",
    categoryLabel: "Fabrication & Prep Equipment",
    name: "Cutting Machines",
    shortDesc:
      "Construction cutting equipment enquiries for steel bar sizing, metal fabrication, and site preparation tasks.",
    typicalUses: [
      "Steel Section & Metal Rod Cutting",
      "Construction Material & Tile/Slab Cutting",
      "Fabrication Workshop & Site Preparation"
    ],
    image: "/assets/images/illustrative/cutting-equipment.jpg",
    imageAlt: "Metal cutting operation with protective gear and sparks (Illustrative Image)",
    isClientPhoto: false,
    availabilityNote: "Equipment availability confirmed on enquiry.",
    defaultEnquiryType: "Equipment Hire / Rental Enquiry",
    enquiryItemValue: "Cutting Machine",
    isConfirmed: true
  },
  {
    id: "adjustable-steel-props-equip",
    group: "machinery",
    categoryLabel: "Formwork Support Hardware",
    name: "Adjustable Steel Props",
    shortDesc:
      "Telescopic adjustable steel shuttering props supporting slab centering, beam soffits, and multi-level RCC staging.",
    typicalUses: [
      "RCC Slab & Beam Centering Support",
      "Adjustable Height Formwork Staging",
      "Temporary Structural Load Support"
    ],
    image: "/assets/images/client/shuttering-props-horizontal.jpg",
    imageAlt: "Client photograph of stacked adjustable steel shuttering props",
    isClientPhoto: true,
    availabilityNote: "Requirement & quantity confirmed on enquiry.",
    defaultEnquiryType: "Shuttering Material Enquiry",
    enquiryItemValue: "Adjustable Steel Props",
    isConfirmed: true
  },
  {
    id: "shuttering-jacks-equip",
    group: "machinery",
    categoryLabel: "Formwork Jacks & Munda",
    name: "Shuttering Jacks & Jack Munda",
    shortDesc:
      "Vertical shuttering jacks and Jack Munda / Munda support components designed for level RCC formwork alignment.",
    typicalUses: [
      "Slab Formwork Leveling & Support",
      "Beam Bottom & Shuttering Staging",
      "Heavy Formwork Base Stabilization"
    ],
    image: "/assets/images/client/shuttering-props-vertical.jpg",
    imageAlt: "Client photograph of vertical shuttering jacks and steel props",
    isClientPhoto: true,
    availabilityNote: "Requirement & schedule confirmed on enquiry.",
    defaultEnquiryType: "Shuttering Material Enquiry",
    enquiryItemValue: "Jack Munda / Shuttering Jacks",
    isConfirmed: true
  },
  {
    id: "construction-support-equip",
    group: "machinery",
    categoryLabel: "Site Support Hardware",
    name: "Construction Support Equipment",
    shortDesc:
      "Steel support pipes, shuttering staging hardware, and site support equipment coordinated for active builds.",
    typicalUses: [
      "Multi-Level Staging & Bracing Support",
      "Formwork Pipe & Hardware Deployment",
      "General Site Support Coordination"
    ],
    image: "/assets/images/client/formwork-support-pipes.jpg",
    imageAlt: "Client photograph of steel formwork support pipes and shuttering hardware",
    isClientPhoto: true,
    availabilityNote: "Availability & site requirement confirmed on enquiry.",
    defaultEnquiryType: "Equipment Hire / Rental Enquiry",
    enquiryItemValue: "Construction Support Equipment",
    isConfirmed: true
  }
];

export const shutteringSolutionsCatalog: CatalogItem[] = [
  {
    id: "shuttering-adjustable-props",
    group: "shuttering",
    categoryLabel: "Actual Client Equipment",
    name: "Adjustable Steel Props",
    shortDesc:
      "Heavy-duty telescopic steel props with threaded collars and base plates for slab and beam centering.",
    typicalUses: [
      "RCC Slab Centering & De-shuttering",
      "Adjustable Height Beam Support",
      "Residential & Commercial Formwork"
    ],
    image: "/assets/images/client/shuttering-props-horizontal.jpg",
    imageAlt: "Actual client photograph of stacked adjustable steel shuttering props",
    isClientPhoto: true,
    availabilityNote: "Enquiry-based availability",
    defaultEnquiryType: "Shuttering Material Enquiry",
    enquiryItemValue: "Adjustable Steel Props",
    isConfirmed: true
  },
  {
    id: "shuttering-jack-munda",
    group: "shuttering",
    categoryLabel: "Actual Client Equipment",
    name: "Jack Munda / Prop Jacks",
    shortDesc:
      "Vertical Jack Munda and prop jack assemblies used to secure formwork alignment during concrete pouring.",
    typicalUses: [
      "Vertical Staging & Slab Leveling",
      "Column & Beam Formwork Bracing",
      "RCC Pouring Load Support"
    ],
    image: "/assets/images/client/shuttering-props-vertical.jpg",
    imageAlt: "Actual client photograph of vertical shuttering props and prop jacks",
    isClientPhoto: true,
    availabilityNote: "Enquiry-based availability",
    defaultEnquiryType: "Shuttering Material Enquiry",
    enquiryItemValue: "Jack Munda / Prop Jacks",
    isConfirmed: true
  },
  {
    id: "shuttering-support-pipes",
    group: "shuttering",
    categoryLabel: "Actual Client Equipment",
    name: "Shuttering Support Pipes & Centering",
    shortDesc:
      "Steel support pipes and centering hardware supporting safe, rigid formwork layouts on active sites.",
    typicalUses: [
      "Centering & Formwork Framing",
      "Horizontal & Diagonal Staging Ties",
      "Multi-Bay Slab Support"
    ],
    image: "/assets/images/client/formwork-support-pipes.jpg",
    imageAlt: "Actual client photograph of shuttering support pipes and centering hardware",
    isClientPhoto: true,
    availabilityNote: "Enquiry-based availability",
    defaultEnquiryType: "Shuttering Material Enquiry",
    enquiryItemValue: "Shuttering Support Pipes",
    isConfirmed: true
  },
  {
    id: "shuttering-plywood",
    group: "shuttering",
    categoryLabel: "Formwork Sheet Material",
    name: "Shuttering Plywood",
    shortDesc:
      "Dense laminated shuttering plywood panels for smooth concrete slab, column, and beam formwork surfaces.",
    typicalUses: [
      "Slab & Column Concrete Formwork",
      "Beam Side & Soffit Boarding",
      "Smooth Concrete Finish Casting"
    ],
    image: "/assets/images/illustrative/material-shuttering-plywood.jpg",
    imageAlt: "Multi-plywood construction sheet cross-section (Illustrative Image)",
    isClientPhoto: false,
    availabilityNote: "Enquiry-based availability",
    defaultEnquiryType: "Shuttering Material Enquiry",
    enquiryItemValue: "Shuttering Plywood",
    isConfirmed: true
  }
];

export const buildingMaterialsCatalog: CatalogItem[] = [
  {
    id: "mat-gitti",
    group: "materials",
    categoryLabel: "Aggregates",
    name: "Gitti — Crushed Stone Aggregates",
    shortDesc:
      "Crushed basalt stone aggregates (Gitti) essential for RCC concrete mixing, road sub-bases, and structural foundations.",
    typicalUses: [
      "RCC Column, Beam & Slab Concrete Mixes",
      "PCC Foundation Bed & Footing Concrete",
      "Driveway, Road Sub-Base & Drainage Bedding"
    ],
    image: "/assets/images/illustrative/material-gitti-aggregate.jpg",
    imageAlt: "Crushed stone aggregate Gitti for concrete construction (Illustrative Image)",
    isClientPhoto: false,
    availabilityNote: "Supply & quantity confirmed on enquiry.",
    defaultEnquiryType: "Building Material Enquiry",
    enquiryItemValue: "Gitti / Aggregate",
    isConfirmed: true
  },
  {
    id: "mat-balu",
    group: "materials",
    categoryLabel: "Fine Aggregate",
    name: "Balu — Construction Sand",
    shortDesc:
      "Clean construction sand (Balu) suited for mortar, brickwork, plastering, and concrete batching requirements.",
    typicalUses: [
      "Brickwork & Block Masonry Mortar",
      "Internal & External Wall Plastering",
      "Concrete Batching & Floor Screeding"
    ],
    image: "/assets/images/illustrative/material-balu-sand.jpg",
    imageAlt: "Construction sand Balu stockpile at building site (Illustrative Image)",
    isClientPhoto: false,
    availabilityNote: "Supply & quantity confirmed on enquiry.",
    defaultEnquiryType: "Building Material Enquiry",
    enquiryItemValue: "Balu / Sand",
    isConfirmed: true
  },
  {
    id: "mat-morrum",
    group: "materials",
    categoryLabel: "Earthwork & Sub-Base",
    name: "Morrum / Murum",
    shortDesc:
      "Natural compacted lateritic earth fill (Morrum / Murum) used for site leveling, plinth filling, and road sub-grades.",
    typicalUses: [
      "Plot Leveling & Plinth Backfilling",
      "Road Embankment & Sub-Grade Compaction",
      "Compound & Driveway Base Preparation"
    ],
    image: "/assets/images/illustrative/material-morrum.jpg",
    imageAlt: "Excavated lateritic red Morrum earth quarry (Illustrative Image)",
    isClientPhoto: false,
    availabilityNote: "Supply & quantity confirmed on enquiry.",
    defaultEnquiryType: "Building Material Enquiry",
    enquiryItemValue: "Morrum / Murum",
    isConfirmed: true
  },
  {
    id: "mat-plywood",
    group: "materials",
    categoryLabel: "Formwork Material",
    name: "Shuttering Plywood",
    shortDesc:
      "Structural formwork plywood panels engineered for centering, column boxes, and slab casting operations.",
    typicalUses: [
      "RCC Slab & Beam Formwork Panels",
      "Column Shuttering Boxes & Retaining Walls",
      "Reusable Site Centering Applications"
    ],
    image: "/assets/images/illustrative/material-shuttering-plywood.jpg",
    imageAlt: "Layered shuttering plywood panel (Illustrative Image)",
    isClientPhoto: false,
    availabilityNote: "Supply & quantity confirmed on enquiry.",
    defaultEnquiryType: "Building Material Enquiry",
    enquiryItemValue: "Shuttering Plywood",
    isConfirmed: true
  },
  // Optional editable entries — set isConfirmed: true only after explicit client approval
  {
    id: "mat-cement",
    group: "materials",
    categoryLabel: "Binding Material",
    name: "Cement",
    shortDesc: "OPC / PPC construction cement enquiries.",
    typicalUses: ["Concrete Mixing", "Masonry Mortar", "Plastering"],
    image: "/assets/images/illustrative/material-gitti-aggregate.jpg",
    imageAlt: "Construction cement (Illustrative Image)",
    isClientPhoto: false,
    availabilityNote: "Pending client confirmation",
    defaultEnquiryType: "Building Material Enquiry",
    enquiryItemValue: "Cement",
    isConfirmed: false
  },
  {
    id: "mat-tmt-steel",
    group: "materials",
    categoryLabel: "Reinforcement",
    name: "TMT Steel",
    shortDesc: "Reinforcement steel bars for RCC structures.",
    typicalUses: ["Footings & Columns", "Beams & Slabs"],
    image: "/assets/images/civil_construction.jpg",
    imageAlt: "TMT reinforcement steel (Illustrative Image)",
    isClientPhoto: false,
    availabilityNote: "Pending client confirmation",
    defaultEnquiryType: "Building Material Enquiry",
    enquiryItemValue: "TMT Steel",
    isConfirmed: false
  },
  {
    id: "mat-bricks",
    group: "materials",
    categoryLabel: "Masonry",
    name: "Bricks",
    shortDesc: "Clay and fly-ash construction bricks.",
    typicalUses: ["Partition Walls", "Load-Bearing Masonry"],
    image: "/assets/images/structural.jpg",
    imageAlt: "Construction bricks (Illustrative Image)",
    isClientPhoto: false,
    availabilityNote: "Pending client confirmation",
    defaultEnquiryType: "Building Material Enquiry",
    enquiryItemValue: "Bricks",
    isConfirmed: false
  },
  {
    id: "mat-stone-dust",
    group: "materials",
    categoryLabel: "Fine Aggregate",
    name: "Stone Dust",
    shortDesc: "Crushed stone dust for paving and mortar.",
    typicalUses: ["Paving Bedding", "Masonry & Plaster"],
    image: "/assets/images/illustrative/material-balu-sand.jpg",
    imageAlt: "Stone dust aggregate (Illustrative Image)",
    isClientPhoto: false,
    availabilityNote: "Pending client confirmation",
    defaultEnquiryType: "Building Material Enquiry",
    enquiryItemValue: "Stone Dust",
    isConfirmed: false
  },
  {
    id: "mat-blocks",
    group: "materials",
    categoryLabel: "Masonry",
    name: "Construction Blocks",
    shortDesc: "AAC and solid concrete masonry blocks.",
    typicalUses: ["Commercial & High-Rise Partitions", "Compound Walls"],
    image: "/assets/images/structural.jpg",
    imageAlt: "Construction masonry blocks (Illustrative Image)",
    isClientPhoto: false,
    availabilityNote: "Pending client confirmation",
    defaultEnquiryType: "Building Material Enquiry",
    enquiryItemValue: "Construction Blocks",
    isConfirmed: false
  }
];

export const confirmedBuildingMaterials = buildingMaterialsCatalog.filter((m) => m.isConfirmed);
