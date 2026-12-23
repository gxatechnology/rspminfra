import React from "react";
import { Link } from "react-router-dom";
import {
  CheckCircle2,
  ArrowRight,
  MessageSquare,
  ShieldCheck,
  Phone,
  Info,
  Check
} from "lucide-react";
import { servicesData } from "../config/services";
import {
  jcbSpotlightData,
  machineryEquipmentCatalog,
  shutteringSolutionsCatalog,
  confirmedBuildingMaterials
} from "../config/catalog";
import { companyConfig } from "../config/company";
import { PageHero } from "../components/PageHero";
import { SectionHeading } from "../components/SectionHeading";
import { ServiceCard } from "../components/ServiceCard";
import { CatalogCard } from "../components/CatalogCard";
import { SafeImage } from "../components/SafeImage";
import { Reveal, StaggerGrid, StaggerItem } from "../components/MotionPrimitives";

export const ServicesPage: React.FC = () => {
  const constructionServices = servicesData.filter((s) => s.groupId === "construction");
  const engineeringService = servicesData.find((s) => s.id === "project-coordination")!;
  const weldingAndCutting = machineryEquipmentCatalog.filter(
    (m) => m.id === "welding-machines" || m.id === "cutting-machines"
  );

  const quickNav = [
    { id: "construction-civil", label: "1. Construction & Civil Works" },
    { id: "jcb-earthmoving", label: "2. JCB & Earthmoving" },
    { id: "machinery-equipment", label: "3. Machinery & Equipment" },
    { id: "shuttering-formwork", label: "4. Shuttering & Formwork" },
    { id: "welding-cutting", label: "5. Welding & Cutting" },
    { id: "building-materials", label: "6. Building Materials" },
    { id: "engineering-support", label: "7. Engineering Support" }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <PageHero
        title="Construction, Machinery, Shuttering & Building Materials"
        subtitle="A visual guide to our building construction services, JCB & earthmoving enquiries, shuttering & adjustable steel props, welding & cutting equipment, building materials, and site engineering support."
        badge="SERVICES & EQUIPMENT"
        breadcrumbs={[{ name: "Services" }]}
      />

      {/* Quick Jump Bar */}
      <section className="bg-[#FAF9F6] py-6 border-b border-slate-200/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {quickNav.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="px-3.5 py-2 rounded-full text-xs font-medium bg-white hover:bg-[#0F2D4A] hover:text-white text-[#0F2D4A] border border-slate-200 shadow-xs transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 1. CONSTRUCTION & CIVIL WORKS */}
      <section id="construction-civil" className="py-16 sm:py-24 bg-white border-b border-slate-200/80 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              label="PILLAR 01"
              title="Construction & Civil Works"
              subtitle="Residential buildings, commercial complexes, RCC civil contracting, site infrastructure works, and property redevelopment across Vasai, Thane, and Maharashtra."
              align="center"
            />
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {constructionServices.map((service, idx) => (
              <StaggerItem key={service.id} className="h-full" >
                <div id={service.id} className="scroll-mt-28 h-full">
                  <ServiceCard service={service} index={idx} />
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 2. JCB & EARTHMOVING EQUIPMENT */}
      <section id="jcb-earthmoving" className="py-16 sm:py-24 bg-[#FAF9F6] border-b border-slate-200/80 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <Reveal className="lg:col-span-6 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-xl aspect-[4/3] bg-slate-100 border border-slate-200">
                <SafeImage
                  src={jcbSpotlightData.image}
                  alt={jcbSpotlightData.imageAlt}
                  fallbackTitle={jcbSpotlightData.title}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3.5 left-3.5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#0F2D4A]/90 text-[11px] font-semibold text-[#E4C578] shadow-sm">
                    <Info className="w-3.5 h-3.5" />
                    <span>Illustrative Image</span>
                  </span>
                </div>
                <div className="absolute bottom-3.5 left-3.5 right-3.5 p-3.5 rounded-xl bg-white/95 backdrop-blur-md border border-white/80 shadow-md">
                  <p className="text-[11px] text-[#475569] leading-relaxed">
                    <strong className="text-[#0F2D4A]">Illustrative Image:</strong> {jcbSpotlightData.disclosure}
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#9A6E20] mb-3">
                <span className="w-5 h-[1.5px] bg-[#B8862D]" />
                <span>PILLAR 02 · EARTHMOVING MACHINERY</span>
              </div>

              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0F2D4A] leading-tight mb-4">
                {jcbSpotlightData.title}
              </h2>

              <p className="text-sm sm:text-base text-[#526071] leading-relaxed mb-6">
                {jcbSpotlightData.summary}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-7">
                {jcbSpotlightData.applications.map((app) => (
                  <div
                    key={app}
                    className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-white border border-slate-200/90 text-xs sm:text-sm font-medium text-[#0F2D4A]"
                  >
                    <Check className="w-4 h-4 text-[#B8862D] shrink-0" />
                    <span>{app}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <Link
                  to="/contact?enquiryType=Equipment%20Hire%20%2F%20Rental%20Enquiry&item=JCB%20%2F%20Backhoe%20Loader"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-wider text-white bg-[#0F2D4A] hover:bg-[#163E64] rounded-xl shadow-sm transition-colors"
                >
                  <span>Enquire About JCB Hire</span>
                  <ArrowRight className="w-4 h-4 text-[#E4C578]" />
                </Link>

                <a
                  href={`${companyConfig.whatsappLink}?text=${encodeURIComponent(
                    "Hello RSPM Infrastructure, I would like to check JCB / backhoe loader availability for a project site."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#0F2D4A] bg-[#F8F0DC] hover:bg-[#F1DFA9] border border-[#B8862D]/35 rounded-xl transition-colors"
                >
                  <MessageSquare className="w-4 h-4 text-[#20B358]" />
                  <span>Contact for Equipment Availability</span>
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. CONSTRUCTION MACHINERY & EQUIPMENT (A–F GRID) */}
      <section id="machinery-equipment" className="py-16 sm:py-24 bg-white border-b border-slate-200/80 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              label="PILLAR 03 · SITE MACHINERY & HARDWARE"
              title="Construction Machinery & Equipment"
              subtitle="Enquiry-based site machinery and formwork hardware covering JCB backhoe loaders, welding & cutting machines, adjustable steel props, shuttering jacks, and support pipes."
              align="center"
            />
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {machineryEquipmentCatalog.map((item) => (
              <StaggerItem key={item.id} className="h-full">
                <CatalogCard item={item} ctaLabel="Enquire Availability" />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 4. SHUTTERING & FORMWORK SOLUTIONS (CLIENT PHOTOS) */}
      <section id="shuttering-formwork" className="py-16 sm:py-24 bg-[#EEF2F6] border-b border-slate-200/80 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              label="PILLAR 04 · SHUTTERING & FORMWORK"
              title="Shuttering & Formwork Solutions"
              subtitle="Client-supplied photographs of adjustable steel props, Jack Munda / prop jacks, and shuttering support pipes alongside centering and shuttering plywood enquiries."
              align="center"
            />
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {shutteringSolutionsCatalog.map((item) => (
              <StaggerItem key={item.id} className="h-full">
                <CatalogCard item={item} ctaLabel="Enquire Now" />
              </StaggerItem>
            ))}
          </StaggerGrid>

          <Reveal>
            <div className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-xs flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/contact?enquiryType=Shuttering%20Material%20Enquiry&item=Shuttering%20Materials"
                className="px-5 py-2.5 rounded-xl bg-[#0F2D4A] hover:bg-[#163E64] text-white text-xs font-semibold transition-colors"
              >
                Material Requirement Enquiry
              </Link>
              <Link
                to="/contact?enquiryType=Shuttering%20Material%20Enquiry&item=Adjustable%20Steel%20Props"
                className="px-5 py-2.5 rounded-xl bg-[#FAF9F6] hover:bg-[#F3F1EB] text-[#0F2D4A] border border-slate-300 text-xs font-semibold transition-colors"
              >
                Shuttering Equipment Enquiry
              </Link>
              <Link
                to="/contact?enquiryType=Equipment%20Hire%20%2F%20Rental%20Enquiry&item=Adjustable%20Steel%20Props"
                className="px-5 py-2.5 rounded-xl bg-[#F8F0DC] hover:bg-[#F1DFA9] text-[#0F2D4A] border border-[#B8862D]/30 text-xs font-semibold transition-colors"
              >
                Hire / Rental Availability Enquiry
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. WELDING & CUTTING EQUIPMENT */}
      <section id="welding-cutting" className="py-16 sm:py-24 bg-white border-b border-slate-200/80 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              label="PILLAR 05 · FABRICATION & PREP"
              title="Welding & Cutting Equipment"
              subtitle="Site equipment enquiries for steel fabrication, metal joining, cutting operations, and structural site repair support."
              align="center"
            />
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {weldingAndCutting.map((item) => (
              <StaggerItem key={item.id} className="h-full">
                <CatalogCard item={item} ctaLabel="Enquire for Equipment" />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 6. BUILDING MATERIALS */}
      <section id="building-materials" className="py-16 sm:py-24 bg-[#FAF9F6] border-b border-slate-200/80 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              label="PILLAR 06 · RAW MATERIALS"
              title="Construction & Building Materials"
              subtitle="Enquiry-based building materials including Gitti (crushed stone aggregates), Balu (construction sand), Morrum / Murum, and Shuttering Plywood."
              align="center"
            />
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {confirmedBuildingMaterials.map((mat) => (
              <StaggerItem key={mat.id} className="h-full">
                <CatalogCard item={mat} ctaLabel="Enquire for Availability" />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 7. ENGINEERING & PROJECT SUPPORT */}
      <section id="engineering-support" className="py-16 sm:py-24 bg-white scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <Reveal>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#9A6E20] mb-3">
                <span className="w-5 h-[1.5px] bg-[#B8862D]" />
                <span>PILLAR 07 · TECHNICAL SUPPORT</span>
              </div>

              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0F2D4A] leading-tight mb-4">
                {engineeringService.title}
              </h2>

              <p className="text-sm sm:text-base text-[#526071] leading-relaxed mb-6">
                {engineeringService.detailedDesc}
              </p>

              <ul className="space-y-2.5 mb-8">
                {engineeringService.capabilities.map((cap, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#334155]">
                    <CheckCircle2 className="w-4 h-4 text-[#B8862D] shrink-0 mt-0.5" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>

              <Link
                to="/contact?enquiryType=Construction%20Service%20Enquiry&item=Engineering%20Support"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-white bg-[#0F2D4A] hover:bg-[#163E64] rounded-xl shadow-xs transition-colors"
              >
                <span>Enquire About Engineering Support</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#E4C578]" />
              </Link>
            </Reveal>

            <Reveal delay={0.1} className="relative">
              <div className="hidden sm:block absolute -inset-2.5 translate-x-2 translate-y-2 rounded-2xl border border-[#B8862D]/30 pointer-events-none" />
              <div className="relative rounded-2xl overflow-hidden shadow-lg aspect-[16/11] bg-slate-100 border border-slate-200">
                <SafeImage
                  src={engineeringService.illustrativeImage}
                  alt={engineeringService.title}
                  fallbackTitle={engineeringService.title}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="mt-2.5 text-[11px] text-[#526071] text-center italic">
                Representative illustration of site engineering and project coordination
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* END-OF-PAGE ENQUIRY CTA */}
      <section className="py-16 sm:py-20 bg-gradient-to-br from-[#0F2D4A] via-[#153B5E] to-[#1B4974] text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-architectural-dots opacity-35 pointer-events-none" />
        <Reveal className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#E4C578] mb-3">
            <ShieldCheck className="w-4 h-4" />
            <span>CUSTOM CONSTRUCTION &amp; SITE SUPPORT ENQUIRIES</span>
          </div>

          <h2
            className="font-heading text-2xl sm:text-4xl font-bold tracking-tight text-white mb-4"
            style={{ textWrap: "balance" }}
          >
            Need Construction, JCB Hire, Shuttering or Material Support?
          </h2>

          <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-xl mx-auto mb-8">
            Share your project specifications, equipment durations, shuttering prop quantities, or material requirements directly with our team.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#0F2D4A] bg-[#E4C578] hover:bg-[#F1DFA9] rounded-xl shadow-md transition-colors"
            >
              <span>Submit an Enquiry</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <a
              href={`tel:${companyConfig.primaryPhone}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-wider text-white bg-white/12 hover:bg-white/20 border border-white/25 rounded-xl transition-colors"
            >
              <Phone className="w-4 h-4 text-[#E4C578]" />
              <span>Call {companyConfig.primaryPhoneDisplay}</span>
            </a>
          </div>
        </Reveal>
      </section>
    </div>
  );
};
