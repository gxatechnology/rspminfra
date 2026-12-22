import React from "react";
import { Link } from "react-router-dom";
import { Home, Building2 } from "lucide-react";
import { PageHero } from "../components/PageHero";

export const NotFoundPage: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <PageHero
        title="404 — Page Not Found"
        subtitle="The page you are looking for may have been moved, renamed, or does not exist."
        badge="ERROR 404"
        breadcrumbs={[{ name: "Page Not Found" }]}
      />

      <section className="py-20 sm:py-28 text-center bg-[#FAF9F6] flex-1">
        <div className="max-w-xl mx-auto px-4">
          <div className="w-16 h-16 rounded-2xl bg-white border border-[#B8862D]/30 text-[#B8862D] flex items-center justify-center mx-auto mb-6 shadow-md">
            <Building2 className="w-8 h-8" />
          </div>

          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#0F2D4A] mb-3">
            Lost Your Way on Site?
          </h2>

          <p className="text-sm text-[#526071] mb-8 leading-relaxed">
            We couldn't locate the requested page address. Please return to the homepage or explore our construction and infrastructure service categories.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-wider text-white bg-[#0F2D4A] hover:bg-[#163E64] rounded-xl shadow-xs transition-colors w-full sm:w-auto"
            >
              <Home className="w-4 h-4 text-[#E4C578]" />
              <span>Return to Homepage</span>
            </Link>

            <Link
              to="/services"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#0F2D4A] bg-white hover:bg-slate-50 border border-slate-300 rounded-xl transition-colors w-full sm:w-auto"
            >
              <span>Explore Services</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
