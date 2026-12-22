import React, { useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { X, Phone, MessageSquare, ArrowRight, ShieldCheck, MapPin } from "lucide-react";
import { navigationItems, ctaButton } from "../config/navigation";
import { companyConfig } from "../config/company";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose }) => {
  const location = useLocation();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      closeButtonRef.current?.focus();
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024 && isOpen) {
        onClose();
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation Menu"
      className="fixed inset-0 z-50 flex flex-col bg-[#FAF9F6] text-[#0F2D4A] lg:hidden overflow-y-auto"
    >
      {/* Top Bar inside Mobile Drawer */}
      <div className="flex items-center justify-between px-4 sm:px-6 py-2.5 sm:py-3 border-b border-slate-200 bg-white">
        <Link to="/" onClick={onClose} className="flex items-center">
          <img
            src={companyConfig.headerLogoPath}
            alt={companyConfig.legalName}
            className="h-10 w-auto max-w-[136px] object-contain"
          />
        </Link>

        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="flex items-center justify-center min-w-[44px] min-h-[44px] p-2.5 rounded-lg bg-[#F3F1EB] text-[#0F2D4A] hover:bg-[#E8E4DA] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8862D]"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-5 py-6 space-y-1.5" aria-label="Mobile Navigation">
        <p className="px-3 text-[11px] font-semibold uppercase tracking-widest text-[#9A6E20] mb-3">
          Explore RSPM Infrastructure
        </p>
        {navigationItems.map((item) => {
          const isActive = location.pathname === item.href;
          return (
            <Link
              key={item.href}
              to={item.href}
              onClick={onClose}
              className={`flex items-center justify-between px-4 py-3.5 rounded-xl text-base font-medium transition-all ${
                isActive
                  ? "bg-white text-[#0F2D4A] font-semibold shadow-sm border-l-4 border-[#B8862D]"
                  : "text-[#334155] hover:text-[#0F2D4A] hover:bg-white/80"
              }`}
            >
              <span>{item.name}</span>
              <ArrowRight
                className={`w-4 h-4 transition-transform ${
                  isActive ? "text-[#B8862D] translate-x-0.5" : "text-slate-400"
                }`}
              />
            </Link>
          );
        })}

        {/* Primary CTA */}
        <div className="pt-5 mt-3 border-t border-slate-200/80">
          <Link
            to={ctaButton.href}
            onClick={onClose}
            className="flex items-center justify-center gap-2 w-full py-3.5 px-4 bg-[#0F2D4A] hover:bg-[#163E64] text-white font-semibold text-sm uppercase tracking-wider rounded-xl shadow-md transition-colors"
          >
            <span>{ctaButton.name}</span>
            <ArrowRight className="w-4 h-4 text-[#E4C578]" />
          </Link>
        </div>
      </nav>

      {/* Direct Contact Tray */}
      <div className="p-5 bg-white border-t border-slate-200 space-y-3.5">
        <div className="flex items-center gap-2 text-xs text-[#526071]">
          <ShieldCheck className="w-4 h-4 text-[#B8862D] shrink-0" />
          <span>RoC Mumbai Reg: {companyConfig.registrationNumber} · Active</span>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <a
            href={`tel:${companyConfig.primaryPhone}`}
            className="flex items-center justify-center gap-2 min-h-[44px] py-2.5 px-3 bg-[#0F2D4A] hover:bg-[#163E64] rounded-xl text-xs font-semibold text-white transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-[#E4C578]" />
            <span>Call Now</span>
          </a>

          <a
            href={`${companyConfig.whatsappLink}?text=${encodeURIComponent(companyConfig.prefilledWhatsAppMessage)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 min-h-[44px] py-2.5 px-3 bg-[#20B358] hover:bg-[#1B9C4C] rounded-xl text-xs font-semibold text-white transition-colors"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>WhatsApp</span>
          </a>
        </div>

        <div className="flex items-start gap-2 pt-1 text-[11px] text-[#526071]">
          <MapPin className="w-3.5 h-3.5 text-[#B8862D] shrink-0 mt-0.5" />
          <span>Vasai, Thane, Maharashtra – 401208</span>
        </div>
      </div>
    </div>
  );
};
