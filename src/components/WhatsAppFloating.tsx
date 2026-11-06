"use client";

import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { BUSINESS_CONFIG } from "@/lib/data";

export default function WhatsAppFloating() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const whatsappUrl = `https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    BUSINESS_CONFIG.whatsappMessage
  )}`;

  return (
    <aside
      aria-label="Direct WhatsApp Enquiry"
      className="fixed bottom-6 right-6 z-40 flex items-center group"
    >
      <div className="hidden sm:block mr-3 bg-white text-stone-800 text-xs font-medium py-1.5 px-3 rounded-full shadow-md border border-stone-100 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
        Chat on WhatsApp
      </div>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact Sandali Wellness on WhatsApp"
        className="w-13 h-13 sm:w-14 sm:h-14 bg-[#25D366] hover:bg-[#20ba59] text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95"
      >
        <MessageCircle className="w-7 h-7 fill-white stroke-none" />
      </a>
    </aside>
  );
}
