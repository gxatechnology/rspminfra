import React from "react";
import { Link } from "react-router-dom";
import {
  Home,
  Building2,
  HardHat,
  Layers,
  Hammer,
  ClipboardCheck,
  Grid,
  SlidersHorizontal,
  Wrench,
  Package,
  ArrowRight,
  Check
} from "lucide-react";
import { ServiceItem } from "../config/services";
import { SafeImage } from "./SafeImage";

interface ServiceCardProps {
  service: ServiceItem;
  index?: number;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service, index = 0 }) => {
  const renderIcon = (name: string) => {
    const iconProps = { className: "w-5 h-5 text-[#B8862D]" };
    switch (name) {
      case "Home":
        return <Home {...iconProps} />;
      case "Building2":
        return <Building2 {...iconProps} />;
      case "HardHat":
        return <HardHat {...iconProps} />;
      case "Layers":
        return <Layers {...iconProps} />;
      case "Hammer":
        return <Hammer {...iconProps} />;
      case "ClipboardCheck":
        return <ClipboardCheck {...iconProps} />;
      case "Grid":
        return <Grid {...iconProps} />;
      case "SlidersHorizontal":
        return <SlidersHorizontal {...iconProps} />;
      case "Wrench":
        return <Wrench {...iconProps} />;
      case "Package":
        return <Package {...iconProps} />;
      default:
        return <Building2 {...iconProps} />;
    }
  };

  const formattedNum = index + 1 < 10 ? `0${index + 1}` : `${index + 1}`;

  return (
    <article className="card-elevated flex flex-col h-full bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden group hover:border-[#B8862D]/50">
      {/* Visual Service Banner */}
      <div className="relative aspect-[16/10] bg-slate-100 overflow-hidden">
        <SafeImage
          src={service.illustrativeImage}
          alt={service.title}
          fallbackTitle={service.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F2D4A]/65 via-[#0F2D4A]/10 to-transparent pointer-events-none" />

        {/* Service Index + Category Group Tag */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 pointer-events-none">
          <span className="px-2.5 py-1 rounded-md bg-white/95 backdrop-blur-sm text-[11px] font-bold tracking-wider text-[#0F2D4A] shadow-xs">
            {formattedNum}
          </span>
          <span className="px-2.5 py-1 rounded-md bg-[#0F2D4A]/85 backdrop-blur-sm text-[10px] font-semibold uppercase tracking-wider text-[#E4C578] shadow-xs truncate max-w-[75%]">
            {service.groupLabel}
          </span>
        </div>

        {/* Floating Icon Pill */}
        <div className="absolute bottom-3.5 left-4 w-10 h-10 rounded-xl bg-white/95 backdrop-blur-sm border border-[#B8862D]/30 shadow-md flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
          {renderIcon(service.iconName)}
        </div>
      </div>

      {/* Card Body */}
      <div className="p-6 sm:p-7 flex flex-col flex-1">
        <h3 className="font-heading text-lg sm:text-xl font-bold text-[#0F2D4A] group-hover:text-[#1F5282] transition-colors mb-2.5">
          {service.title}
        </h3>

        <p className="text-sm text-[#526071] leading-relaxed mb-5">
          {service.shortDesc}
        </p>

        {/* Key Scope Preview */}
        <ul className="space-y-2 mb-6 flex-1">
          {service.capabilities.slice(0, 3).map((cap, idx) => (
            <li key={idx} className="flex items-start gap-2 text-xs text-[#334155]">
              <Check className="w-3.5 h-3.5 text-[#B8862D] shrink-0 mt-0.5" />
              <span>{cap}</span>
            </li>
          ))}
        </ul>

        {/* Learn More & Enquire CTA */}
        <div className="pt-4 border-t border-slate-100 mt-auto flex items-center justify-between gap-2">
          <Link
            to={`/services#${service.id}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#9A6E20] hover:text-[#0F2D4A] transition-colors group/link"
          >
            <span>Explore Scope</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform" />
          </Link>

          <Link
            to={`/contact?service=${encodeURIComponent(service.enquiryCategory)}`}
            className="text-xs font-semibold text-[#0F2D4A] hover:text-[#9A6E20] transition-colors"
          >
            Enquire Now
          </Link>
        </div>
      </div>
    </article>
  );
};
