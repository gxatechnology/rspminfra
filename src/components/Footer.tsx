import React from "react";
import { Link } from "react-router-dom";
import { Phone, MessageSquare, MapPin, Mail, ExternalLink, ShieldCheck, ArrowRight } from "lucide-react";
import { companyConfig } from "../config/company";
import { navigationItems } from "../config/navigation";

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const servicesList = [
    { name: "Residential & Commercial Construction", href: "/services#residential-construction" },
    { name: "Civil & Infrastructure Works", href: "/services#civil-construction" },
    { name: "Shuttering & Formwork Solutions", href: "/services#shuttering-work-formwork" },
    { name: "Adjustable Props & Jack Munda", href: "/services#adjustable-steel-props-munda" },
    { name: "Machinery & Site Equipment", href: "/services#machinery-site-equipment" },
    { name: "Building Materials (Gitti, Balu, Morrum)", href: "/services#building-construction-materials" },
    { name: "Engineering & Project Support", href: "/services#project-coordination" }
  ];

  return (
    <footer className="bg-[#0F2D4A] text-white border-t border-[#1F5282]/40" aria-label="Corporate Footer">
      {/* Top Brushed Brass Accent Line */}
      <div className="h-1 w-full bg-gradient-to-r from-[#B8862D]/30 via-[#E4C578] to-[#B8862D]/30" />

      {/* Main Footer Content (generous bottom padding so floating contact dock never overlaps footer links or credit line) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-16 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* COLUMN 1: Brand & Corporate Overview */}
          <div className="space-y-4">
            <Link
              to="/"
              className="inline-block group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E4C578] rounded-md"
            >
              <div className="bg-white px-3 py-1.5 rounded-lg shadow-sm inline-flex items-center justify-center transition-transform group-hover:scale-[1.02]">
                <img
                  src={companyConfig.headerLogoPath}
                  alt={companyConfig.legalName}
                  className="h-11 w-auto max-w-[170px] object-contain"
                />
              </div>
            </Link>

            <p className="text-xs uppercase tracking-widest text-[#E4C578] font-semibold">
              {companyConfig.tagline}
            </p>

            <p className="text-sm text-slate-200/85 leading-relaxed">
              RSPM Infrastructure Private Limited is a Maharashtra-based enterprise delivering residential &amp; commercial construction, civil works, shuttering systems, site equipment, building materials, and engineering support.
            </p>

            <div className="pt-3 text-xs text-slate-300 space-y-1.5 border-t border-white/10">
              <div className="flex items-center gap-1.5 text-slate-200">
                <ShieldCheck className="w-3.5 h-3.5 text-[#E4C578] shrink-0" />
                <span>
                  CIN: <strong className="font-mono text-white">{companyConfig.cin}</strong>
                </span>
              </div>
              <p className="text-slate-300/80 pl-5">Registered with {companyConfig.roc}</p>
            </div>
          </div>

          {/* COLUMN 2: Quick Links */}
          <div className="space-y-4">
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white border-b border-white/15 pb-2.5">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {navigationItems.map((item) => (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    className="text-slate-200/85 hover:text-[#E4C578] transition-colors inline-flex items-center gap-1.5 group"
                  >
                    <ArrowRight className="w-3 h-3 text-[#E4C578]/70 group-hover:text-[#E4C578] group-hover:translate-x-0.5 transition-transform" />
                    <span>{item.name}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/privacy"
                  className="text-slate-200/85 hover:text-[#E4C578] transition-colors inline-flex items-center gap-1.5 group"
                >
                  <ArrowRight className="w-3 h-3 text-[#E4C578]/70 group-hover:text-[#E4C578] group-hover:translate-x-0.5 transition-transform" />
                  <span>Privacy Policy</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* COLUMN 3: Our Services */}
          <div className="space-y-4">
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white border-b border-white/15 pb-2.5">
              Our Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {servicesList.map((service, index) => (
                <li key={index}>
                  <Link
                    to={service.href}
                    className="text-slate-200/85 hover:text-[#E4C578] transition-colors inline-flex items-center gap-1.5 group"
                  >
                    <ArrowRight className="w-3 h-3 text-[#E4C578]/70 group-hover:text-[#E4C578] group-hover:translate-x-0.5 transition-transform shrink-0" />
                    <span>{service.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 4: Contact Information */}
          <div className="space-y-4">
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white border-b border-white/15 pb-2.5">
              Contact Information
            </h3>
            <div className="space-y-3.5 text-sm text-slate-200/85">
              {/* Calling Phone */}
              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#E4C578] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-xs text-slate-300/80">Calling Number:</span>
                  <a
                    href={`tel:${companyConfig.primaryPhone}`}
                    className="font-semibold text-white hover:text-[#E4C578] transition-colors"
                  >
                    {companyConfig.primaryPhoneDisplay}
                  </a>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="flex items-start gap-2.5">
                <MessageSquare className="w-4 h-4 text-[#4ADE80] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-xs text-slate-300/80">WhatsApp Desk:</span>
                  <a
                    href={`${companyConfig.whatsappLink}?text=${encodeURIComponent(companyConfig.prefilledWhatsAppMessage)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#4ADE80] hover:underline inline-flex items-center gap-1"
                  >
                    <span>{companyConfig.whatsappDisplay}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              {/* Official Email */}
              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#E4C578] shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <span className="block text-xs text-slate-300/80">Official Email:</span>
                  <a
                    href={`mailto:${companyConfig.officialEmail}`}
                    className="font-semibold text-white hover:text-[#E4C578] transition-colors break-all text-xs sm:text-sm"
                  >
                    {companyConfig.officialEmail}
                  </a>
                </div>
              </div>

              {/* Registered Address */}
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#E4C578] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-xs text-slate-300/80">Registered Office:</span>
                  <p className="text-xs text-slate-200/85 leading-relaxed">
                    {companyConfig.registeredOffice.fullFormatted}
                  </p>
                  <a
                    href={companyConfig.googleMapsQueryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 mt-1.5 text-xs text-[#E4C578] hover:underline font-medium"
                  >
                    <span>View Location on Google Maps</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Subtle Developer Attribution */}
        <div className="mt-12 pt-7 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-300/85">
          <p className="text-center sm:text-left">
            © {currentYear} {companyConfig.legalName}. All Rights Reserved.
          </p>

          <p className="text-center sm:text-right">
            Website Designed &amp; Developed by{" "}
            <a
              href={companyConfig.developerAttribution.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-[#E4C578] underline transition-colors"
            >
              {companyConfig.developerAttribution.name}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};
