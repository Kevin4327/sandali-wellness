import { Metadata } from "next";
import Link from "next/link";
import { MapPin, Phone, Mail, Clock, MessageCircle, ExternalLink, Calendar } from "lucide-react";
import { BUSINESS_CONFIG } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact & Location | Sandali Ayurvedic Spa Hikkaduwa",
  description:
    "Find directions, phone numbers, and WhatsApp contact details for Sandali Ayurvedic Wellness Centre in Hikkaduwa, Sri Lanka. Open daily 9:00 AM – 7:00 PM.",
};

export default function ContactPage() {
  return (
    <div className="py-16 sm:py-24 bg-[#fcfaf7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#5e7a57]">
            Find Us in Hikkaduwa
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#132a1e] mt-3 mb-4">
            Contact & Directions
          </h1>
          <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
            We are readily accessible on Galle Road in Narigama, Hikkaduwa. Reach out directly for appointments, directions, or treatment advice.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16">
          {/* Contact Details Card */}
          <div className="lg:col-span-5 bg-white p-8 rounded-3xl border border-stone-200/90 shadow-sm space-y-8">
            <h2 className="font-serif text-2xl font-bold text-[#132a1e]">
              Get in Touch
            </h2>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#f4ede4] flex items-center justify-center shrink-0 mt-1">
                  <MapPin className="w-5 h-5 text-[#c09443]" />
                </div>
                <div>
                  <span className="text-xs uppercase font-semibold tracking-wider text-stone-400 block">
                    Physical Address
                  </span>
                  <p className="text-stone-800 font-medium text-sm mt-0.5">
                    {BUSINESS_CONFIG.address}
                  </p>
                  <a
                    href={BUSINESS_CONFIG.googleMapsDirections}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-[#5e7a57] hover:underline font-semibold mt-1"
                  >
                    <span>View on Google Maps</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#f4ede4] flex items-center justify-center shrink-0 mt-1">
                  <Clock className="w-5 h-5 text-[#c09443]" />
                </div>
                <div>
                  <span className="text-xs uppercase font-semibold tracking-wider text-stone-400 block">
                    Opening Hours
                  </span>
                  <p className="text-stone-800 font-medium text-sm mt-0.5">
                    Monday – Sunday: 9:00 AM – 7:00 PM
                  </p>
                  <p className="text-xs text-stone-500">
                    Appointments outside standard hours available upon prior notice.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#f4ede4] flex items-center justify-center shrink-0 mt-1">
                  <Phone className="w-5 h-5 text-[#c09443]" />
                </div>
                <div>
                  <span className="text-xs uppercase font-semibold tracking-wider text-stone-400 block">
                    Direct Phone Line
                  </span>
                  <a
                    href={`tel:${BUSINESS_CONFIG.phoneRaw}`}
                    className="text-stone-800 hover:text-[#5e7a57] font-semibold text-sm transition-colors mt-0.5 block"
                  >
                    {BUSINESS_CONFIG.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#f4ede4] flex items-center justify-center shrink-0 mt-1">
                  <MessageCircle className="w-5 h-5 text-[#25D366]" />
                </div>
                <div>
                  <span className="text-xs uppercase font-semibold tracking-wider text-stone-400 block">
                    WhatsApp Chat
                  </span>
                  <a
                    href={`https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${encodeURIComponent(
                      BUSINESS_CONFIG.whatsappMessage
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-stone-800 hover:text-[#25D366] font-semibold text-sm transition-colors mt-0.5 block"
                  >
                    +94 77 123 4567 (Instant Replies)
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#f4ede4] flex items-center justify-center shrink-0 mt-1">
                  <Mail className="w-5 h-5 text-[#c09443]" />
                </div>
                <div>
                  <span className="text-xs uppercase font-semibold tracking-wider text-stone-400 block">
                    Email Inquiries
                  </span>
                  <a
                    href={`mailto:${BUSINESS_CONFIG.email}`}
                    className="text-stone-800 hover:text-[#5e7a57] font-semibold text-sm transition-colors mt-0.5 block"
                  >
                    {BUSINESS_CONFIG.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-stone-100 flex flex-col gap-3">
              <Link
                href="/book-appointment"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#132a1e] hover:bg-[#1e3f2d] text-white text-sm font-semibold py-3.5 rounded-full transition-colors shadow-sm"
              >
                <Calendar className="w-4 h-4 text-[#c09443]" />
                <span>Reserve Online</span>
              </Link>
            </div>
          </div>

          {/* Map & Directions Preview */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-stone-200/90 shadow-sm space-y-6">
            <h2 className="font-serif text-2xl font-bold text-[#132a1e]">
              Map & Location
            </h2>
            <p className="text-stone-600 text-sm leading-relaxed">
              We are located in Narigama, the serene southern area of Hikkaduwa along the Galle-Colombo Main Road. Walking distance from major surf spots and boutique guesthouses.
            </p>

            <div className="aspect-[16/10] bg-stone-100 rounded-2xl overflow-hidden border border-stone-200 relative flex flex-col items-center justify-center p-6 text-center">
              <div className="max-w-sm space-y-3">
                <MapPin className="w-10 h-10 text-[#c09443] mx-auto animate-pulse" />
                <h3 className="font-serif font-bold text-lg text-[#132a1e]">
                  Sandali Ayurvedic Spa
                </h3>
                <p className="text-xs text-stone-600">
                  Galle Road, Narigama, Hikkaduwa, Southern Province, Sri Lanka
                </p>
                <div className="pt-2">
                  <a
                    href={BUSINESS_CONFIG.googleMapsDirections}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#132a1e] text-white text-xs font-semibold px-6 py-2.5 rounded-full hover:bg-[#1e3f2d] transition-colors"
                  >
                    <span>Open in Google Maps Navigation</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#dfb969]" />
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-[#f4ede4]/50 p-5 rounded-2xl border border-stone-200 text-xs text-stone-600 space-y-2">
              <p>
                <strong>From Galle Fort:</strong> Approximately 25-30 minutes by tuk-tuk or car heading north along the coast road.
              </p>
              <p>
                <strong>From Hikkaduwa Railway Station:</strong> 5-7 minutes south by tuk-tuk towards Narigama beach.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
