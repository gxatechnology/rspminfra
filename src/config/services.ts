export type ServiceGroupId =
  | "construction"
  | "shuttering"
  | "machinery"
  | "materials"
  | "engineering";

export interface ServiceItem {
  id: string;
  groupId: ServiceGroupId;
  groupCode: string;
  groupLabel: string;
  title: string;
  shortDesc: string;
  detailedDesc: string;
  iconName: string;
  capabilities: string[];
  scopeHighlight: string;
  illustrativeImage: string;
  isClientAsset?: boolean;
  enquiryCategory: string;
}

export const serviceGroups: { id: ServiceGroupId; code: string; label: string; summary: string }[] = [
  {
    id: "construction",
    code: "A",
    label: "Construction Services",
    summary: "Residential, commercial, civil contracting, RCC structural execution, and infrastructure support."
  },
  {
    id: "shuttering",
    code: "B",
    label: "Shuttering & Formwork Solutions",
    summary: "Shuttering work, formwork support systems, adjustable steel props, Jack Munda, and shuttering plywood."
  },
  {
    id: "machinery",
    code: "C",
    label: "Machinery & Equipment Enquiries",
    summary: "Welding machines, cutting machines, and JCB / site support equipment enquiries for active project sites."
  },
  {
    id: "materials",
    code: "D",
    label: "Building Materials",
    summary: "Gitti (crushed stone aggregate), Balu (construction sand), Morrum / Murum, and shuttering plywood."
  },
  {
    id: "engineering",
    code: "E",
    label: "Engineering & Site Support",
    summary: "Technical engineering support, project coordination, and milestone-driven site supervision."
  }
];

export const servicesData: ServiceItem[] = [
  {
    id: "residential-construction",
    groupId: "construction",
    groupCode: "A",
    groupLabel: "Construction Services",
    title: "Residential Construction",
    shortDesc: "Housing, apartments, bungalows, and residential buildings engineered for structural durability.",
    detailedDesc:
      "We undertake residential construction works spanning independent bungalows, multi-unit housing, and contemporary apartment buildings. Our approach emphasizes sound RCC structural framing, thoughtful spatial layout execution, quality materials, and disciplined site supervision.",
    iconName: "Home",
    capabilities: [
      "Apartment Buildings & Multi-Unit Housing",
      "Independent Bungalows & Residential Structures",
      "RCC Structural Framing, Masonry & Plastering",
      "Foundation, Plumbing & Electrical Conduit Coordination",
      "Finishing & Structural Quality Oversight"
    ],
    scopeHighlight:
      "Focused on durable residential construction backed by engineering discipline and clear client communication.",
    illustrativeImage: "/assets/images/residential.jpg",
    enquiryCategory: "Residential Construction"
  },
  {
    id: "commercial-construction",
    groupId: "construction",
    groupCode: "A",
    groupLabel: "Construction Services",
    title: "Commercial Construction",
    shortDesc: "Office buildings, retail plazas, business centers, and commercial spaces built for functionality.",
    detailedDesc:
      "Structured commercial construction tailored to corporate offices, retail spaces, and mixed-use commercial setups across Mumbai, Thane, and Maharashtra. We coordinate structural strength, service utility routing, and durable commercial finishes.",
    iconName: "Building2",
    capabilities: [
      "Office Complexes & Commercial Buildings",
      "Retail Centers, Showrooms & Commercial Shells",
      "High-Load Floor Slabs & Structural Framing",
      "Facade Coordination & Utility Integration",
      "Site Safety & Compliance Protocols"
    ],
    scopeHighlight:
      "Delivering purposeful commercial spaces engineered for operational efficiency and long-term asset resilience.",
    illustrativeImage: "/assets/images/commercial.jpg",
    enquiryCategory: "Commercial Construction"
  },
  {
    id: "civil-construction",
    groupId: "construction",
    groupCode: "A",
    groupLabel: "Construction Services",
    title: "Civil Construction & Contracting",
    shortDesc: "Civil engineering works, reinforced cement concrete (RCC) structures, and project contracting.",
    detailedDesc:
      "Technical civil construction and contracting covering RCC column-beam-slab frameworks, foundations, retaining walls, and general civil works executed in accordance with structural drawings and site safety procedures.",
    iconName: "Layers",
    capabilities: [
      "Reinforced Cement Concrete (RCC) Structural Work",
      "Excavation, PCC & Substructure Foundations",
      "Retaining Walls, Boundary & Site Civil Works",
      "Renovation, Retrofitting & Structural Repairs",
      "General Civil Contracting & Site Execution"
    ],
    scopeHighlight:
      "Rigorous civil contracting anchored in drawing accuracy, curing discipline, and structural integrity.",
    illustrativeImage: "/assets/images/structural.jpg",
    enquiryCategory: "Civil Construction"
  },
  {
    id: "infrastructure-development",
    groupId: "construction",
    groupCode: "A",
    groupLabel: "Construction Services",
    title: "Infrastructure Support & Development",
    shortDesc: "Site grading, internal roads, drainage networks, utility corridors, and regional civil support.",
    detailedDesc:
      "Supporting urban and regional development with foundational civil infrastructure works including systematic land preparation, internal access roads, stormwater drainage channels, and underground utility conduits.",
    iconName: "HardHat",
    capabilities: [
      "Site Leveling, Grading & Ground Preparation",
      "Internal Access Roads & Concrete Paving",
      "Stormwater Drainage & Culvert Works",
      "Underground Utility Trenching & Conduits",
      "Compound & Regional Development Support"
    ],
    scopeHighlight:
      "Providing dependable ground-level civil infrastructure execution for residential, commercial, and industrial sites.",
    illustrativeImage: "/assets/images/infrastructure.jpg",
    enquiryCategory: "Civil Construction"
  },
  {
    id: "renovation-redevelopment",
    groupId: "construction",
    groupCode: "A",
    groupLabel: "Construction Services",
    title: "Renovation & Redevelopment Support",
    shortDesc: "Structural upgrades, building facade modernization, waterproofing, and space redevelopment.",
    detailedDesc:
      "Upgrading and revitalizing existing residential and commercial properties through structural strengthening, facade restoration, waterproofing treatments, and layout modifications.",
    iconName: "Hammer",
    capabilities: [
      "Structural Strengthening & Repair Works",
      "Exterior Facade Upgrading & Plaster Restoration",
      "Interior Civil Modifications & Reconfiguration",
      "Terrace & Wet-Area Waterproofing",
      "Redevelopment Execution Coordination"
    ],
    scopeHighlight:
      "Extending structural lifespan and modernizing existing urban properties safely and systematically.",
    illustrativeImage: "/assets/images/renovation.jpg",
    enquiryCategory: "Residential Construction"
  },
  {
    id: "shuttering-work-formwork",
    groupId: "shuttering",
    groupCode: "B",
    groupLabel: "Shuttering & Formwork Solutions",
    title: "Shuttering Work & Formwork Systems",
    shortDesc: "Systematic slab, beam, and column shuttering execution, shuttering materials, and plywood support.",
    detailedDesc:
      "End-to-end shuttering work and formwork support solutions for RCC slabs, beams, columns, and retaining structures. Connect with our team to discuss site shuttering execution requirements, shuttering plywood, and formwork planning.",
    iconName: "Grid",
    capabilities: [
      "Slab, Beam & Column Shuttering Work",
      "Formwork Alignment, Leveling & De-shuttering",
      "Shuttering Plywood & Staging Support Materials",
      "RCC Casting Preparation & Formwork Checks",
      "Site-Specific Shuttering Requirement Enquiries"
    ],
    scopeHighlight:
      "Accurate formwork alignment and sturdy staging support essential for clean RCC concrete finishes.",
    illustrativeImage: "/assets/images/client/shuttering-props-horizontal.jpg",
    isClientAsset: true,
    enquiryCategory: "Shuttering Work"
  },
  {
    id: "adjustable-steel-props-munda",
    groupId: "shuttering",
    groupCode: "B",
    groupLabel: "Shuttering & Formwork Solutions",
    title: "Adjustable Steel Props, Jack Munda & Shuttering Materials",
    shortDesc: "Adjustable telescopic steel props, Jack Munda / Munda, and formwork support items on enquiry.",
    detailedDesc:
      "Supporting construction contractors and project sites with adjustable steel shuttering props, Jack Munda / Munda assemblies, and related shuttering support components. Reach out with your site specifications and schedule to check availability.",
    iconName: "SlidersHorizontal",
    capabilities: [
      "Adjustable Steel Props / Telescopic Shuttering Props",
      "Jack Munda / Munda Support Components",
      "Formwork Staging & Vertical Support Items",
      "Shuttering Materials & Staging Accessories",
      "Direct Requirement-Based Enquiries via Call or WhatsApp"
    ],
    scopeHighlight:
      "Practical formwork support hardware tailored to active RCC construction and slab casting schedules.",
    illustrativeImage: "/assets/images/client/shuttering-props-vertical.jpg",
    isClientAsset: true,
    enquiryCategory: "Adjustable Steel Props"
  },
  {
    id: "machinery-site-equipment",
    groupId: "machinery",
    groupCode: "C",
    groupLabel: "Machinery & Equipment Enquiries",
    title: "Machinery & Site Support Equipment",
    shortDesc: "Enquiry-based support for welding machines, cutting machines, JCB excavation, and site equipment.",
    detailedDesc:
      "Facilitating site equipment coordination and enquiries for fabrication and ground-work operations, including welding machines, cutting machines, and JCB / excavation site support equipment. Contact our desk with your site location and project scope to discuss availability.",
    iconName: "Wrench",
    capabilities: [
      "Welding Machine Support Enquiries",
      "Cutting Machine Support Enquiries",
      "JCB & Excavation / Site Preparation Support Enquiries",
      "Formwork & Staging Support Hardware Coordination",
      "Schedule & Site-Specific Requirement Evaluation"
    ],
    scopeHighlight:
      "Responsive equipment coordination enquiries aligned to active fabrication, earthwork, and site timelines.",
    illustrativeImage: "/assets/images/client/formwork-support-pipes.jpg",
    isClientAsset: true,
    enquiryCategory: "JCB / Site Equipment"
  },
  {
    id: "building-construction-materials",
    groupId: "materials",
    groupCode: "D",
    groupLabel: "Building Materials",
    title: "Building & Construction Raw Materials",
    shortDesc: "Gitti (crushed stone aggregate), Balu (construction sand), Morrum / Murum, and shuttering plywood.",
    detailedDesc:
      "Supply enquiries for essential civil construction raw materials including Gitti (crushed stone aggregates), Balu (construction sand), Morrum / Murum for earth filling and sub-base preparation, and shuttering plywood for formwork.",
    iconName: "Package",
    capabilities: [
      "Gitti / Crushed Stone Aggregates",
      "Balu / Construction Sand",
      "Morrum / Murum for Site Filling & Sub-Base Works",
      "Shuttering Plywood for Formwork Applications",
      "Site Location & Volume-Based Requirement Enquiries"
    ],
    scopeHighlight:
      "Connecting construction sites with foundational civil aggregates, earthwork fill, and shuttering materials on enquiry.",
    illustrativeImage: "/assets/images/materials-aggregate.jpg",
    enquiryCategory: "Gitti / Aggregate"
  },
  {
    id: "project-coordination",
    groupId: "engineering",
    groupCode: "E",
    groupLabel: "Engineering & Site Support",
    title: "Engineering Support & Project Coordination",
    shortDesc: "Technical engineering support, site supervision, blueprint checks, and milestone coordination.",
    detailedDesc:
      "Dedicated site engineering and project coordination led by experienced project managers and site engineers. We oversee layout marking, reinforcement verification against drawings, vendor coordination, and stage-wise progress tracking.",
    iconName: "ClipboardCheck",
    capabilities: [
      "On-Site Engineering Support & Supervision",
      "Structural Drawing Interpretation & Layout Checks",
      "Contractor, Material & Equipment Coordination",
      "Milestone Tracking & Site Progress Reporting",
      "Pre-Handover Inspection & Documentation Support"
    ],
    scopeHighlight:
      "Ensuring drawings, materials, shuttering, and site teams stay aligned from layout marking to handover.",
    illustrativeImage: "/assets/images/coordination.jpg",
    enquiryCategory: "Engineering Support"
  }
];
