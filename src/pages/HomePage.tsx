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
  Mail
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
  const approachFeatures = [
    {
      title: "Thoughtful Planning",
      desc: "Every development begins with detailed site assessment, engineering feasibility, and meticulous architectural alignment.",
      icon: Compass
    },
    {
      title: "Quality-Focused Execution",
      desc: "Strict adherence to construction standards, verified building specifications, and diligent on-site supervision.",
      icon: Award
    },
    {
      title: "Clear Communication",
      desc: "Transparent coordination between owners, consultants, contractors, and clients at every project milestone.",
      icon: FileText
    },
    {
      title: "Long-Term Value",
      desc: "Delivering resilient structures engineered for durability, functional efficiency, and lasting asset strength.",
      icon: Clock
    }
  ];

  const sectors = [
    {
      title: "Residential Development",
      desc: "Modern multi-storey apartment complexes, residential buildings, and thoughtfully planned urban living spaces.",
      image: "/assets/images/residential.jpg",
      link: "/services#residential-construction",
      tag: "Housing & Apartments"
    },
    {
      title: "Commercial Workspaces",
      desc: "Corporate office towers, retail plazas, business centers, and durable commercial infrastructure.",
      image: "/assets/images/commercial.jpg",
      link: "/services#commercial-construction",
      tag: "Offices & Retail"
    },
    {
      title: "Civil Infrastructure",
      desc: "Access roads, stormwater drainage, utility networks, earthworks, and regional site servicing.",
      image: "/assets/images/infrastructure.jpg",
      link: "/services#infrastructure-development",
      tag: "Roads & Utilities"
    },
    {
      title: "Structural Engineering",
      desc: "Reinforced cement concrete (RCC) framing, deep foundations, steel fabrication, and civil contracting.",
      image: "/assets/images/structural.jpg",
      link: "/services#civil-construction",
      tag: "RCC & Contracting"
    }
  ];

  const processSteps = [
    {
      step: "01",
      title: "Initial Consultation",
      desc: "Evaluating your project vision, site parameters, municipal guidelines, and structural requirements."
    },
    {
      step: "02",
      title: "Project Planning",
      desc: "Preparing technical execution schedules, material specifications, milestone plans, and coordination workflows."
    },
    {
      step: "03",
      title: "Construction & Coordination",
      desc: "Disciplined ground execution, quality inspections, contractor supervision, and safety-first site oversight."
    },
    {
      step: "04",
      title: "Review & Handover",
      desc: "Thorough structural verification, finishing checks, punch-list closure, and structured project handover."
    }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[#FAF9F6]">
      {/* SECTION 1: SUNLIT ARCHITECTURAL HERO */}
      <section className="relative bg-gradient-to-br from-[#FAF9F6] via-white to-[#EEF3F8] overflow-hidden border-b border-slate-200/90">
        {/* Subtle Architectural Blueprint Grid */}
        <div className="absolute inset-0 bg-architectural-grid opacity-80 pointer-events-none" />
        {/* Warm Soft Sunlit Glow */}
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
              {/* Brand Eyebrow Pill */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#B8862D]/30 shadow-xs text-[11px] sm:text-xs font-semibold uppercase tracking-widest text-[#9A6E20] mb-5">
                <span className="w-2 h-2 rounded-full bg-[#B8862D] shrink-0" />
                <span>{companyConfig.tagline}</span>
              </div>

              {/* Headline */}
              <h1
                className="font-heading font-extrabold tracking-tight text-[#0F2D4A] leading-[1.12] mb-5"
                style={{
                  fontSize: "clamp(2rem, 4.2vw + 0.7rem, 3.35rem)",
                  textWrap: "balance"
                }}
              >
                Building Strong Foundations.{" "}
                <span className="text-[#9A6E20] block mt-1">
                  Creating a Better Tomorrow.
                </span>
              </h1>

              {/* Supporting Copy */}
              <p className="text-sm sm:text-base lg:text-lg text-[#526071] leading-relaxed mb-7 max-w-xl">
                <strong className="font-semibold text-[#0F2D4A]">RSPM Infrastructure Private Limited</strong> delivers disciplined residential, commercial, civil contracting, and urban infrastructure construction across Mumbai, Thane, and Maharashtra.
              </p>

              {/* CTA Actions */}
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
                  <span>Request Consultation</span>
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
                    <span className="text-[11px] text-[#526071]">Incorporated under Companies Act</span>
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
              {/* Subtle 3D Offset Architectural Brass Frame */}
              <div className="hidden sm:block absolute -inset-3 translate-x-3 translate-y-3 rounded-2xl border-2 border-[#B8862D]/30 bg-gradient-to-br from-[#F8F0DC]/40 to-transparent pointer-events-none" />

              {/* Main Hero Image Frame */}
              <div className="relative rounded-2xl overflow-hidden shadow-[0_24px_60px_-15px_rgba(15,45,74,0.22)] border border-white bg-white aspect-[16/11] sm:aspect-[16/10]">
                <SafeImage
                  src="/assets/images/hero_architecture.jpg"
                  alt="Modern Mumbai coastal urban skyline with residential and commercial high-rise towers"
                  className="w-full h-full object-cover object-center"
                  fallbackTitle="Mumbai Urban Construction & Infrastructure"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F2D4A]/55 via-transparent to-transparent pointer-events-none" />

                {/* Floating Frosted Glass Architectural Highlights Bar */}
                <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 p-3.5 sm:p-4 rounded-xl bg-white/92 backdrop-blur-md border border-white/80 shadow-lg">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-[#0F2D4A] text-[#E4C578] flex items-center justify-center shrink-0">
                        <Building2 className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-[#9A6E20]">
                          Core Focus Areas
                        </p>
                        <p className="text-xs sm:text-sm font-heading font-bold text-[#0F2D4A]">
                          Residential · Commercial · Civil &amp; Infra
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
            {/* Left: Editorial Copy */}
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
                  <strong className="text-[#0F2D4A]">RSPM Infrastructure Private Limited</strong> is a Maharashtra-based corporate enterprise operating across construction, civil contracting, and urban infrastructure development. Headquartered in Vasai, Thane, we bring structured project governance to modern residential, commercial, and civic spaces.
                </p>
                <p>
                  Whether executing multi-storey housing developments, business spaces, redevelopment upgrades, or foundational civil works, our focus remains grounded in reliable structural standards, safety compliance, and clear communication with clients and consultants.
                </p>
              </div>

              {/* Key Pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-8">
                <div className="p-4 sm:p-5 rounded-xl bg-[#FAF9F6] border border-slate-200/80 hover:border-[#B8862D]/40 transition-colors">
                  <div className="flex items-center gap-2 mb-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#B8862D] shrink-0" />
                    <h3 className="font-heading font-bold text-sm text-[#0F2D4A]">
                      Quality-Conscious Execution
                    </h3>
                  </div>
                  <p className="text-xs text-[#526071] leading-relaxed">
                    Adhering strictly to technical drawings, structural norms, and durable material benchmarks.
                  </p>
                </div>

                <div className="p-4 sm:p-5 rounded-xl bg-[#FAF9F6] border border-slate-200/80 hover:border-[#B8862D]/40 transition-colors">
                  <div className="flex items-center gap-2 mb-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#B8862D] shrink-0" />
                    <h3 className="font-heading font-bold text-sm text-[#0F2D4A]">
                      Responsible Planning
                    </h3>
                  </div>
                  <p className="text-xs text-[#526071] leading-relaxed">
                    Milestone-driven schedules, safe work sites, and transparent stakeholder coordination.
                  </p>
                </div>
              </div>

              <div className="pt-1">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#9A6E20] hover:text-[#0F2D4A] group transition-colors"
                >
                  <span>Discover Our Corporate Profile</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </Reveal>

            {/* Right: Architectural Visual with Light Glass Card */}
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

      {/* SECTION 3: CORE SERVICES (HIGHLIGHTED VISUAL + CONTENT CARDS) */}
      <section className="py-16 sm:py-24 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              label="WHAT WE DO"
              title="Construction & Infrastructure Solutions"
              subtitle="Comprehensive residential, commercial, civil contracting, redevelopment, and coordination services engineered for Maharashtra's urban environment."
              align="center"
            />
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {servicesData.map((service, idx) => (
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
              <span>Explore Detailed Service Specifications</span>
              <ArrowRight className="w-4 h-4 text-[#E4C578] group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* SECTION 4: OUR APPROACH */}
      <section className="py-16 sm:py-24 bg-white border-y border-slate-200/80">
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

      {/* SECTION 5: CONSTRUCTION SECTORS (AIRY SLATE-IVORY SHOWCASE) */}
      <section className="py-16 sm:py-24 bg-[#EEF2F6] border-b border-slate-200/80 relative overflow-hidden">
        <div className="absolute inset-0 bg-architectural-grid opacity-55 pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              label="DIVERSE EXPERTISE"
              title="Building Across Multiple Sectors"
              subtitle="From urban residential developments to commercial workspaces and civil infrastructure, we bring structured coordination across every discipline."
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

      {/* SECTION 6: PROJECTS PORTFOLIO */}
      <section className="py-16 sm:py-24 bg-white border-b border-slate-200/80">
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

      {/* SECTION 7: WORK PROCESS */}
      <section className="py-16 sm:py-24 bg-[#FAF9F6]">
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
                <div className="card-elevated h-full bg-white p-6 sm:p-7 rounded-2xl border border-slate-200/90 shadow-sm relative flex flex-col">
                  <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#F8F0DC] text-[#9A6E20] font-heading text-base font-extrabold mb-4">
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

      {/* SECTION 8: EXECUTIVE ENQUIRY CTA */}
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
            Planning a Construction or Infrastructure Project?
          </h2>

          <p className="text-sm sm:text-base lg:text-lg text-slate-200 max-w-2xl mx-auto mb-8 leading-relaxed">
            Discuss your residential, commercial, civil contracting, or redevelopment requirements directly with our team in Mumbai &amp; Thane.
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
              <span>WhatsApp Our Team</span>
            </a>
          </div>
        </Reveal>
      </section>

      {/* SECTION 9: CONTACT PREVIEW */}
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

                {/* Direct Phone */}
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-white border border-[#B8862D]/30 text-[#B8862D] flex items-center justify-center shrink-0 shadow-xs">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-sm text-[#0F2D4A] mb-1">
                      Direct Phone Support
                    </h3>
                    <p className="text-xs text-[#526071] mb-1">
                      Primary authorized business contact:
                    </p>
                    <a
                      href={`tel:${companyConfig.primaryPhone}`}
                      className="text-base sm:text-lg font-bold text-[#0F2D4A] hover:text-[#9A6E20] transition-colors"
                    >
                      {companyConfig.primaryPhoneDisplay}
                    </a>
                    <p className="text-[11px] text-[#526071] mt-1">
                      Available Mon – Sat during standard working hours
                    </p>
                    {companyConfig.officialEmail && (
                      <a
                        href={`mailto:${companyConfig.officialEmail}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9A6E20] hover:text-[#0F2D4A] transition-colors mt-2 break-all"
                      >
                        <Mail className="w-3.5 h-3.5 shrink-0" />
                        <span>{companyConfig.officialEmail}</span>
                      </a>
                    )}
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
                    Prompt response from our project coordination desk.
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
