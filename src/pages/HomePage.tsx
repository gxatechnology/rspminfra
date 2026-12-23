import React from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import {
  ArrowRight,
  ShieldCheck,
  Phone,
  MessageSquare,
  MapPin,
  ExternalLink,
  Compass,
  FileText,
  Clock,
  Award,
  Building2,
  CheckCircle2,
  Mail,
  Wrench,
  Package,
  SlidersHorizontal
} from "lucide-react";
import { companyConfig } from "../config/company";
import { servicesData } from "../config/services";
import { projectsData } from "../config/projects";
import { SectionHeading } from "../components/SectionHeading";
import { ServiceCard } from "../components/ServiceCard";
import { ProjectCard } from "../components/ProjectCard";
import { ProjectsEmptyState } from "../components/ProjectsEmptyState";
import { SafeImage } from "../components/SafeImage";
import { Reveal, StaggerGrid, StaggerItem } from "../components/MotionPrimitives";

export const HomePage: React.FC = () => {
  // Select 6 representative cards across all 5 confirmed business pillars
  const featuredServiceIds = [
    "residential-construction",
    "commercial-construction",
    "civil-construction",
    "shuttering-work-formwork",
    "adjustable-steel-props-munda",
    "building-construction-materials"
  ];
  const featuredServices = servicesData.filter((s) => featuredServiceIds.includes(s.id));

  const approachFeatures = [
    {
      title: "Thoughtful Planning",
      desc: "Every development begins with detailed site assessment, structural clarity, and meticulous schedule alignment.",
      icon: Compass
    },
    {
      title: "Quality-Focused Execution",
      desc: "Consistent adherence to construction standards, shuttering alignment, and diligent on-site supervision.",
      icon: Award
    },
    {
      title: "Clear Communication",
      desc: "Transparent coordination between owners, contractors, material suppliers, and site engineers at every stage.",
      icon: FileText
    },
    {
      title: "Long-Term Value",
      desc: "Delivering resilient structures and dependable site support built for durability and functional strength.",
      icon: Clock
    }
  ];

  const sectors = [
    {
      title: "Residential & Commercial",
      desc: "Multi-storey apartments, bungalows, corporate office buildings, and functional commercial spaces.",
      image: "/assets/images/residential.jpg",
      link: "/services#residential-construction",
      tag: "Buildings"
    },
    {
      title: "Shuttering & Formwork",
      desc: "Shuttering work, adjustable steel props, Jack Munda support hardware, and shuttering plywood.",
      image: "/assets/images/client/shuttering-props-horizontal.jpg",
      link: "/services#shuttering-work-formwork",
      tag: "Formwork & Props"
    },
    {
      title: "Civil & Infrastructure",
      desc: "RCC structural frameworks, site grading, internal access roads, drainage, and civil contracting.",
      image: "/assets/images/infrastructure.jpg",
      link: "/services#civil-construction",
      tag: "Civil & Infra"
    },
    {
      title: "Materials & Site Support",
      desc: "Enquiry-based Gitti, Balu, Morrum, welding/cutting machines, JCB support, and site engineering.",
      image: "/assets/images/materials-aggregate.jpg",
      link: "/services#building-construction-materials",
      tag: "Materials & Equipment"
    }
  ];

  const processSteps = [
    {
      step: "01",
      title: "Initial Consultation",
      desc: "Reviewing your construction scope, shuttering needs, equipment enquiries, or site material requirements."
    },
    {
      step: "02",
      title: "Technical Planning",
      desc: "Aligning structural drawings, formwork staging plans, material estimates, and execution milestones."
    },
    {
      step: "03",
      title: "Site Execution & Support",
      desc: "Disciplined civil construction, shuttering setup, equipment coordination, and safety-first supervision."
    },
    {
      step: "04",
      title: "Inspection & Handover",
      desc: "Stage-wise quality verification, finishing checks, and structured handover led by our engineering team."
    }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[#FAF9F6]">
      {/* SECTION 1: SUNLIT ARCHITECTURAL HERO */}
      <section className="relative bg-gradient-to-br from-[#FAF9F6] via-white to-[#EEF3F8] overflow-hidden border-b border-slate-200/90">
        <div className="absolute inset-0 bg-architectural-grid opacity-80 pointer-events-none" />
        <div className="absolute -top-24 right-0 w-[34rem] h-[34rem] bg-[#B8862D]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 -left-24 w-[26rem] h-[26rem] bg-[#1F5282]/8 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 sm:pt-14 sm:pb-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Editorial Content (6 cols) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#B8862D]/30 shadow-xs text-[11px] sm:text-xs font-semibold uppercase tracking-widest text-[#9A6E20] mb-5">
                <span className="w-2 h-2 rounded-full bg-[#B8862D] shrink-0" />
                <span>Construction, Shuttering, Materials &amp; Engineering Solutions</span>
              </div>

              <h1
                className="font-heading font-extrabold tracking-tight text-[#0F2D4A] leading-[1.12] mb-5"
                style={{
                  fontSize: "clamp(2rem, 4.2vw + 0.7rem, 3.25rem)",
                  textWrap: "balance"
                }}
              >
                Building Strong Foundations.{" "}
                <span className="text-[#9A6E20] block mt-1">
                  Creating a Better Tomorrow.
                </span>
              </h1>

              <p className="text-sm sm:text-base lg:text-lg text-[#526071] leading-relaxed mb-7 max-w-xl">
                <strong className="font-semibold text-[#0F2D4A]">RSPM Infrastructure Private Limited</strong> delivers residential and commercial construction, civil contracting, shuttering &amp; adjustable prop solutions, site equipment support, building materials, and engineering coordination across Mumbai, Thane, and Maharashtra.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <Link
                  to="/services"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-wider text-white bg-[#0F2D4A] hover:bg-[#163E64] rounded-xl shadow-md shadow-[#0F2D4A]/15 transition-all hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#B8862D] group"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="w-4 h-4 text-[#E4C578] group-hover:translate-x-0.5 transition-transform" />
                </Link>

                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#0F2D4A] bg-white hover:bg-[#F3F1EB] border border-slate-300 rounded-xl shadow-xs transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8862D]"
                >
                  <span>Enquire Now</span>
                </Link>
              </div>

              {/* Trust & Location Info Strip */}
              <div className="mt-8 pt-6 border-t border-slate-200/90 grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs text-[#475569]">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#F8F0DC] flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-4 h-4 text-[#9A6E20]" />
                  </div>
                  <div>
                    <span className="block font-semibold text-[#0F2D4A]">RoC Mumbai Registered</span>
                    <span className="text-[11px] text-[#526071]">CIN: {companyConfig.cin}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#E8EFF6] flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 text-[#0F2D4A]" />
                  </div>
                  <div>
                    <span className="block font-semibold text-[#0F2D4A]">Vasai, Thane – 401208</span>
                    <span className="text-[11px] text-[#526071]">Maharashtra, India</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Visual Showcase (6 cols) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 relative"
            >
              <div className="hidden sm:block absolute -inset-3 translate-x-3 translate-y-3 rounded-2xl border-2 border-[#B8862D]/30 bg-gradient-to-br from-[#F8F0DC]/40 to-transparent pointer-events-none" />

              <div className="relative rounded-2xl overflow-hidden shadow-[0_24px_60px_-15px_rgba(15,45,74,0.22)] border border-white bg-white aspect-[16/11] sm:aspect-[16/10]">
                <SafeImage
                  src="/assets/images/hero_architecture.jpg"
                  alt="Modern Mumbai coastal urban skyline with residential and commercial high-rise towers"
                  className="w-full h-full object-cover object-center"
                  fallbackTitle="Mumbai Urban Construction & Infrastructure"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F2D4A]/55 via-transparent to-transparent pointer-events-none" />

                <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 p-3.5 sm:p-4 rounded-xl bg-white/92 backdrop-blur-md border border-white/80 shadow-lg">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-[#0F2D4A] text-[#E4C578] flex items-center justify-center shrink-0">
                        <Building2 className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-[#9A6E20]">
                          {companyConfig.tagline}
                        </p>
                        <p className="text-xs sm:text-sm font-heading font-bold text-[#0F2D4A]">
                          Construction · Shuttering · Materials · Site Support
                        </p>
                      </div>
                    </div>

                    <a
                      href={`tel:${companyConfig.primaryPhone}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F3F1EB] hover:bg-[#E8E4DA] text-xs font-semibold text-[#0F2D4A] transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#9A6E20]" />
                      <span>{companyConfig.primaryPhoneDisplay}</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 2: COMPANY INTRODUCTION (WHO WE ARE) */}
      <section className="py-16 sm:py-24 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <Reveal>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#9A6E20] mb-3">
                <span className="w-5 h-[1.5px] bg-[#B8862D]" />
                <span>WHO WE ARE</span>
              </div>

              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0F2D4A] leading-tight mb-5">
                Committed to Building with Purpose &amp; Engineering Discipline
              </h2>

              <div className="space-y-4 text-sm sm:text-base text-[#526071] leading-relaxed">
                <p>
                  <strong className="text-[#0F2D4A]">{companyConfig.legalName}</strong> is a Maharashtra-based corporate enterprise operating across residential and commercial construction, civil contracting, shuttering solutions, construction materials, and engineering coordination.
                </p>
                <p>
                  From RCC frameworks and formwork staging with adjustable steel props and Jack Munda hardware to essential civil materials and on-site engineering supervision, our team maintains practical execution discipline and transparent client communication.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-8">
                <div className="p-4 sm:p-5 rounded-xl bg-[#FAF9F6] border border-slate-200/80 hover:border-[#B8862D]/40 transition-colors">
                  <div className="flex items-center gap-2 mb-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#B8862D] shrink-0" />
                    <h3 className="font-heading font-bold text-sm text-[#0F2D4A]">
                      Execution &amp; Shuttering Support
                    </h3>
                  </div>
                  <p className="text-xs text-[#526071] leading-relaxed">
                    Integrated construction execution supported by shuttering systems, steel props, and material coordination.
                  </p>
                </div>

                <div className="p-4 sm:p-5 rounded-xl bg-[#FAF9F6] border border-slate-200/80 hover:border-[#B8862D]/40 transition-colors">
                  <div className="flex items-center gap-2 mb-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#B8862D] shrink-0" />
                    <h3 className="font-heading font-bold text-sm text-[#0F2D4A]">
                      Site Engineering Discipline
                    </h3>
                  </div>
                  <p className="text-xs text-[#526071] leading-relaxed">
                    Structured project management, drawing compliance, and safe site coordination across Maharashtra.
                  </p>
                </div>
              </div>

              <div className="pt-1">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#9A6E20] hover:text-[#0F2D4A] group transition-colors"
                >
                  <span>Meet Our Leadership &amp; Engineering Team</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.12} className="relative">
              <div className="hidden sm:block absolute -bottom-3 -right-3 w-44 h-44 border-2 border-[#B8862D]/30 rounded-2xl pointer-events-none" />

              <div className="relative rounded-2xl overflow-hidden shadow-xl aspect-[4/3] sm:aspect-[16/11] bg-slate-100 border border-slate-200">
                <SafeImage
                  src="/assets/images/coordination.jpg"
                  alt="Indian structural engineers reviewing construction blueprints at a sunlit urban building site"
                  className="w-full h-full object-cover"
                  fallbackTitle="Engineering & Project Oversight"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F2D4A]/45 via-transparent to-transparent pointer-events-none" />

                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-white/95 backdrop-blur-md border border-white/80 shadow-md">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="text-[10px] font-semibold text-[#9A6E20] uppercase tracking-wider">
                        Corporate Identity
                      </p>
                      <p className="font-heading font-bold text-xs sm:text-sm text-[#0F2D4A]">
                        {companyConfig.legalName}
                      </p>
                    </div>
                    <span className="px-2.5 py-1 rounded-md bg-[#F3F1EB] text-[11px] font-mono font-medium text-[#0F2D4A]">
                      {companyConfig.roc}
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 3: CORE SERVICES PREVIEW */}
      <section className="py-16 sm:py-24 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              label="WHAT WE DO"
              title="Construction, Shuttering & Material Solutions"
              subtitle="Comprehensive building construction, formwork & shuttering hardware, raw materials, site equipment enquiries, and engineering support."
              align="center"
            />
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {featuredServices.map((service, idx) => (
              <StaggerItem key={service.id} className="h-full">
                <ServiceCard service={service} index={idx} />
              </StaggerItem>
            ))}
          </StaggerGrid>

          <Reveal delay={0.1} className="mt-12 text-center">
            <Link
              to="/services"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-wider text-white bg-[#0F2D4A] hover:bg-[#163E64] rounded-xl shadow-sm hover:shadow-md transition-all group"
            >
              <span>View All 5 Service Categories &amp; Scopes</span>
              <ArrowRight className="w-4 h-4 text-[#E4C578] group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* SECTION 4: SHUTTERING, EQUIPMENT & MATERIALS SPOTLIGHT (WITH CLIENT IMAGES) */}
      <section className="py-16 sm:py-24 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              label="SHUTTERING, EQUIPMENT & MATERIALS"
              title="Formwork Hardware, Site Equipment & Raw Materials"
              subtitle="Supporting construction contractors and project sites across Maharashtra with shuttering systems, props, materials, and equipment enquiries."
              align="center"
            />
          </Reveal>

          {/* 3 Client-Provided Equipment Visual Cards */}
          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <StaggerItem>
              <div className="card-elevated bg-[#FAF9F6] rounded-2xl border border-slate-200/90 overflow-hidden shadow-sm h-full flex flex-col">
                <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                  <SafeImage
                    src="/assets/images/client/shuttering-props-horizontal.jpg"
                    alt="Adjustable steel shuttering props stacked for formwork support"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#9A6E20] mb-1">
                    Shuttering &amp; Formwork
                  </span>
                  <h3 className="font-heading font-bold text-base text-[#0F2D4A] mb-1.5">
                    Adjustable Steel Props &amp; Shuttering
                  </h3>
                  <p className="text-xs text-[#526071] leading-relaxed">
                    Telescopic steel shuttering props, shuttering work, and formwork staging materials available on project enquiry.
                  </p>
                </div>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="card-elevated bg-[#FAF9F6] rounded-2xl border border-slate-200/90 overflow-hidden shadow-sm h-full flex flex-col">
                <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                  <SafeImage
                    src="/assets/images/client/shuttering-props-vertical.jpg"
                    alt="Vertical steel shuttering props and slab support jacks"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#9A6E20] mb-1">
                    Support Hardware
                  </span>
                  <h3 className="font-heading font-bold text-base text-[#0F2D4A] mb-1.5">
                    Jack Munda &amp; Support Systems
                  </h3>
                  <p className="text-xs text-[#526071] leading-relaxed">
                    Munda / Jack Munda assemblies, shuttering materials, and shuttering plywood enquiries for RCC slab and beam casting.
                  </p>
                </div>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="card-elevated bg-[#FAF9F6] rounded-2xl border border-slate-200/90 overflow-hidden shadow-sm h-full flex flex-col">
                <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                  <SafeImage
                    src="/assets/images/client/formwork-support-pipes.jpg"
                    alt="Steel formwork support pipes and shuttering hardware"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#9A6E20] mb-1">
                    Site Support &amp; Hardware
                  </span>
                  <h3 className="font-heading font-bold text-base text-[#0F2D4A] mb-1.5">
                    Formwork &amp; Equipment Coordination
                  </h3>
                  <p className="text-xs text-[#526071] leading-relaxed">
                    Shuttering support items along with site equipment enquiries for welding machines, cutting machines, and JCB work.
                  </p>
                </div>
              </div>
            </StaggerItem>
          </StaggerGrid>

          {/* Compact Highlights Row: Equipment Enquiries & Raw Materials */}
          <Reveal delay={0.08}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="p-5 rounded-2xl bg-[#FAF9F6] border border-slate-200/90 flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-white border border-[#B8862D]/30 text-[#B8862D] flex items-center justify-center shrink-0">
                  <SlidersHorizontal className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-sm text-[#0F2D4A] mb-1">
                    Shuttering &amp; Formwork Items
                  </h4>
                  <p className="text-xs text-[#526071] leading-relaxed">
                    Shuttering work, adjustable steel props, Jack Munda, and shuttering plywood enquiries.
                  </p>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-[#FAF9F6] border border-slate-200/90 flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-white border border-[#B8862D]/30 text-[#B8862D] flex items-center justify-center shrink-0">
                  <Wrench className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-sm text-[#0F2D4A] mb-1">
                    Site Machinery Enquiries
                  </h4>
                  <p className="text-xs text-[#526071] leading-relaxed">
                    Requirement-based enquiries for welding machines, cutting machines, and JCB site equipment.
                  </p>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-[#FAF9F6] border border-slate-200/90 flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-white border border-[#B8862D]/30 text-[#B8862D] flex items-center justify-center shrink-0">
                  <Package className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-sm text-[#0F2D4A] mb-1">
                    Construction Raw Materials
                  </h4>
                  <p className="text-xs text-[#526071] leading-relaxed">
                    Gitti (crushed stone aggregate), Balu (construction sand), Morrum / Murum, and plywood.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 5: CONSTRUCTION SECTORS */}
      <section className="py-16 sm:py-24 bg-[#EEF2F6] border-b border-slate-200/80 relative overflow-hidden">
        <div className="absolute inset-0 bg-architectural-grid opacity-55 pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              label="DIVERSE EXPERTISE"
              title="Building Across Multiple Sectors"
              subtitle="From urban residential and commercial builds to shuttering hardware, raw materials, and civil engineering support."
              align="center"
            />
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {sectors.map((sec, idx) => (
              <StaggerItem key={idx} className="h-full">
                <div className="card-elevated group rounded-2xl overflow-hidden border border-slate-200/90 bg-white flex flex-col h-full hover:border-[#B8862D]/50 shadow-sm">
                  <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                    <SafeImage
                      src={sec.image}
                      alt={sec.title}
                      fallbackTitle={sec.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F2D4A]/45 via-transparent to-transparent" />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-white/95 backdrop-blur-sm text-[10px] font-semibold uppercase tracking-wider text-[#0F2D4A] shadow-xs">
                      {sec.tag}
                    </span>
                  </div>

                  <div className="p-5 sm:p-6 flex flex-col flex-1">
                    <h3 className="font-heading font-bold text-base sm:text-lg text-[#0F2D4A] group-hover:text-[#1F5282] transition-colors mb-2">
                      {sec.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#526071] leading-relaxed flex-1 mb-4">
                      {sec.desc}
                    </p>
                    <Link
                      to={sec.link}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#9A6E20] hover:text-[#0F2D4A] transition-colors group/link"
                    >
                      <span>View Capabilities</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* SECTION 6: OUR APPROACH */}
      <section className="py-16 sm:py-24 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              label="OUR VALUES & PHILOSOPHY"
              title="Built on Trust. Driven by Quality."
              subtitle="Our operational methodology combines sound engineering practices, site safety discipline, and clear client accountability."
              align="center"
            />
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
            {approachFeatures.map((feat, idx) => {
              const IconComp = feat.icon;
              return (
                <StaggerItem key={idx} className="h-full">
                  <div className="card-elevated h-full p-6 sm:p-7 rounded-2xl bg-[#FAF9F6] border border-slate-200/80 hover:border-[#B8862D]/50 flex flex-col">
                    <div className="w-11 h-11 rounded-xl bg-white border border-[#B8862D]/30 text-[#B8862D] shadow-xs flex items-center justify-center mb-5">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <h3 className="font-heading font-bold text-base sm:text-lg text-[#0F2D4A] mb-2">
                      {feat.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#526071] leading-relaxed flex-1">
                      {feat.desc}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* SECTION 7: PROJECTS PORTFOLIO */}
      <section className="py-16 sm:py-24 bg-[#FAF9F6] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              label="PORTFOLIO"
              title="Our Projects"
              subtitle="Presenting our structured development approach across residential, commercial, and civil infrastructure categories."
              align="center"
            />
          </Reveal>

          <Reveal delay={0.08}>
            {projectsData.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                {projectsData.slice(0, 3).map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            ) : (
              <ProjectsEmptyState />
            )}
          </Reveal>
        </div>
      </section>

      {/* SECTION 8: WORK PROCESS */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              label="METHODOLOGY"
              title="From Vision to Execution"
              subtitle="A clear, milestone-based construction workflow guiding projects from feasibility assessment to handover."
              align="center"
            />
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
            {processSteps.map((step) => (
              <StaggerItem key={step.step} className="h-full">
                <div className="card-elevated h-full bg-[#FAF9F6] p-6 sm:p-7 rounded-2xl border border-slate-200/90 shadow-sm relative flex flex-col">
                  <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-white border border-[#B8862D]/30 text-[#9A6E20] font-heading text-base font-extrabold mb-4 shadow-xs">
                    {step.step}
                  </div>
                  <h3 className="font-heading font-bold text-base sm:text-lg text-[#0F2D4A] mb-2">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#526071] leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* SECTION 9: EXECUTIVE ENQUIRY CTA */}
      <section className="py-16 sm:py-20 bg-gradient-to-br from-[#0F2D4A] via-[#153B5E] to-[#1B4974] text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-architectural-dots opacity-35 pointer-events-none" />
        <div className="absolute -top-20 right-1/4 w-96 h-96 bg-[#E4C578]/15 rounded-full blur-3xl pointer-events-none" />

        <Reveal className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#E4C578] mb-3">
            <span className="w-5 h-[1.5px] bg-[#E4C578]" />
            <span>START A CONVERSATION</span>
            <span className="w-5 h-[1.5px] bg-[#E4C578]" />
          </div>

          <h2
            className="font-heading text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-4"
            style={{ textWrap: "balance" }}
          >
            Planning Construction, Shuttering or Material Support?
          </h2>

          <p className="text-sm sm:text-base lg:text-lg text-slate-200 max-w-2xl mx-auto mb-8 leading-relaxed">
            Discuss your residential, commercial, civil contracting, shuttering props, site equipment, or building material enquiries directly with our team in Mumbai &amp; Thane.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#0F2D4A] bg-[#E4C578] hover:bg-[#F1DFA9] rounded-xl shadow-md transition-all hover:-translate-y-0.5"
            >
              <span>Request a Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <a
              href={`${companyConfig.whatsappLink}?text=${encodeURIComponent(companyConfig.prefilledWhatsAppMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-wider text-white bg-white/12 hover:bg-white/20 border border-white/25 rounded-xl backdrop-blur-sm transition-colors"
            >
              <MessageSquare className="w-4 h-4 text-[#4ADE80]" />
              <span>WhatsApp ({companyConfig.whatsappDisplay})</span>
            </a>
          </div>
        </Reveal>
      </section>

      {/* SECTION 10: CONTACT PREVIEW */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="bg-[#FAF9F6] rounded-2xl border border-slate-200/90 p-7 sm:p-11 shadow-sm">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-white border border-[#B8862D]/30 text-[#B8862D] flex items-center justify-center shrink-0 shadow-xs">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-sm text-[#0F2D4A] mb-1">
                      Registered Office
                    </h3>
                    <p className="text-xs sm:text-sm text-[#526071] leading-relaxed">
                      {companyConfig.registeredOffice.fullFormatted}
                    </p>
                    <a
                      href={companyConfig.googleMapsQueryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-[#9A6E20] hover:underline mt-2 font-semibold"
                    >
                      <span>View on Google Maps</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                {/* Direct Call, WhatsApp & Email */}
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-white border border-[#B8862D]/30 text-[#B8862D] flex items-center justify-center shrink-0 shadow-xs">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 space-y-1.5">
                    <h3 className="font-heading font-bold text-sm text-[#0F2D4A]">
                      Direct Contact Channels
                    </h3>
                    <div>
                      <span className="text-[11px] text-[#526071] block">Calling Number:</span>
                      <a
                        href={`tel:${companyConfig.primaryPhone}`}
                        className="text-base font-bold text-[#0F2D4A] hover:text-[#9A6E20] transition-colors"
                      >
                        {companyConfig.primaryPhoneDisplay}
                      </a>
                    </div>
                    <div>
                      <span className="text-[11px] text-[#526071] block">WhatsApp Desk:</span>
                      <a
                        href={`${companyConfig.whatsappLink}?text=${encodeURIComponent(companyConfig.prefilledWhatsAppMessage)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-semibold text-[#1B9C4C] hover:underline"
                      >
                        {companyConfig.whatsappDisplay}
                      </a>
                    </div>
                    <a
                      href={`mailto:${companyConfig.officialEmail}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9A6E20] hover:text-[#0F2D4A] transition-colors pt-0.5 break-all"
                    >
                      <Mail className="w-3.5 h-3.5 shrink-0" />
                      <span>{companyConfig.officialEmail}</span>
                    </a>
                  </div>
                </div>

                {/* Action Button */}
                <div className="flex flex-col gap-3 justify-center">
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-wider text-white bg-[#0F2D4A] hover:bg-[#163E64] rounded-xl shadow-sm transition-colors text-center"
                  >
                    <span>Submit an Enquiry</span>
                    <ArrowRight className="w-4 h-4 text-[#E4C578]" />
                  </Link>

                  <p className="text-center text-[11px] text-[#526071]">
                    Prompt response from our project &amp; equipment enquiry desk.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
