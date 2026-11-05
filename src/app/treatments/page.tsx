import { Metadata } from "next";
import Link from "next/link";
import { Clock, Calendar, Check, ArrowRight } from "lucide-react";
import { TREATMENTS_DATA, BUSINESS_CONFIG } from "@/lib/data";
import { formatPrice, formatDuration } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Ayurvedic Treatments & Spa Therapies in Hikkaduwa",
  description:
    "Explore our full range of traditional Ayurvedic treatments in Hikkaduwa, Sri Lanka. From Full Body Abhyanga massage to Shirodhara and herbal steam Swedana.",
};

export default function TreatmentsPage() {
  return (
    <div className="py-16 sm:py-24 bg-[#fcfaf7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#5e7a57]">
            Natural Healing & Restoration
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#132a1e] mt-3 mb-6">
            Our Ayurvedic Treatments
          </h1>
          <p className="text-stone-600 text-base sm:text-lg leading-relaxed">
            Every therapy at Sandali is administered using warm herbal oils prepared from indigenous Sri Lankan botanicals. Choose an individual treatment below or consult our team to customise your wellness session.
          </p>
        </div>

        {/* Treatments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TREATMENTS_DATA.map((treatment) => (
            <div
              key={treatment.id}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-stone-200/80 flex flex-col group"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={treatment.image_url}
                  alt={treatment.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 bg-[#132a1e]/90 text-white text-xs font-medium px-3 py-1 rounded-full backdrop-blur-sm flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-[#c09443]" />
                  {formatDuration(treatment.duration_minutes)}
                </div>
              </div>

              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#132a1e] mb-3 group-hover:text-[#5e7a57] transition-colors">
                    {treatment.name}
                  </h2>
                  <p className="text-stone-600 text-sm leading-relaxed mb-6">
                    {treatment.short_description}
                  </p>

                  {treatment.benefits && (
                    <div className="space-y-2 mb-6">
                      <span className="text-xs uppercase font-semibold tracking-wider text-stone-400 block">
                        Key Benefits
                      </span>
                      {treatment.benefits.slice(0, 2).map((benefit, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-stone-700">
                          <Check className="w-3.5 h-3.5 text-[#5e7a57] shrink-0 mt-0.5" />
                          <span>{benefit}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="pt-5 border-t border-stone-100 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs text-stone-500 block">Duration & Price</span>
                      <div className="flex items-baseline gap-2">
                        <span className="text-lg font-bold text-[#132a1e]">
                          {formatPrice(treatment.price)}
                        </span>
                        <span className="text-xs text-stone-500">
                          ({formatDuration(treatment.duration_minutes)})
                        </span>
                      </div>
                    </div>

                    <Link
                      href={`/treatments/${treatment.slug}`}
                      className="text-xs font-semibold text-[#5e7a57] hover:underline"
                    >
                      Read Guide →
                    </Link>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <Link
                      href={`/treatments/${treatment.slug}`}
                      className="text-center py-2.5 px-3 rounded-xl border border-stone-300 text-stone-700 text-xs font-medium hover:bg-stone-50 transition-colors"
                    >
                      View Details
                    </Link>
                    <Link
                      href={`/book-appointment?treatment=${treatment.id}`}
                      className="inline-flex items-center justify-center gap-1.5 bg-[#132a1e] hover:bg-[#1e3f2d] text-white text-xs font-semibold py-2.5 px-3 rounded-xl transition-colors shadow-sm"
                    >
                      <Calendar className="w-3.5 h-3.5 text-[#c09443]" />
                      <span>Book Now</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Custom Consultation CTA */}
        <div className="mt-20 bg-[#f4ede4] rounded-3xl p-8 sm:p-12 border border-stone-300/70 text-center max-w-4xl mx-auto">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#132a1e] mb-4">
            Unsure Which Treatment Suits Your Body?
          </h2>
          <p className="text-stone-700 max-w-xl mx-auto text-sm sm:text-base mb-8 leading-relaxed">
            Send us a message with what you are experiencing—whether travel fatigue, joint stiffness, or mental exhaustion. We will gladly recommend the most beneficial combination.
          </p>
          <a
            href={`https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${encodeURIComponent(
              "Hello Sandali, could you recommend a treatment for me based on my preferences?"
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#132a1e] text-white text-sm font-semibold px-8 py-3.5 rounded-full hover:bg-[#1e3f2d] transition-colors"
          >
            <span>Ask for a Recommendation</span>
            <ArrowRight className="w-4 h-4 text-[#dfb969]" />
          </a>
        </div>
      </div>
    </div>
  );
}
