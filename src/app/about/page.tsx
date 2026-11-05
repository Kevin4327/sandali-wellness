import { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, HeartHandshake, Leaf, ArrowRight, Calendar } from "lucide-react";
import { BUSINESS_CONFIG } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Our Centre & Philosophy | Sandali Ayurvedic Spa",
  description:
    "Learn about Sandali Ayurvedic Wellness Centre in Hikkaduwa, Sri Lanka. Our heritage, traditional herbal preparations, and commitment to genuine wellness.",
};

export default function AboutPage() {
  return (
    <div className="py-16 sm:py-24 bg-[#fcfaf7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#5e7a57]">
            Heritage & Sanctuary
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#132a1e] mt-3 mb-6">
            The Story of Sandali
          </h1>
          <p className="text-stone-600 text-base sm:text-lg leading-relaxed">
            Founded in Hikkaduwa, Sandali Ayurvedic Wellness Centre is a peaceful sanctuary dedicated to sharing genuine Ceylon Ayurvedic healing with travellers from around the world and our local community.
          </p>
        </div>

        {/* Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
          <div className="relative rounded-3xl overflow-hidden shadow-xl aspect-[4/3]">
            <img
              src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=1200"
              alt="Ayurvedic Treatment in Hikkaduwa"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-6">
            <h2 className="font-serif text-3xl font-bold text-[#132a1e] leading-snug">
              Ancient Wisdom for Modern Travellers
            </h2>
            <p className="text-stone-700 leading-relaxed text-sm sm:text-base">
              Sri Lankan Ayurveda is an extraordinary healing system that synthesises classical Vedic Sanskrit medical treatises with traditional Sinhalese herbal folklore (Hela Wedakama). For thousands of years, these therapies have cleansed toxins, calmed aggravated nerves, and restored physical vitality.
            </p>
            <p className="text-stone-700 leading-relaxed text-sm sm:text-base">
              At Sandali, we do not view Ayurveda as a superficial beauty treatment. It is an intentional, grounding ritual. Every therapy begins by understanding your physical state—whether you arrive feeling exhausted by travel, tight from surfing the Southern swells, or mentally overloaded.
            </p>
          </div>
        </div>

        {/* Values Cards */}
        <div className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-serif text-3xl font-bold text-[#132a1e]">
              Our Guiding Principles
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl border border-stone-200/80 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-[#f4ede4] text-[#132a1e] flex items-center justify-center mb-6">
                <Leaf className="w-6 h-6 text-[#5e7a57]" />
              </div>
              <h3 className="font-serif text-xl font-bold text-[#132a1e] mb-2">
                Pure Natural Botanicals
              </h3>
              <p className="text-stone-600 text-sm leading-relaxed">
                We use traditional herbal preparations decocted with Ceylon cinnamon, wild mint, neem, gotukola, sesame oil, and authentic botanicals without synthetic fragrances.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-stone-200/80 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-[#f4ede4] text-[#132a1e] flex items-center justify-center mb-6">
                <HeartHandshake className="w-6 h-6 text-[#5e7a57]" />
              </div>
              <h3 className="font-serif text-xl font-bold text-[#132a1e] mb-2">
                Compassion & Modesty
              </h3>
              <p className="text-stone-600 text-sm leading-relaxed">
                We hold personal privacy and comfort with the highest regard. Hygienic individual therapy rooms ensure complete peace and personal security.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-stone-200/80 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-[#f4ede4] text-[#132a1e] flex items-center justify-center mb-6">
                <ShieldCheck className="w-6 h-6 text-[#5e7a57]" />
              </div>
              <h3 className="font-serif text-xl font-bold text-[#132a1e] mb-2">
                Honesty & Clear Pricing
              </h3>
              <p className="text-stone-600 text-sm leading-relaxed">
                No hidden costs or aggressive sales. All treatment lengths and rates are transparently shared so you can relax completely.
              </p>
            </div>
          </div>
        </div>

        {/* CTA Banner */}
        <div className="bg-[#132a1e] rounded-3xl p-8 sm:p-14 text-center text-white max-w-4xl mx-auto shadow-xl">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mb-4">
            Experience Our Restorative Touch
          </h2>
          <p className="text-stone-300 max-w-xl mx-auto text-sm sm:text-base mb-8 leading-relaxed">
            Reserve your session online or reach out directly to our Hikkaduwa team.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/book-appointment"
              className="inline-flex items-center justify-center gap-2 bg-[#c09443] hover:bg-[#dfb969] text-[#132a1e] font-semibold text-sm px-8 py-3.5 rounded-full transition-all"
            >
              <Calendar className="w-4 h-4 text-[#132a1e]" />
              <span>Book an Appointment</span>
            </Link>
            <Link
              href="/treatments"
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-medium text-sm px-8 py-3.5 rounded-full transition-all border border-white/20"
            >
              <span>Explore Treatments</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
