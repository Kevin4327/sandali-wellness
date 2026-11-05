import { Metadata } from "next";
import GalleryClient from "./GalleryClient";

export const metadata: Metadata = {
  title: "Photo Gallery | Sandali Ayurvedic Spa Hikkaduwa",
  description:
    "Explore genuine photos of our treatment rooms, authentic Ayurvedic herbal preparations, and relaxing atmosphere in Hikkaduwa, Sri Lanka.",
};

export default function GalleryPage() {
  return (
    <div className="py-16 sm:py-24 bg-[#fcfaf7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#5e7a57]">
            Visual Sanctuary
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#132a1e] mt-3 mb-4">
            Our Atmosphere & Gallery
          </h1>
          <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
            Take a visual tour through our traditional therapy facilities, natural botanical oils, and calm treatment spaces in Hikkaduwa.
          </p>
        </div>

        <GalleryClient />
      </div>
    </div>
  );
}
