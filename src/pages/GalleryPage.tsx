import React, { useState, useMemo } from "react";
import { Filter, Info, Eye, Image as ImageIcon, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { galleryImagesData, galleryCategories } from "../config/gallery";
import { PageHero } from "../components/PageHero";
import { GalleryLightbox } from "../components/GalleryLightbox";
import { SafeImage } from "../components/SafeImage";
import { Reveal } from "../components/MotionPrimitives";

export const GalleryPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [activeImageIndex, setActiveImageIndex] = useState<number | null>(null);

  const filteredImages = useMemo(() => {
    if (selectedCategory === "all") return galleryImagesData;
    return galleryImagesData.filter((img) => img.category === selectedCategory);
  }, [selectedCategory]);

  const activeImage = activeImageIndex !== null ? filteredImages[activeImageIndex] : null;

  const handleNext = () => {
    if (activeImageIndex === null) return;
    setActiveImageIndex((prev) => (prev! + 1) % filteredImages.length);
  };

  const handlePrev = () => {
    if (activeImageIndex === null) return;
    setActiveImageIndex((prev) => (prev! - 1 + filteredImages.length) % filteredImages.length);
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <PageHero
        title="Visual Showcase & Gallery"
        subtitle="Representative Indian architectural visuals, commercial spaces, civil infrastructure, and on-site engineering categories."
        badge="PORTFOLIO GALLERY"
        breadcrumbs={[{ name: "Gallery" }]}
      />

      {/* DISCLOSURE & FILTER BAR */}
      <section className="py-8 bg-[#FAF9F6] border-b border-slate-200/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6 p-4 rounded-xl bg-[#F8F0DC]/75 border border-[#B8862D]/30 text-[#0F2D4A] text-xs sm:text-sm flex items-start gap-2.5">
            <Info className="w-4 h-4 text-[#9A6E20] shrink-0 mt-0.5" />
            <div className="leading-relaxed text-[#475569]">
              <span className="font-semibold text-[#0F2D4A]">Transparency Note:</span>{" "}
              The visual assets below are representative architectural and construction illustrations demonstrating service categories across India. Verified photographs from RSPM project sites will be published as official site records are cleared.
            </div>
          </div>

          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0 scrollbar-none">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#526071] mr-1.5 shrink-0 flex items-center gap-1">
                <Filter className="w-3.5 h-3.5 text-[#B8862D]" />
                <span>Category:</span>
              </span>

              <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-slate-200 shadow-xs">
                {galleryCategories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(cat.id);
                      setActiveImageIndex(null);
                    }}
                    className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                      selectedCategory === cat.id
                        ? "bg-[#0F2D4A] text-white shadow-xs"
                        : "text-[#475569] hover:text-[#0F2D4A] hover:bg-slate-50"
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            <span className="text-xs font-medium text-[#526071]">
              Showing {filteredImages.length} visual {filteredImages.length === 1 ? "asset" : "assets"}
            </span>
          </div>
        </div>
      </section>

      {/* GALLERY GRID */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredImages.map((image, idx) => (
              <button
                key={image.id}
                type="button"
                onClick={() => setActiveImageIndex(idx)}
                aria-label={`Preview ${image.title}`}
                className="card-elevated group relative bg-white rounded-2xl overflow-hidden text-left border border-slate-200/90 shadow-sm flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8862D]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                  <SafeImage
                    src={image.imageUrl}
                    alt={image.title}
                    fallbackTitle={image.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F2D4A]/40 via-transparent to-transparent opacity-70 group-hover:opacity-90 transition-opacity" />

                  <span className="absolute top-3 left-3 px-2.5 py-1 text-[10px] font-semibold bg-white/95 text-[#0F2D4A] rounded-md backdrop-blur-sm shadow-xs">
                    {image.categoryDisplay}
                  </span>

                  <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 text-[#0F2D4A] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                    <Eye className="w-4 h-4" />
                  </div>
                </div>

                <div className="p-4 flex-1 flex flex-col">
                  <h3 className="font-heading font-bold text-sm text-[#0F2D4A] leading-snug mb-1 group-hover:text-[#1F5282] transition-colors">
                    {image.title}
                  </h3>
                  <p className="text-xs text-[#526071] line-clamp-2">
                    {image.caption}
                  </p>
                </div>
              </button>
            ))}
          </div>

          {filteredImages.length === 0 && (
            <div className="text-center py-16 bg-[#FAF9F6] rounded-2xl border border-slate-200">
              <ImageIcon className="w-12 h-12 text-slate-400 mx-auto mb-3" />
              <p className="text-sm font-semibold text-[#0F2D4A]">No photographs found in this category.</p>
              <button
                type="button"
                onClick={() => setSelectedCategory("all")}
                className="mt-3 text-xs font-semibold text-[#9A6E20] hover:underline"
              >
                Reset to All Photographs
              </button>
            </div>
          )}

          {activeImage && (
            <GalleryLightbox
              image={activeImage}
              isOpen={activeImageIndex !== null}
              onClose={() => setActiveImageIndex(null)}
              onNext={handleNext}
              onPrev={handlePrev}
              currentIndex={activeImageIndex!}
              totalImages={filteredImages.length}
            />
          )}
        </div>
      </section>

      {/* FOOTER CALL TO ACTION */}
      <section className="py-14 bg-[#FAF9F6] border-t border-slate-200/80">
        <Reveal className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#0F2D4A] mb-2">
            Interested in Learning More About Our Execution Standards?
          </h3>
          <p className="text-xs sm:text-sm text-[#526071] mb-6 max-w-lg mx-auto">
            Contact our engineering and project coordination team to discuss technical blueprints, material specifications, and site planning.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-6 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-wider text-white bg-[#0F2D4A] hover:bg-[#163E64] rounded-xl shadow-xs transition-colors"
          >
            <span>Contact Technical Team</span>
            <ArrowRight className="w-4 h-4 text-[#E4C578]" />
          </Link>
        </Reveal>
      </section>
    </div>
  );
};
