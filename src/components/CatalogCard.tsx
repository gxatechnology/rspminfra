import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, CheckCircle2, Info } from "lucide-react";
import { CatalogItem } from "../config/catalog";
import { SafeImage } from "./SafeImage";

interface CatalogCardProps {
  item: CatalogItem;
  ctaLabel?: string;
}

export const CatalogCard: React.FC<CatalogCardProps> = ({
  item,
  ctaLabel = "Enquire Now"
}) => {
  const enquiryHref = `/contact?enquiryType=${encodeURIComponent(
    item.defaultEnquiryType
  )}&item=${encodeURIComponent(item.enquiryItemValue)}`;

  return (
    <article className="card-elevated flex flex-col h-full bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden group hover:border-[#B8862D]/50">
      <div className="relative aspect-[16/10] bg-slate-100 overflow-hidden">
        <SafeImage
          src={item.image}
          alt={item.imageAlt}
          fallbackTitle={item.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F2D4A]/55 via-[#0F2D4A]/10 to-transparent pointer-events-none" />

        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
          <span className="px-2.5 py-1 rounded-md bg-white/95 backdrop-blur-sm text-[10px] font-semibold uppercase tracking-wider text-[#0F2D4A] shadow-xs">
            {item.categoryLabel}
          </span>

          {item.isClientPhoto ? (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-700/95 text-white text-[10px] font-semibold shadow-xs">
              <CheckCircle2 className="w-3 h-3" />
              <span>Client Photo</span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#0F2D4A]/85 text-[#E4C578] text-[10px] font-semibold shadow-xs">
              <Info className="w-3 h-3" />
              <span>Illustrative Image</span>
            </span>
          )}
        </div>
      </div>

      <div className="p-6 flex flex-col flex-1">
        <h3 className="font-heading text-lg font-bold text-[#0F2D4A] group-hover:text-[#1F5282] transition-colors mb-2">
          {item.name}
        </h3>

        <p className="text-xs sm:text-sm text-[#526071] leading-relaxed mb-4">
          {item.shortDesc}
        </p>

        <div className="mb-5 flex-1">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9A6E20] mb-2">
            Typical Applications
          </p>
          <ul className="space-y-1.5">
            {item.typicalUses.map((use, idx) => (
              <li key={idx} className="flex items-start gap-2 text-xs text-[#334155]">
                <Check className="w-3.5 h-3.5 text-[#B8862D] shrink-0 mt-0.5" />
                <span>{use}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="pt-4 border-t border-slate-100 mt-auto space-y-3">
          <p className="text-[11px] text-[#526071] italic">{item.availabilityNote}</p>

          <Link
            to={enquiryHref}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white bg-[#0F2D4A] hover:bg-[#163E64] rounded-xl shadow-xs transition-colors"
          >
            <span>{ctaLabel}</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#E4C578]" />
          </Link>
        </div>
      </div>
    </article>
  );
};
