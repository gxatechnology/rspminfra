import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, ArrowRight, Phone } from "lucide-react";
import { navigationItems, ctaButton } from "../config/navigation";
import { companyConfig } from "../config/company";
import { MobileMenu } from "./MobileMenu";

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 18);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-[0_8px_30px_rgba(15,45,74,0.08)] border-b border-slate-200/90 py-2"
            : "bg-white/98 backdrop-blur-sm border-b border-slate-200/70 py-2.5 sm:py-3"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-3 sm:gap-4 min-h-[56px] sm:min-h-[62px]">
            {/* LEFT ZONE: Original RSPM Logo (cleanly framed on white, zero distortion) */}
            <Link
              to="/"
              className="flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8862D] rounded-md shrink-0 py-0.5"
              aria-label="RSPM Infrastructure Private Limited - Home"
            >
              <img
                src={companyConfig.headerLogoPath}
                alt={companyConfig.legalName}
                className="h-10 sm:h-12 w-auto max-w-[136px] sm:max-w-[162px] object-contain transition-transform duration-200 group-hover:scale-[1.02]"
              />
              <div className="hidden 2xl:block border-l border-slate-200 pl-3 leading-tight">
                <span className="block font-heading text-xs font-bold tracking-tight text-[#0F2D4A]">
                  RSPM Infrastructure
                </span>
                <span className="block text-[10px] font-medium uppercase tracking-widest text-[#9A6E20]">
                  Mumbai · Maharashtra
                </span>
              </div>
            </Link>

            {/* CENTER ZONE: Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-1.5" aria-label="Main Navigation">
              {navigationItems.map((item) => {
                const isActive = location.pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    to={item.href}
                    className={`px-3.5 py-2 text-sm font-medium rounded-lg transition-all relative ${
                      isActive
                        ? "text-[#0F2D4A] font-semibold bg-[#F3F1EB]/90"
                        : "text-[#475569] hover:text-[#0F2D4A] hover:bg-slate-100/70"
                    }`}
                  >
                    <span>{item.name}</span>
                    {isActive && (
                      <span className="absolute bottom-1 left-3.5 right-3.5 h-0.5 bg-[#B8862D] rounded-full" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* RIGHT ZONE: Desktop Phone + Primary CTA */}
            <div className="hidden lg:flex items-center gap-3 shrink-0">
              <a
                href={`tel:${companyConfig.primaryPhone}`}
                className="hidden xl:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#0F2D4A] hover:text-[#9A6E20] rounded-lg hover:bg-[#F3F1EB]/80 transition-colors"
                aria-label={`Call ${companyConfig.primaryPhoneDisplay}`}
              >
                <Phone className="w-3.5 h-3.5 text-[#B8862D]" />
                <span>{companyConfig.primaryPhoneDisplay}</span>
              </a>

              <Link
                to={ctaButton.href}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white bg-[#0F2D4A] hover:bg-[#163E64] rounded-lg shadow-sm hover:shadow-md transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#B8862D] group"
              >
                <span>{ctaButton.name}</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#E4C578] group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>

            {/* MOBILE HAMBURGER BUTTON: Right side */}
            <div className="flex items-center gap-2 lg:hidden">
              <a
                href={`tel:${companyConfig.primaryPhone}`}
                aria-label={`Call ${companyConfig.primaryPhoneDisplay}`}
                className="flex items-center justify-center min-w-[44px] min-h-[44px] p-2.5 text-[#0F2D4A] hover:text-[#9A6E20] hover:bg-[#F3F1EB] rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8862D]"
              >
                <Phone className="w-5 h-5" />
              </a>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={mobileMenuOpen}
                className="flex items-center justify-center min-w-[44px] min-h-[44px] p-2.5 text-[#0F2D4A] bg-[#F3F1EB] hover:bg-[#E8E4DA] rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8862D]"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />
    </>
  );
};
