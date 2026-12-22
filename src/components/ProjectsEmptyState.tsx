import React from "react";
import { Link } from "react-router-dom";
import { Building2, MessageSquare, ArrowRight, ShieldCheck, Phone } from "lucide-react";
import { companyConfig } from "../config/company";

interface ProjectsEmptyStateProps {
  categoryName?: string;
}

export const ProjectsEmptyState: React.FC<ProjectsEmptyStateProps> = ({ categoryName }) => {
  return (
    <div className="bg-[#FAF9F6] rounded-2xl border border-slate-200/90 p-8 sm:p-14 text-center max-w-3xl mx-auto shadow-sm relative overflow-hidden">
      <div className="absolute inset-0 bg-architectural-grid opacity-50 pointer-events-none" />

      <div className="relative">
        <div className="w-16 h-16 rounded-2xl bg-white text-[#B8862D] border border-[#B8862D]/30 flex items-center justify-center mx-auto mb-6 shadow-md shadow-[#0F2D4A]/5">
          <Building2 className="w-8 h-8" />
        </div>

        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white border border-[#B8862D]/25 text-[#9A6E20] text-xs font-semibold uppercase tracking-wider mb-3 shadow-xs">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>RSPM Portfolio Notice</span>
        </div>

        <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#0F2D4A] mb-3">
          {categoryName && categoryName !== "All Projects"
            ? `${categoryName} Portfolio Updating Soon`
            : "Our Project Portfolio Will Be Updated Soon"}
        </h3>

        <p className="text-sm sm:text-base text-[#526071] leading-relaxed max-w-xl mx-auto mb-8">
          We are compiling verified project documentation, technical site records, and official architectural imagery for publication. Connect directly with our team to discuss your requirements or review our service capabilities.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <Link
            to="/contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-wider text-white bg-[#0F2D4A] hover:bg-[#163E64] rounded-lg shadow-sm transition-all"
          >
            <span>Discuss Your Project</span>
            <ArrowRight className="w-4 h-4 text-[#E4C578]" />
          </Link>

          <a
            href={`${companyConfig.whatsappLink}?text=${encodeURIComponent(
              "Hello RSPM Infrastructure, I would like to enquire about your upcoming projects and construction capabilities."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#0F2D4A] bg-white hover:bg-slate-50 border border-slate-300 rounded-lg transition-colors"
          >
            <MessageSquare className="w-4 h-4 text-[#20B358]" />
            <span>Connect via WhatsApp</span>
          </a>

          <a
            href={`tel:${companyConfig.primaryPhone}`}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#9A6E20] hover:text-[#0F2D4A] transition-colors"
          >
            <Phone className="w-4 h-4" />
            <span>Call Desk</span>
          </a>
        </div>
      </div>
    </div>
  );
};
