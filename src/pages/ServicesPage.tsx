import React from "react";
import { Link } from "react-router-dom";
import {
  CheckCircle2,
  ArrowRight,
  MessageSquare,
  Building2,
  HardHat,
  Home,
  Layers,
  Hammer,
  ClipboardCheck,
  ShieldCheck,
  Phone
} from "lucide-react";
import { servicesData } from "../config/services";
import { companyConfig } from "../config/company";
import { PageHero } from "../components/PageHero";
import { SafeImage } from "../components/SafeImage";
import { Reveal } from "../components/MotionPrimitives";

export const ServicesPage: React.FC = () => {
  const getIcon = (name: string) => {
    const props = { className: "w-4 h-4 text-[#9A6E20]" };
    switch (name) {
      case "Home":
        return <Home {...props} />;
      case "Building2":
        return <Building2 {...props} />;
      case "HardHat":
        return <HardHat {...props} />;
      case "Layers":
        return <Layers {...props} />;
      case "Hammer":
        return <Hammer {...props} />;
      case "ClipboardCheck":
        return <ClipboardCheck {...props} />;
      default:
        return <Building2 {...props} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <PageHero
        title="Our Construction & Infrastructure Services"
        subtitle="End-to-end residential, commercial, civil engineering, redevelopment, and project coordination capabilities tailored for Mumbai, Thane, and Maharashtra."
        badge="SERVICES & CAPABILITIES"
        breadcrumbs={[{ name: "Services" }]}
      />

      {/* Services Overview Quick Jump Bar */}
      <section className="bg-[#FAF9F6] py-7 border-b border-slate-200/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-[11px] font-semibold uppercase tracking-widest text-[#9A6E20] mb-3.5">
            Jump to Service Scope
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
            {servicesData.map((svc, idx) => (
              <a
                key={svc.id}
                href={`#${svc.id}`}
                className="px-3.5 py-2 rounded-full text-xs font-medium bg-white hover:bg-[#0F2D4A] hover:text-white text-[#0F2D4A] border border-slate-200 shadow-xs transition-colors"
              >
                <span className="text-[#9A6E20] font-semibold mr-1.5">0{idx + 1}.</span>
                {svc.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* DETAILED SERVICES SECTIONS */}
      <div className="divide-y divide-slate-200/90">
        {servicesData.map((service, index) => {
          const isEven = index % 2 === 1;

          return (
            <section
              key={service.id}
              id={service.id}
              className={`py-16 sm:py-24 scroll-mt-24 ${isEven ? "bg-[#FAF9F6]" : "bg-white"}`}
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                  {/* Text Column */}
                  <Reveal className={isEven ? "lg:order-2" : "lg:order-1"}>
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F8F0DC] border border-[#B8862D]/25 text-[#9A6E20] text-xs font-semibold uppercase tracking-wider mb-4">
                      {getIcon(service.iconName)}
                      <span>Service 0{index + 1}</span>
                    </div>

                    <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0F2D4A] leading-tight mb-4">
                      {service.title}
                    </h2>

                    <p className="text-sm sm:text-base text-[#526071] leading-relaxed mb-6">
                      {service.detailedDesc}
                    </p>

                    <div className="mb-7">
                      <h3 className="font-heading font-semibold text-xs uppercase tracking-wider text-[#0F2D4A] mb-3.5">
                        Key Capabilities &amp; Execution Scope
                      </h3>
                      <ul className="space-y-2.5">
                        {service.capabilities.map((cap, capIdx) => (
                          <li key={capIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#334155]">
                            <CheckCircle2 className="w-4 h-4 text-[#B8862D] shrink-0 mt-0.5" />
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className={`p-4 rounded-xl border border-slate-200/90 text-xs text-[#526071] mb-8 leading-relaxed ${isEven ? "bg-white" : "bg-[#FAF9F6]"}`}>
                      <strong className="text-[#0F2D4A] block mb-1">Standard &amp; Delivery Focus</strong>
                      {service.scopeHighlight}
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <Link
                        to={`/contact?service=${encodeURIComponent(service.title)}`}
                        className="inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white bg-[#0F2D4A] hover:bg-[#163E64] rounded-xl shadow-xs transition-colors"
                      >
                        <span>Enquire About {service.title}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#E4C578]" />
                      </Link>

                      <a
                        href={`${companyConfig.whatsappLink}?text=${encodeURIComponent(
                          `Hello RSPM Infrastructure, I would like to enquire specifically regarding your ${service.title} capabilities.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[#0F2D4A] bg-white hover:bg-slate-50 border border-slate-300 rounded-xl transition-colors"
                      >
                        <MessageSquare className="w-3.5 h-3.5 text-[#20B358]" />
                        <span>Quick WhatsApp</span>
                      </a>
                    </div>
                  </Reveal>

                  {/* Image Column */}
                  <Reveal delay={0.1} className={`relative ${isEven ? "lg:order-1" : "lg:order-2"}`}>
                    <div className="hidden sm:block absolute -inset-2.5 translate-x-2 translate-y-2 rounded-2xl border border-[#B8862D]/30 pointer-events-none" />
                    <div className="relative rounded-2xl overflow-hidden shadow-lg aspect-[16/11] bg-slate-100 border border-slate-200 group">
                      <SafeImage
                        src={service.illustrativeImage}
                        alt={service.title}
                        fallbackTitle={service.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <p className="mt-2.5 text-[11px] text-[#526071] text-center italic">
                      Representative illustration of {service.title.toLowerCase()} scope
                    </p>
                  </Reveal>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* END-OF-PAGE ENQUIRY CTA SECTION */}
      <section className="py-16 sm:py-20 bg-gradient-to-br from-[#0F2D4A] via-[#153B5E] to-[#1B4974] text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-architectural-dots opacity-35 pointer-events-none" />
        <Reveal className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#E4C578] mb-3">
            <ShieldCheck className="w-4 h-4" />
            <span>CUSTOM CONSTRUCTION REQUIREMENTS</span>
          </div>

          <h2
            className="font-heading text-2xl sm:text-4xl font-bold tracking-tight text-white mb-4"
            style={{ textWrap: "balance" }}
          >
            Need a Tailored Construction or Infrastructure Proposal?
          </h2>

          <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-xl mx-auto mb-8">
            Every project brings distinct site conditions, structural parameters, and delivery schedules. Connect with our engineering coordination desk to review your plans.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#0F2D4A] bg-[#E4C578] hover:bg-[#F1DFA9] rounded-xl shadow-md transition-colors"
            >
              <span>Request Detailed Quote</span>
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
