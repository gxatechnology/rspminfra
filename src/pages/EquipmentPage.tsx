import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, MessageSquare, Phone, Info, Check } from "lucide-react";
import {
  jcbSpotlightData,
  machineryEquipmentCatalog,
  shutteringSolutionsCatalog,
  confirmedBuildingMaterials
} from "../config/catalog";
import { companyConfig } from "../config/company";
import { PageHero } from "../components/PageHero";
import { SectionHeading } from "../components/SectionHeading";
import { CatalogCard } from "../components/CatalogCard";
import { SafeImage } from "../components/SafeImage";
import { Reveal, StaggerGrid, StaggerItem } from "../components/MotionPrimitives";

export const EquipmentPage: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <PageHero
        title="Construction Machinery, Shuttering & Building Materials"
        subtitle="Explore JCB earthmoving enquiries, welding & cutting machines, client-supplied adjustable steel props & Jack Munda, and building materials including Gitti, Balu, Morrum, and Shuttering Plywood."
        badge="EQUIPMENT & MATERIALS"
        breadcrumbs={[
          { name: "Services", href: "/services" },
          { name: "Equipment & Materials" }
        ]}
      />

      {/* JCB & Earthmoving Highlight */}
      <section className="py-16 sm:py-20 bg-[#FAF9F6] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <Reveal className="lg:col-span-6">
              <div className="relative rounded-2xl overflow-hidden shadow-lg aspect-[4/3] bg-slate-100 border border-slate-200">
                <SafeImage
                  src={jcbSpotlightData.image}
                  alt={jcbSpotlightData.imageAlt}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#0F2D4A]/90 text-[11px] font-semibold text-[#E4C578]">
                  <Info className="w-3.5 h-3.5" />
                  <span>Illustrative Image</span>
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6">
              <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#9A6E20] mb-2">
                Earthmoving Enquiries
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#0F2D4A] mb-4">
                {jcbSpotlightData.title}
              </h2>
              <p className="text-sm sm:text-base text-[#526071] leading-relaxed mb-5">
                {jcbSpotlightData.summary}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6">
                {jcbSpotlightData.applications.map((app) => (
                  <div key={app} className="flex items-center gap-2 text-xs sm:text-sm text-[#0F2D4A] font-medium">
                    <Check className="w-4 h-4 text-[#B8862D] shrink-0" />
                    <span>{app}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  to="/contact?enquiryType=Equipment%20Hire%20%2F%20Rental%20Enquiry&item=JCB%20%2F%20Backhoe%20Loader"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white bg-[#0F2D4A] hover:bg-[#163E64] rounded-xl transition-colors"
                >
                  <span>Enquire About JCB Hire</span>
                  <ArrowRight className="w-4 h-4 text-[#E4C578]" />
                </Link>
                <a
                  href={`${companyConfig.whatsappLink}?text=${encodeURIComponent(
                    "Hello RSPM Infrastructure, I would like to check JCB / equipment availability."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#0F2D4A] bg-white border border-slate-300 hover:bg-slate-50 rounded-xl transition-colors"
                >
                  <MessageSquare className="w-4 h-4 text-[#20B358]" />
                  <span>Contact for Equipment Availability</span>
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Machinery & Equipment Grid */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              label="EQUIPMENT CATALOGUE"
              title="Construction Machinery & Equipment"
              subtitle="All machinery hire and support requests are subject to availability confirmation with our team."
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

      {/* Shuttering & Formwork */}
      <section className="py-16 sm:py-20 bg-[#EEF2F6] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              label="CLIENT FORMWORK ASSETS"
              title="Shuttering & Formwork Solutions"
              subtitle="Actual client-supplied photographs of adjustable steel props, Jack Munda, and shuttering support pipes."
              align="center"
            />
          </Reveal>
          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {shutteringSolutionsCatalog.map((item) => (
              <StaggerItem key={item.id} className="h-full">
                <CatalogCard item={item} ctaLabel="Enquire Now" />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Building Materials */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              label="RAW MATERIALS"
              title="Construction & Building Materials"
              subtitle="Enquiry-based building materials for civil works, RCC concreting, site filling, and shuttering."
              align="center"
            />
          </Reveal>
          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {confirmedBuildingMaterials.map((mat) => (
              <StaggerItem key={mat.id} className="h-full">
                <CatalogCard item={mat} ctaLabel="Enquire for Availability" />
              </StaggerItem>
            ))}
          </StaggerGrid>

          <div className="text-center">
            <a
              href={`tel:${companyConfig.primaryPhone}`}
              className="inline-flex items-center gap-2 px-7 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-wider text-white bg-[#0F2D4A] hover:bg-[#163E64] rounded-xl shadow-sm transition-colors"
            >
              <Phone className="w-4 h-4 text-[#E4C578]" />
              <span>Call {companyConfig.primaryPhoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
