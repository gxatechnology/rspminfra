import React, { useEffect } from "react";
import { X, ChevronLeft, ChevronRight, Info, CheckCircle2 } from "lucide-react";
import { GalleryImage } from "../config/gallery";
import { SafeImage } from "./SafeImage";

interface GalleryLightboxProps {
  image: GalleryImage;
  isOpen: boolean;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
  currentIndex: number;
  totalImages: number;
}

export const GalleryLightbox: React.FC<GalleryLightboxProps> = ({
  image,
  isOpen,
  onClose,
  onNext,
  onPrev,
  currentIndex,
  totalImages
}) => {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNext();
      if (e.key === "ArrowLeft") onPrev();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose, onNext, onPrev]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Image Preview Lightbox"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F2D4A]/92 p-3 sm:p-6 backdrop-blur-md"
    >
      {/* Top Header inside Lightbox */}
      <div className="absolute top-0 left-0 right-0 p-4 sm:p-6 flex items-center justify-between z-10">
        <div className="text-white text-xs sm:text-sm font-medium bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15">
          <span className="text-[#E4C578] font-bold">{currentIndex + 1}</span>
          <span className="text-white/40 mx-1.5">/</span>
          <span className="text-white/80">{totalImages}</span>
          <span className="hidden sm:inline-block ml-3 pl-3 border-l border-white/20 text-xs text-slate-200">
            {image.categoryDisplay}
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close Lightbox (Escape)"
          className="flex items-center justify-center min-w-[44px] min-h-[44px] p-2 rounded-full bg-white/15 hover:bg-white/25 text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E4C578]"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Navigation Buttons */}
      <button
        type="button"
        onClick={onPrev}
        aria-label="Previous image (Left Arrow)"
        className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center min-w-[44px] min-h-[44px] p-3 rounded-full bg-white/15 hover:bg-[#B8862D] text-white border border-white/20 backdrop-blur-sm transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E4C578]"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <button
        type="button"
        onClick={onNext}
        aria-label="Next image (Right Arrow)"
        className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center min-w-[44px] min-h-[44px] p-3 rounded-full bg-white/15 hover:bg-[#B8862D] text-white border border-white/20 backdrop-blur-sm transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E4C578]"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Main Image Frame */}
      <div className="max-w-5xl max-h-[85vh] flex flex-col items-center justify-center relative">
        <SafeImage
          src={image.imageUrl}
          alt={image.title}
          fallbackTitle={image.title}
          className="max-h-[68vh] sm:max-h-[73vh] w-auto max-w-full object-contain rounded-xl shadow-2xl border border-white/15"
        />

        {/* Caption Card */}
        <div className="mt-4 p-4 sm:p-5 bg-white text-[#0F2D4A] rounded-xl max-w-2xl text-center shadow-xl">
          <h4 className="font-heading font-bold text-sm sm:text-base">
            {image.title}
          </h4>
          <p className="text-xs sm:text-sm text-[#526071] mt-1">
            {image.caption}
          </p>
          {image.isClientProvided ? (
            <div className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>RSPM Infrastructure — Actual Shuttering &amp; Support Equipment Visual</span>
            </div>
          ) : image.isIllustrative ? (
            <div className="mt-2 inline-flex items-center gap-1 text-[11px] font-medium text-[#9A6E20]">
              <Info className="w-3.5 h-3.5" />
              <span>Representative illustrative architectural / material visualization</span>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};
