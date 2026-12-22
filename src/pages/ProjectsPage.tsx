import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { Filter, ArrowRight, ShieldCheck, MessageSquare } from "lucide-react";
import {
  projectsData,
  projectCategories,
  projectStatuses
} from "../config/projects";
import { companyConfig } from "../config/company";
import { PageHero } from "../components/PageHero";
import { ProjectCard } from "../components/ProjectCard";
import { ProjectsEmptyState } from "../components/ProjectsEmptyState";
import { Reveal } from "../components/MotionPrimitives";

export const ProjectsPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedStatus, setSelectedStatus] = useState<string>("all");

  const activeCategoryObj = projectCategories.find((c) => c.id === selectedCategory);

  const filteredProjects = useMemo(() => {
    return projectsData.filter((proj) => {
      const matchCat = selectedCategory === "all" || proj.category === selectedCategory;
      const matchStatus = selectedStatus === "all" || proj.status === selectedStatus;
      return matchCat && matchStatus;
    });
  }, [selectedCategory, selectedStatus]);

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <PageHero
        title="Our Projects"
        subtitle="Explore our residential, commercial, civil contracting, and infrastructure project portfolio across Mumbai, Thane, and Maharashtra."
        badge="PROJECT PORTFOLIO"
        breadcrumbs={[{ name: "Projects" }]}
      />

      {/* FILTER & PORTFOLIO SECTION */}
      <section className="py-12 sm:py-16 bg-[#FAF9F6] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#526071] mr-1.5 shrink-0 flex items-center gap-1">
                <Filter className="w-3.5 h-3.5 text-[#B8862D]" />
                <span>Sector:</span>
              </span>

              <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-slate-200 shadow-xs">
                {projectCategories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                      selectedCategory === cat.id
                        ? "bg-[#0F2D4A] text-white shadow-xs"
                        : "text-[#475569] hover:text-[#0F2D4A] hover:bg-slate-50"
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="project-status-filter" className="text-xs font-semibold uppercase tracking-wider text-[#526071]">
                Status:
              </label>
              <select
                id="project-status-filter"
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="px-3.5 py-2 text-xs font-medium rounded-xl bg-white border border-slate-200 text-[#0F2D4A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8862D]"
              >
                {projectStatuses.map((st) => (
                  <option key={st.id} value={st.id}>
                    {st.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <Reveal>
            {filteredProjects.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                {filteredProjects.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            ) : (
              <ProjectsEmptyState categoryName={activeCategoryObj?.label} />
            )}
          </Reveal>
        </div>
      </section>

      {/* PORTFOLIO INQUIRY INFORMATION */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="bg-gradient-to-br from-[#0F2D4A] via-[#153B5E] to-[#1B4974] text-white rounded-2xl p-8 sm:p-12 relative overflow-hidden shadow-lg">
              <div className="absolute inset-0 bg-architectural-dots opacity-30 pointer-events-none" />
              <div className="absolute top-0 right-0 w-80 h-80 bg-[#E4C578]/12 rounded-full blur-3xl pointer-events-none" />

              <div className="relative max-w-2xl">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#E4C578] mb-2.5">
                  <ShieldCheck className="w-4 h-4" />
                  <span>DIRECT PROJECT COLLABORATION</span>
                </div>

                <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-white mb-3">
                  Planning a Construction or Infrastructure Development?
                </h2>

                <p className="text-sm text-slate-200 leading-relaxed mb-6">
                  Whether you possess land parcels requiring site evaluation or need a dependable civil contracting partner for residential or commercial builds in Maharashtra, our coordination team is ready to discuss feasibility and timelines.
                </p>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#0F2D4A] bg-[#E4C578] hover:bg-[#F1DFA9] rounded-xl transition-colors"
                  >
                    <span>Submit Project Details</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>

                  <a
                    href={`${companyConfig.whatsappLink}?text=${encodeURIComponent(
                      "Hello RSPM Infrastructure, I would like to schedule a project consultation with your technical team."
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-wider text-white bg-white/12 hover:bg-white/20 border border-white/25 rounded-xl transition-colors"
                  >
                    <MessageSquare className="w-4 h-4 text-[#4ADE80]" />
                    <span>WhatsApp Consultation</span>
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
