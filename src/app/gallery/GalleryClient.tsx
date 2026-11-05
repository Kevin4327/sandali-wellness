"use client";

import { useState } from "react";
import { GALLERY_DATA } from "@/lib/data";
import { X, ChevronLeft, ChevronRight, Eye } from "lucide-react";
import { GalleryItem } from "@/types";

export default function GalleryClient() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [activeImageIndex, setActiveImageIndex] = useState<number | null>(null);

  const categories = [
    { label: "All Photos", value: "all" },
    { label: "Treatments", value: "treatment" },
    { label: "Atmosphere", value: "atmosphere" },
    { label: "Herbs & Oils", value: "herbs" },
  ];

  const filteredImages = selectedCategory === "all"
    ? GALLERY_DATA
    : GALLERY_DATA.filter((img) => img.category === selectedCategory);

  const openLightbox = (index: number) => {
    setActiveImageIndex(index);
  };

  const closeLightbox = () => {
    setActiveImageIndex(null);
  };

  const nextImage = () => {
    if (activeImageIndex !== null) {
      setActiveImageIndex((activeImageIndex + 1) % filteredImages.length);
    }
  };

  const prevImage = () => {
    if (activeImageIndex !== null) {
      setActiveImageIndex((activeImageIndex - 1 + filteredImages.length) % filteredImages.length);
    }
  };

  return (
    <div className="space-y-8">
      {/* Category Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat.value}
            onClick={() => setSelectedCategory(cat.value)}
            className={`px-5 py-2 rounded-full text-xs font-semibold transition-all ${
              selectedCategory === cat.value
                ? "bg-[#132a1e] text-white shadow-sm"
                : "bg-white text-stone-600 border border-stone-200 hover:border-stone-300"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {filteredImages.map((img, idx) => (
          <div
            key={img.id}
            onClick={() => openLightbox(idx)}
            className="group relative aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer shadow-sm hover:shadow-lg transition-all duration-300 border border-stone-200/80"
          >
            <img
              src={img.image_url}
              alt={img.alt_text}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 text-white">
              <span className="text-xs uppercase tracking-wider text-[#dfb969] font-medium">
                {img.category}
              </span>
              <p className="font-serif font-bold text-base mt-0.5">{img.title}</p>
              <div className="mt-2 flex items-center gap-1.5 text-xs text-stone-300">
                <Eye className="w-3.5 h-3.5" />
                <span>Click to enlarge</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activeImageIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200"
        >
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 text-white hover:text-stone-300 p-2 z-10"
            aria-label="Close image lightbox"
          >
            <X className="w-8 h-8" />
          </button>

          <button
            onClick={prevImage}
            className="absolute left-4 sm:left-8 text-white hover:text-stone-300 p-2 z-10"
            aria-label="Previous photo"
          >
            <ChevronLeft className="w-8 h-8 sm:w-10 sm:h-10" />
          </button>

          <button
            onClick={nextImage}
            className="absolute right-4 sm:right-8 text-white hover:text-stone-300 p-2 z-10"
            aria-label="Next photo"
          >
            <ChevronRight className="w-8 h-8 sm:w-10 sm:h-10" />
          </button>

          <div className="max-w-4xl max-h-[85vh] flex flex-col items-center">
            <img
              src={filteredImages[activeImageIndex].image_url}
              alt={filteredImages[activeImageIndex].alt_text}
              className="max-h-[75vh] w-auto max-w-full rounded-xl object-contain shadow-2xl"
            />
            <div className="text-center text-white mt-4 space-y-1">
              <p className="font-serif text-lg font-semibold">
                {filteredImages[activeImageIndex].title}
              </p>
              <p className="text-xs text-stone-400">
                {activeImageIndex + 1} of {filteredImages.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
