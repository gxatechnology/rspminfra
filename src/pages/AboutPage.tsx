import React from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  Building,
  Target,
  Compass,
  CheckCircle2,
  ArrowRight,
  Briefcase
} from "lucide-react";
import { companyConfig } from "../config/company";
import { PageHero } from "../components/PageHero";
import { SectionHeading } from "../components/SectionHeading";
import { SafeImage } from "../components/SafeImage";
import { Reveal, StaggerGrid, StaggerItem } from "../components/MotionPrimitives";

export const AboutPage: React.FC = () => {
  const coreValues = [
    {
      title: "Integrity",
      desc: "Upholding uncompromising ethical standards, transparent contractual terms, and honesty in all stakeholder relationships."
    },
    {
      title: "Quality",
      desc: "Dedication to standard construction practices, verified material specifications, and quality-conscious workmanship."
    },
    {
      title: "Accountability",
      desc: "Taking active ownership of project milestones, site safety requirements, and delivery commitments."
    },
    {
      title: "Collaboration",
      desc: "Working in close alignment with clients, architects, structural consultants, and specialized site teams."
    },
    {
      title: "Continuous Improvement",
      desc: "Adopting practical construction methodologies, proactive site coordination workflows, and workplace safety protocols."
    }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <PageHero
        title="About RSPM Infrastructure"
        subtitle="A Mumbai & Maharashtra-based construction, shuttering, building material, and civil engineering enterprise built on structural durability and responsible planning."
        badge="WHO WE ARE"
        breadcrumbs={[{ name: "About Us" }]}
      />

      {/* SECTION 1: COMPANY OVERVIEW */}
      <section className="py-16 sm:py-24 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <Reveal>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#9A6E20] mb-3">
                <span className="w-5 h-[1.5px] bg-[#B8862D]" />
                <span>OUR BACKGROUND</span>
              </div>

              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0F2D4A] leading-tight mb-6">
                Dedicated to Structural Integrity and Measured Growth
              </h2>

              <div className="space-y-4 text-sm sm:text-base text-[#526071] leading-relaxed">
                <p>
                  <strong className="text-[#0F2D4A]">{companyConfig.legalName}</strong> is an Indian corporate enterprise incorporated under the Companies Act and registered with the Registrar of Companies ({companyConfig.roc}). Headquartered in Vasai, Thane, Maharashtra, the company operates across residential construction, commercial buildings, civil contracting, and infrastructure-related development.
                </p>
                <p>
                  Alongside core building and civil works, our operational scope supports active construction sites with shuttering work, adjustable steel props, Jack Munda and formwork support items, building raw materials (Gitti, Balu, Morrum, and shuttering plywood), site equipment enquiries, and technical engineering coordination.
                </p>
                <p>
                  Guided by our ethos of <em>"Building Tomorrow, Together,"</em> we combine practical ground supervision with transparent client communication to deliver durable, safety-conscious execution across Maharashtra.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-200/80 flex flex-wrap items-center gap-5 text-xs text-[#475569]">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#B8862D] shrink-0" />
                  <span>
                    CIN: <strong className="font-mono text-[#0F2D4A]">{companyConfig.cin}</strong>
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Building className="w-4 h-4 text-[#B8862D] shrink-0" />
                  <span>Registered in Maharashtra, India</span>
                </div>
              </div>
            </Reveal>

            {/* Visual Column */}
            <Reveal delay={0.12} className="relative">
              <div className="hidden sm:block absolute -top-3 -right-3 w-40 h-40 border-2 border-[#B8862D]/30 rounded-2xl pointer-events-none" />

              <div className="relative rounded-2xl overflow-hidden shadow-xl aspect-[4/3] bg-slate-100 border border-slate-200">
                <SafeImage
                  src="/assets/images/who_we_are_civil.jpg"
                  alt="Mumbai coastal civil infrastructure and urban skyline at golden hour"
                  className="w-full h-full object-cover"
                  fallbackTitle="Civil Engineering & Infrastructure Planning"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F2D4A]/45 via-transparent to-transparent pointer-events-none" />
              </div>

              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:-left-5 bg-white/95 backdrop-blur-md text-[#0F2D4A] p-4 sm:p-5 rounded-xl border border-slate-200 shadow-lg max-w-xs">
                <p className="text-[10px] uppercase tracking-widest text-[#9A6E20] font-semibold">
                  Corporate Motto
                </p>
                <p className="font-heading font-bold text-sm sm:text-base mt-1 text-[#0F2D4A]">
                  "{companyConfig.tagline}"
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 2: VISION & MISSION */}
      <section className="py-16 sm:py-24 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              label="PURPOSE & DIRECTION"
              title="Vision & Mission"
              subtitle="Guiding our operational standards, engineering execution, and client relationships."
              align="center"
            />
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <StaggerItem className="h-full">
              <div className="card-elevated h-full bg-white p-8 sm:p-10 rounded-2xl border border-slate-200/90 shadow-sm relative flex flex-col">
                <div className="w-12 h-12 rounded-xl bg-[#F8F0DC] text-[#9A6E20] border border-[#B8862D]/25 flex items-center justify-center mb-6">
                  <Target className="w-6 h-6" />
                </div>

                <h3 className="font-heading text-xl font-bold text-[#0F2D4A] mb-3">
                  Our Vision
                </h3>

                <blockquote className="text-base sm:text-lg font-medium text-[#0F2D4A] leading-relaxed italic border-l-2 border-[#B8862D] pl-4 py-1 flex-1">
                  "To contribute to thoughtfully planned, durable and responsible built environments."
                </blockquote>

                <p className="mt-4 text-xs sm:text-sm text-[#526071] leading-relaxed">
                  Shaping residential, commercial, and civic structures across Maharashtra that stand resilient across decades through disciplined planning.
                </p>
              </div>
            </StaggerItem>

            <StaggerItem className="h-full">
              <div className="card-elevated h-full bg-white p-8 sm:p-10 rounded-2xl border border-slate-200/90 shadow-sm relative flex flex-col">
                <div className="w-12 h-12 rounded-xl bg-[#E8EFF6] text-[#0F2D4A] border border-[#0F2D4A]/15 flex items-center justify-center mb-6">
                  <Compass className="w-6 h-6" />
                </div>

                <h3 className="font-heading text-xl font-bold text-[#0F2D4A] mb-3">
                  Our Mission
                </h3>

                <blockquote className="text-base sm:text-lg font-medium text-[#0F2D4A] leading-relaxed italic border-l-2 border-[#B8862D] pl-4 py-1 flex-1">
                  "To approach construction and infrastructure work through careful planning, quality-conscious execution and collaborative relationships."
                </blockquote>

                <p className="mt-4 text-xs sm:text-sm text-[#526071] leading-relaxed">
                  Translating client requirements into dependable physical assets while maintaining transparent milestone coordination at every step.
                </p>
              </div>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>

      {/* SECTION 3: CORE VALUES */}
      <section className="py-16 sm:py-24 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              label="FOUNDATIONAL PILLARS"
              title="Our Core Values"
              subtitle="Five principles that define how we build, how we operate, and how we collaborate with every client."
              align="center"
            />
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {coreValues.map((val, idx) => (
              <StaggerItem key={idx} className="h-full">
                <div className="card-elevated h-full bg-[#FAF9F6] p-6 sm:p-8 rounded-2xl border border-slate-200/80 hover:border-[#B8862D]/50 transition-colors flex flex-col">
                  <div className="flex items-center gap-2.5 mb-3">
                    <CheckCircle2 className="w-5 h-5 text-[#B8862D] shrink-0" />
                    <h3 className="font-heading font-bold text-lg text-[#0F2D4A]">
                      {val.title}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-[#526071] leading-relaxed">
                    {val.desc}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* SECTION 4: LEADERSHIP & MANAGEMENT TEAM */}
      <section className="py-16 sm:py-24 bg-[#EEF2F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              label="GOVERNANCE & EXECUTION"
              title="Leadership & Management Team"
              subtitle="Corporate leadership and project execution personnel guiding RSPM Infrastructure Private Limited."
              align="center"
            />
          </Reveal>

          {/* Board of Directors */}
          <div className="mb-12">
            <p className="text-center text-xs font-semibold uppercase tracking-widest text-[#9A6E20] mb-6">
              Board of Directors
            </p>

            <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto items-stretch">
              {companyConfig.directors.map((director) => {
                const hasApprovedPhoto = Boolean(director.showPhoto && director.photoPath);

                if (hasApprovedPhoto) {
                  return (
                    <StaggerItem key={director.id} className="h-full">
                      <div className="card-elevated h-full bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-sm flex flex-col sm:flex-row">
                        {/* Approved Portrait Frame */}
                        <div className="sm:w-48 md:w-52 shrink-0 bg-[#FAF9F6] overflow-hidden border-b sm:border-b-0 sm:border-r border-slate-200/80 aspect-[4/4] sm:aspect-auto">
                          <img
                            src={director.photoPath!}
                            alt={`${director.name} - ${director.role}`}
                            className="w-full h-full object-cover object-top"
                          />
                        </div>

                        {/* Director Details */}
                        <div className="p-6 sm:p-7 flex flex-col justify-center text-center sm:text-left flex-1">
                          <span className="inline-flex self-center sm:self-start items-center px-3 py-1 rounded-full bg-[#F8F0DC] text-[11px] uppercase tracking-wider text-[#9A6E20] font-semibold mb-3 border border-[#B8862D]/25">
                            {director.role}
                          </span>

                          <h3 className="font-heading font-bold text-lg sm:text-xl text-[#0F2D4A] mb-2">
                            {director.name}
                          </h3>

                          <div className="w-10 h-[2px] bg-[#B8862D] mx-auto sm:mx-0 mb-3" />

                          <p className="text-xs text-[#526071] leading-relaxed">
                            {companyConfig.legalName}
                          </p>
                        </div>
                      </div>
                    </StaggerItem>
                  );
                }

                // Managing Director: strictly elegant text-only executive card (no image, avatar, silhouette, or placeholder)
                return (
                  <StaggerItem key={director.id} className="h-full">
                    <div className="card-elevated h-full bg-white rounded-2xl border border-slate-200/90 shadow-sm p-8 sm:p-10 flex flex-col items-center justify-center text-center relative overflow-hidden">
                      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#0F2D4A] via-[#B8862D] to-[#0F2D4A]" />

                      <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#F8F0DC] text-[11px] uppercase tracking-wider text-[#9A6E20] font-semibold mb-3.5 border border-[#B8862D]/25">
                        {director.role}
                      </span>

                      <h3 className="font-heading font-bold text-xl sm:text-2xl text-[#0F2D4A] mb-3">
                        {director.name}
                      </h3>

                      <div className="w-12 h-[2px] bg-[#B8862D] mb-3" />

                      <p className="text-xs text-[#526071] leading-relaxed">
                        {companyConfig.legalName}
                      </p>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerGrid>
          </div>

          {/* Project & Engineering Team */}
          <div className="max-w-4xl mx-auto pt-4">
            <p className="text-center text-xs font-semibold uppercase tracking-widest text-[#9A6E20] mb-6">
              Project &amp; Engineering Team
            </p>

            <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
              {companyConfig.teamMembers.map((member) => {
                const hasApprovedPhoto = Boolean(member.showPhoto && member.photoPath);

                return (
                  <StaggerItem key={member.id} className="h-full">
                    <div className="card-elevated h-full bg-white rounded-2xl border border-slate-200/90 shadow-sm p-7 sm:p-8 flex flex-col items-center justify-center text-center relative overflow-hidden">
                      <div className="absolute top-0 left-0 right-0 h-0.5 bg-[#B8862D]/60" />

                      {hasApprovedPhoto && (
                        <div className="w-24 h-24 rounded-full overflow-hidden mb-4 border-2 border-[#B8862D]/35 shadow-sm">
                          <img
                            src={member.photoPath!}
                            alt={`${member.name} - ${member.role}`}
                            className="w-full h-full object-cover object-top"
                          />
                        </div>
                      )}

                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E8EFF6] text-[11px] uppercase tracking-wider text-[#0F2D4A] font-semibold mb-3">
                        <Briefcase className="w-3 h-3 text-[#B8862D]" />
                        <span>{member.role}</span>
                      </span>

                      <h3 className="font-heading font-bold text-lg sm:text-xl text-[#0F2D4A] mb-2">
                        {member.name}
                      </h3>

                      <p className="text-xs text-[#526071]">
                        {companyConfig.shortName}
                      </p>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerGrid>
          </div>

          <p className="text-center text-xs text-[#526071] mt-9 max-w-md mx-auto">
            Corporate appointments registered with the Ministry of Corporate Affairs, {companyConfig.roc}.
          </p>
        </div>
      </section>

      {/* SECTION 5: CORPORATE INFORMATION TABLE */}
      <section className="py-16 sm:py-24 bg-white border-t border-slate-200/80">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              label="STATUTORY PARTICULARS"
              title="Corporate & Legal Registration"
              subtitle="Official corporate registration details for statutory compliance and client verification."
              align="center"
            />
          </Reveal>

          <Reveal delay={0.08}>
            <div className="bg-[#FAF9F6] rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
              <dl className="divide-y divide-slate-200/90 text-sm">
                <div className="px-6 py-4 sm:grid sm:grid-cols-3 sm:gap-4 bg-white">
                  <dt className="font-semibold text-[#0F2D4A]">Company Name</dt>
                  <dd className="mt-1 text-[#475569] sm:col-span-2 sm:mt-0 font-medium">
                    {companyConfig.legalName}
                  </dd>
                </div>

                <div className="px-6 py-4 sm:grid sm:grid-cols-3 sm:gap-4">
                  <dt className="font-semibold text-[#0F2D4A]">Corporate Identification Number (CIN)</dt>
                  <dd className="mt-1 sm:col-span-2 sm:mt-0 font-mono text-[#0F2D4A] font-semibold">
                    {companyConfig.cin}
                  </dd>
                </div>

                <div className="px-6 py-4 sm:grid sm:grid-cols-3 sm:gap-4 bg-white">
                  <dt className="font-semibold text-[#0F2D4A]">Registration Number</dt>
                  <dd className="mt-1 text-[#475569] sm:col-span-2 sm:mt-0 font-mono">
                    {companyConfig.registrationNumber}
                  </dd>
                </div>

                <div className="px-6 py-4 sm:grid sm:grid-cols-3 sm:gap-4">
                  <dt className="font-semibold text-[#0F2D4A]">Incorporation Date</dt>
                  <dd className="mt-1 text-[#475569] sm:col-span-2 sm:mt-0">
                    {companyConfig.incorporationDate}
                  </dd>
                </div>

                <div className="px-6 py-4 sm:grid sm:grid-cols-3 sm:gap-4 bg-white">
                  <dt className="font-semibold text-[#0F2D4A]">Company Category &amp; Status</dt>
                  <dd className="mt-1 text-[#475569] sm:col-span-2 sm:mt-0 flex items-center gap-2">
                    <span>{companyConfig.companyType}</span>
                    <span className="text-slate-300">·</span>
                    <span className="text-emerald-700 font-semibold">{companyConfig.companyStatus}</span>
                  </dd>
                </div>

                <div className="px-6 py-4 sm:grid sm:grid-cols-3 sm:gap-4">
                  <dt className="font-semibold text-[#0F2D4A]">Registrar of Companies</dt>
                  <dd className="mt-1 text-[#475569] sm:col-span-2 sm:mt-0">
                    {companyConfig.roc}
                  </dd>
                </div>

                <div className="px-6 py-4 sm:grid sm:grid-cols-3 sm:gap-4 bg-white">
                  <dt className="font-semibold text-[#0F2D4A]">Registered Office Address</dt>
                  <dd className="mt-1 text-[#475569] sm:col-span-2 sm:mt-0 leading-relaxed">
                    {companyConfig.registeredOffice.fullFormatted}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-10 text-center">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-wider text-white bg-[#0F2D4A] hover:bg-[#163E64] rounded-xl shadow-sm transition-colors"
              >
                <span>Connect with Our Team</span>
                <ArrowRight className="w-4 h-4 text-[#E4C578]" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
