import React, { useState, useEffect } from "react";
import { Phone, ArrowUp } from "lucide-react";
import { companyConfig } from "../config/company";

/**
 * Branded Sticky Floating Contact Dock (Call + WhatsApp) + Back-to-Top Control.
 * Touch-friendly, responsive across 320px–1920px, and positioned cleanly without obstructing content.
 */
export const StickyContactDock: React.FC = () => {
  const [showBackToTop, setShowBackToTop] = useState(false);

  const whatsappUrl = `${companyConfig.whatsappLink}?text=${encodeURIComponent(
    companyConfig.prefilledWhatsAppMessage
  )}`;

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 360);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth"
    });
  };

  return (
    <div
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-row items-center gap-2 pointer-events-none"
      aria-label="Quick Contact Actions"
    >
      {/* Back to Top Button (inline left of the contact dock so vertical height stays compact and clears footer text) */}
      {showBackToTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll back to top of page"
          className="pointer-events-auto flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/95 hover:bg-[#0F2D4A] text-[#0F2D4A] hover:text-white border border-slate-200/90 hover:border-[#0F2D4A] shadow-lg shadow-[#0F2D4A]/10 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8862D]"
        >
          <ArrowUp className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>
      )}

      {/* Compact Branded Sticky Call + WhatsApp Action Group */}
      <div className="pointer-events-auto flex items-center gap-2 p-1.5 rounded-full bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-xl shadow-[#0F2D4A]/15">
        {/* Sticky Direct Call Button */}
        <a
          href={`tel:${companyConfig.primaryPhone}`}
          aria-label={`Call RSPM Infrastructure at ${companyConfig.primaryPhoneDisplay}`}
          className="inline-flex items-center justify-center gap-2 h-11 px-3.5 sm:px-4 rounded-full bg-[#0F2D4A] hover:bg-[#163E64] text-white text-xs font-semibold tracking-wide transition-all duration-200 hover:shadow-md active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#B8862D]"
        >
          <Phone className="w-4 h-4 text-[#E4C578] shrink-0" />
          <span className="inline">Call</span>
        </a>

        {/* Sticky WhatsApp Button */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Chat with RSPM Infrastructure on WhatsApp (${companyConfig.whatsappDisplay})`}
          className="inline-flex items-center justify-center gap-2 h-11 px-3.5 sm:px-4 rounded-full bg-[#20B358] hover:bg-[#1B9C4C] text-white text-xs font-semibold tracking-wide shadow-sm transition-all duration-200 hover:shadow-md active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#20B358]"
        >
          <svg
            className="w-4 h-4 fill-white shrink-0"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
          </svg>
          <span className="inline">WhatsApp</span>
        </a>
      </div>
    </div>
  );
};
