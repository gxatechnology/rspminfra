import React from "react";
import {
  Phone,
  MessageSquare,
  MapPin,
  ExternalLink,
  ShieldCheck,
  Building,
  Clock,
  Mail
} from "lucide-react";
import { companyConfig } from "../config/company";
import { PageHero } from "../components/PageHero";
import { ContactForm } from "../components/ContactForm";
import { Reveal } from "../components/MotionPrimitives";

export const ContactPage: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-[#FAF9F6]">
      <PageHero
        title="Contact Our Team"
        subtitle="Connect with RSPM Infrastructure Private Limited for residential, commercial, civil contracting, redevelopment, and infrastructure enquiries across Mumbai & Maharashtra."
        badge="GET IN TOUCH"
        breadcrumbs={[{ name: "Contact Us" }]}
      />

      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            {/* LEFT COLUMN */}
            <Reveal className="lg:col-span-5 space-y-6">
              <div className="bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-8 shadow-sm">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#9A6E20] mb-2">
                  <Building className="w-3.5 h-3.5" />
                  <span>Corporate Office Desk</span>
                </div>

                <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#0F2D4A] mb-6">
                  {companyConfig.shortName}
                </h2>

                <div className="space-y-6">
                  {/* Phone */}
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#F8F0DC] text-[#9A6E20] border border-[#B8862D]/25 flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold text-xs uppercase tracking-wider text-[#0F2D4A]">
                        Primary Telephone Contact
                      </h3>
                      <a
                        href={`tel:${companyConfig.primaryPhone}`}
                        className="text-base sm:text-lg font-bold text-[#0F2D4A] hover:text-[#9A6E20] transition-colors block mt-0.5"
                      >
                        {companyConfig.primaryPhoneDisplay}
                      </a>
                      <p className="text-[11px] text-[#526071] mt-0.5">
                        Direct click-to-call from mobile or VoIP
                      </p>
                    </div>
                  </div>

                  {/* WhatsApp */}
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#20B358] flex items-center justify-center shrink-0 border border-emerald-200">
                      <MessageSquare className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold text-xs uppercase tracking-wider text-[#0F2D4A]">
                        Official WhatsApp Business Desk
                      </h3>
                      <a
                        href={`${companyConfig.whatsappLink}?text=${encodeURIComponent(
                          companyConfig.prefilledWhatsAppMessage
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-base font-bold text-[#1B9C4C] hover:underline inline-flex items-center gap-1.5 mt-0.5"
                      >
                        <span>{companyConfig.primaryPhoneDisplay}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                      <p className="text-[11px] text-[#526071] mt-0.5">
                        Instant messaging for project queries &amp; site plans
                      </p>
                    </div>
                  </div>

                  {/* Registered Address */}
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#E8EFF6] text-[#0F2D4A] border border-[#0F2D4A]/15 flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold text-xs uppercase tracking-wider text-[#0F2D4A]">
                        Registered Corporate Office
                      </h3>
                      <address className="not-italic text-xs sm:text-sm text-[#526071] leading-relaxed mt-1">
                        {companyConfig.registeredOffice.fullFormatted}
                      </address>
                      <a
                        href={companyConfig.googleMapsQueryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs text-[#9A6E20] font-semibold hover:underline mt-2.5"
                      >
                        <span>Open Registered Location in Google Maps</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>

                  {companyConfig.officialEmail && (
                    <div className="flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-[#F8F0DC] text-[#9A6E20] border border-[#B8862D]/25 flex items-center justify-center shrink-0">
                        <Mail className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-heading font-semibold text-xs uppercase tracking-wider text-[#0F2D4A]">
                          Official Email
                        </h3>
                        <a
                          href={`mailto:${companyConfig.officialEmail}`}
                          className="text-sm sm:text-base font-bold text-[#0F2D4A] hover:text-[#9A6E20] transition-colors block mt-0.5 break-all"
                        >
                          {companyConfig.officialEmail}
                        </a>
                        <p className="text-[11px] text-[#526071] mt-0.5">
                          For formal proposals, drawings &amp; corporate correspondence
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Statutory Details Card */}
              <div className="bg-gradient-to-br from-[#0F2D4A] to-[#163E64] text-white rounded-2xl p-6 sm:p-7 shadow-md space-y-4">
                <div className="flex items-center gap-2 text-xs text-[#E4C578] font-semibold uppercase tracking-wider">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Statutory Corporate Information</span>
                </div>

                <div className="space-y-2.5 text-xs text-slate-200">
                  <p className="flex justify-between gap-2 border-b border-white/15 pb-2">
                    <span className="text-slate-300">Company Name:</span>
                    <span className="font-medium text-white text-right">{companyConfig.legalName}</span>
                  </p>
                  <p className="flex justify-between gap-2 border-b border-white/15 pb-2">
                    <span className="text-slate-300">CIN:</span>
                    <span className="font-mono text-white text-right">{companyConfig.cin}</span>
                  </p>
                  <p className="flex justify-between gap-2 border-b border-white/15 pb-2">
                    <span className="text-slate-300">RoC Office:</span>
                    <span className="text-white text-right">{companyConfig.roc}</span>
                  </p>
                  <p className="flex justify-between gap-2 pb-1">
                    <span className="text-slate-300">Registration No:</span>
                    <span className="font-mono text-white text-right">{companyConfig.registrationNumber}</span>
                  </p>
                </div>

                <div className="pt-2.5 border-t border-white/15 flex items-start gap-2 text-[11px] text-slate-200/90">
                  <Clock className="w-3.5 h-3.5 text-[#E4C578] shrink-0 mt-0.5" />
                  <span>Business Hours: Monday – Saturday, 9:30 AM to 6:30 PM IST.</span>
                </div>
              </div>
            </Reveal>

            {/* RIGHT COLUMN */}
            <Reveal delay={0.1} className="lg:col-span-7">
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
};
