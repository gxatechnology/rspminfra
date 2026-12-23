/**
 * RSPM INFRASTRUCTURE PRIVATE LIMITED
 * Centralized Company Configuration & Single Source of Truth
 */

export interface LeadershipMember {
  id: string;
  name: string;
  role: string;
  initials: string;
  /**
   * Optional path to an approved client photograph.
   * Keep null unless a verified portrait is supplied.
   */
  photoPath: string | null;
  /**
   * Controls whether a portrait/media frame should render.
   * For Managing Director (Mrs. Sita Raghunath Rai), keep false (text-only executive card).
   */
  showPhoto: boolean;
}

export interface CompanyConfig {
  legalName: string;
  shortName: string;
  tagline: string;
  websiteUrl: string;
  websiteDisplay: string;
  cin: string;
  registrationNumber: string;
  incorporationDate: string;
  companyType: string;
  companyStatus: string;
  roc: string;
  registeredOffice: {
    line1: string;
    line2: string;
    area: string;
    city: string;
    district: string;
    state: string;
    pincode: string;
    country: string;
    fullFormatted: string;
  };
  directors: LeadershipMember[];
  teamMembers: LeadershipMember[];
  /** Primary voice calling number (+91 98237 92699) */
  primaryPhone: string;
  primaryPhoneDisplay: string;
  /** Official WhatsApp desk number (+91 90966 71425) */
  whatsappNumber: string;
  whatsappDisplay: string;
  whatsappLink: string;
  prefilledWhatsAppMessage: string;
  officialEmail: string;
  logoPath: string;
  headerLogoPath: string;
  googleMapsQueryUrl: string;
  developerAttribution: {
    name: string;
    url: string;
  };
}

export const companyConfig: CompanyConfig = {
  legalName: "RSPM INFRASTRUCTURE PRIVATE LIMITED",
  shortName: "RSPM Infrastructure",
  tagline: "BUILDING TOMORROW, TOGETHER",
  websiteUrl: "https://rspminfra.com",
  websiteDisplay: "rspminfra.com",
  cin: "U43299MR2026PTC475715",
  registrationNumber: "475715",
  incorporationDate: "17 April 2026",
  companyType: "Private Limited Company",
  companyStatus: "Active",
  roc: "RoC Mumbai",
  registeredOffice: {
    line1: "C-603, Konark Residency",
    line2: "Madhuban Township",
    area: "Vasai",
    city: "Vasai",
    district: "Thane",
    state: "Maharashtra",
    pincode: "401208",
    country: "India",
    fullFormatted: "C-603, Konark Residency, Madhuban Township, Vasai, Thane, Maharashtra – 401208, India."
  },
  directors: [
    {
      id: "sita-raghunath-rai",
      name: "Mrs. Sita Raghunath Rai",
      role: "Managing Director",
      initials: "SR",
      photoPath: null,
      showPhoto: false
    },
    {
      id: "raghunath-shivshankar-rai",
      name: "Mr. Raghunath Shivshankar Rai",
      role: "Director",
      initials: "RR",
      photoPath: "/assets/images/leadership/raghunath-shivshankar-rai.jpg",
      showPhoto: true
    }
  ],
  teamMembers: [
    {
      id: "sujeet-kumar",
      name: "Mr. Sujeet Kumar",
      role: "Project Manager",
      initials: "SK",
      photoPath: null,
      showPhoto: false
    },
    {
      id: "manav-kumar-rai",
      name: "Mr. Manav Kumar Rai",
      role: "Site Engineer",
      initials: "MR",
      photoPath: null,
      showPhoto: false
    }
  ],
  primaryPhone: "+919823792699",
  primaryPhoneDisplay: "+91 98237 92699",
  whatsappNumber: "919096671425",
  whatsappDisplay: "+91 90966 71425",
  whatsappLink: "https://wa.me/919096671425",
  prefilledWhatsAppMessage:
    "Hello RSPM Infrastructure, I would like to enquire about your construction, shuttering, equipment, or material support services. Please share more details.",
  officialEmail: "rspminfrastructure2026@gmail.com",
  logoPath: "/assets/aistudio/Architectural_RSPM_Arch_Logo_99df05d8.png",
  headerLogoPath: "/assets/images/rspm_logo_crop.png",
  googleMapsQueryUrl:
    "https://www.google.com/maps/search/?api=1&query=Konark+Residency+Madhuban+Township+Vasai+Thane+Maharashtra+401208",
  developerAttribution: {
    name: "GXA Technologies",
    url: "https://gxatechnology.com"
  }
};
