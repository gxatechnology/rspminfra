import React from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";

interface BreadcrumbItem {
  name: string;
  href?: string;
}

interface PageHeroProps {
  title: string;
  subtitle?: string;
  breadcrumbs: BreadcrumbItem[];
  badge?: string;
}

export const PageHero: React.FC<PageHeroProps> = ({
  title,
  subtitle,
  breadcrumbs,
  badge
}) => {
  return (
    <div className="relative bg-gradient-to-br from-[#F3F6FA] via-[#FAF9F6] to-[#F7F1E3] text-[#0F2D4A] py-12 sm:py-16 lg:py-20 overflow-hidden border-b border-slate-200/90">
      {/* Subtle Architectural Drafting Grid */}
      <div className="absolute inset-0 bg-architectural-grid opacity-80 pointer-events-none" />

      {/* Warm Soft Sunlit Accent Wash */}
      <div className="absolute -top-20 right-0 w-96 h-96 bg-[#B8862D]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 left-1/4 w-72 h-72 bg-[#1B4974]/8 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="mb-4">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs text-[#526071]">
            <li>
              <Link
                to="/"
                className="hover:text-[#9A6E20] transition-colors flex items-center gap-1 font-medium"
                aria-label="Home"
              >
                <Home className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Home</span>
              </Link>
            </li>
            {breadcrumbs.map((crumb, idx) => (
              <li key={idx} className="flex items-center gap-1.5">
                <ChevronRight className="w-3 h-3 text-slate-400" />
                {crumb.href ? (
                  <Link to={crumb.href} className="hover:text-[#9A6E20] transition-colors font-medium">
                    {crumb.name}
                  </Link>
                ) : (
                  <span className="text-[#9A6E20] font-semibold" aria-current="page">
                    {crumb.name}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        {/* Badge */}
        {badge && (
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/90 border border-[#B8862D]/25 text-[11px] font-semibold uppercase tracking-widest text-[#9A6E20] mb-3 shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[#B8862D]" />
            <span>{badge}</span>
          </div>
        )}

        {/* Title */}
        <h1
          className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0F2D4A] leading-[1.15] max-w-3xl"
          style={{ textWrap: "balance" }}
        >
          {title}
        </h1>

        {/* Subtitle */}
        {subtitle && (
          <p className="mt-4 text-sm sm:text-base lg:text-lg text-[#526071] max-w-2xl leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
};
