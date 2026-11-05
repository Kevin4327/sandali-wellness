import Link from "next/link";
import Image from "next/image";
import {
  Calendar,
  Sparkles,
  Clock,
  ShieldCheck,
  HeartHandshake,
  MapPin,
  Star,
  ArrowRight,
  MessageCircle,
  ExternalLink,
  ChevronDown
} from "lucide-react";
import { TREATMENTS_DATA, REVIEWS_DATA, GALLERY_DATA, BUSINESS_CONFIG } from "@/lib/data";
import { formatPrice, formatDuration } from "@/lib/utils";

export default function HomePage() {
  const featuredTreatments = TREATMENTS_DATA.slice(0, 3);
  const galleryPreview = GALLERY_DATA.slice(0, 4);

  return (
    <div className="flex flex-col w-full">
      {/* SECTION 1: HERO */}
      <section className="relative min-h-[92vh] flex items-center justify-center bg-[#132a1e] overflow-hidden text-[#fcfaf7]">
        {/* Background Image with Dark Gradient Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=85&w=2000"
            alt="Ayurvedic Treatment at Sandali Wellness Centre"
            className="w-full h-full object-cover opacity-35 object-center filter brightness-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#132a1e] via-[#132a1e]/60 to-black/40" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs uppercase tracking-[0.25em] text-[#dfb969] mb-8 font-medium">
            <Sparkles className="w-3.5 h-3.5 text-[#c09443]" />
            Traditional Ayurvedic Spa • Hikkaduwa, Sri Lanka
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-6 leading-[1.15]">
            Reconnect With Nature. <br className="hidden sm:inline" />
            <span className="italic font-normal text-[#dfb969]">Restore</span> Your Wellbeing.
          </h1>

          <p className="max-w-2xl mx-auto text-base sm:text-lg text-stone-200 mb-10 leading-relaxed font-light">
            Experience the time-honoured traditions of Ayurvedic wellness at Sandali Wellness Centre in Hikkaduwa. Warm medicinal oils, skilled practitioners, and tranquil coastal calm.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/book-appointment"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#c09443] hover:bg-[#dfb969] text-[#132a1e] text-base font-semibold px-8 py-4 rounded-full transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <Calendar className="w-5 h-5 text-[#132a1e]" />
              <span>Book Your Treatment</span>
            </Link>

            <Link
              href="/treatments"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white text-base font-medium px-8 py-4 rounded-full backdrop-blur-sm border border-white/20 transition-all"
            >
              <span>Explore Treatments</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Trust Highlights */}
          <div className="mt-14 pt-10 border-t border-white/15 grid grid-cols-2 md:grid-cols-4 gap-4 text-left">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-4 h-4 text-[#dfb969]" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-stone-300">100% Pure</p>
                <p className="text-sm font-medium text-white">Herbal Oils</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                <HeartHandshake className="w-4 h-4 text-[#dfb969]" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-stone-300">Authentic</p>
                <p className="text-sm font-medium text-white">Vedic Practices</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                <Star className="w-4 h-4 text-[#dfb969] fill-[#dfb969]" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-stone-300">5-Star Rated</p>
                <p className="text-sm font-medium text-white">Tripadvisor & Google</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                <Clock className="w-4 h-4 text-[#dfb969]" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-stone-300">Daily Open</p>
                <p className="text-sm font-medium text-white">9:00 AM – 7:00 PM</p>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-stone-400 flex flex-col items-center gap-1 animate-bounce opacity-70">
          <span className="text-[10px] uppercase tracking-widest">Scroll</span>
          <ChevronDown className="w-4 h-4" />
        </div>
      </section>

      {/* SECTION 2: INTRODUCTION */}
      <section className="py-20 lg:py-28 bg-[#fcfaf7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Image Col */}
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3]">
                <img
                  src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=1200"
                  alt="Tranquil Ayurvedic Spa Sanctuary in Hikkaduwa"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Floating decorative badge */}
              <div className="absolute -bottom-6 -right-4 sm:right-6 bg-[#132a1e] text-[#f4ede4] p-5 rounded-xl shadow-xl max-w-xs border border-[#1e3f2d]">
                <p className="font-serif text-lg font-bold text-[#dfb969]">Personalised Care</p>
                <p className="text-xs text-stone-300 mt-1">
                  Tailored dosha assessments and bespoke herbal oil combinations for each guest.
                </p>
              </div>
            </div>

            {/* Text Col */}
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#5e7a57]">
                <span>Our Heritage & Philosophy</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#132a1e] leading-tight">
                Your Journey to Natural Wellness Begins Here
              </h2>

              <p className="text-stone-700 leading-relaxed text-base sm:text-lg">
                Nestled near the coastal serenity of Hikkaduwa, <strong>Sandali Ayurvedic Wellness Centre</strong> was founded on the belief that genuine rest requires holistic harmony between the body, the nervous system, and nature.
              </p>

              <p className="text-stone-600 leading-relaxed">
                Whether you have spent the week surfing the Indian Ocean waves, exploring historical Galle Fort, or seeking sanctuary from the demands of modern life, our experienced therapists guide you through restorative rituals rooted in traditional Sri Lankan Ayurveda.
              </p>

              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#132a1e] hover:text-[#5e7a57] border-b-2 border-[#c09443] pb-1 transition-colors"
                >
                  <span>Discover Our Story & Values</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: FEATURED TREATMENTS */}
      <section className="py-20 bg-[#f4ede4]/60 border-y border-stone-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5e7a57]">
                Healing Therapies
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#132a1e] mt-2">
                Discover Our Treatments
              </h2>
            </div>
            <Link
              href="/treatments"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#132a1e] hover:text-[#5e7a57] transition-colors"
            >
              <span>View All 6 Treatments</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredTreatments.map((treatment) => (
              <div
                key={treatment.id}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-stone-200/70 flex flex-col group"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={treatment.image_url}
                    alt={treatment.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 right-3 bg-[#132a1e]/90 text-white text-xs font-medium px-3 py-1 rounded-full backdrop-blur-sm flex items-center gap-1">
                    <Clock className="w-3 h-3 text-[#c09443]" />
                    {formatDuration(treatment.duration_minutes)}
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif text-xl font-bold text-[#132a1e] mb-2 group-hover:text-[#5e7a57] transition-colors">
                      {treatment.name}
                    </h3>
                    <p className="text-stone-600 text-sm line-clamp-3 mb-4 leading-relaxed">
                      {treatment.short_description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-stone-100">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <span className="text-xs text-stone-500 block">Investment</span>
                        <span className="text-base font-bold text-[#132a1e]">
                          {formatPrice(treatment.price)}
                        </span>
                      </div>
                      <Link
                        href={`/treatments/${treatment.slug}`}
                        className="text-xs font-semibold text-[#5e7a57] hover:underline"
                      >
                        Details →
                      </Link>
                    </div>

                    <Link
                      href={`/book-appointment?treatment=${treatment.id}`}
                      className="w-full inline-flex items-center justify-center gap-2 bg-[#132a1e] hover:bg-[#1e3f2d] text-white text-sm font-medium py-2.5 rounded-xl transition-colors shadow-sm"
                    >
                      <Calendar className="w-3.5 h-3.5 text-[#c09443]" />
                      <span>Book This Treatment</span>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: WHY CHOOSE SANDALI */}
      <section className="py-20 lg:py-28 bg-[#fcfaf7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5e7a57]">
              The Sandali Difference
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#132a1e] mt-2 mb-4">
              Wellness Rooted in Tradition
            </h2>
            <p className="text-stone-600 text-base sm:text-lg">
              We preserve the authenticity of Ayurvedic practice without shortcuts.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-[#f4ede4]/40 p-8 rounded-2xl border border-stone-200/60">
              <div className="w-12 h-12 rounded-xl bg-[#132a1e] text-[#dfb969] flex items-center justify-center mb-6">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-xl font-bold text-[#132a1e] mb-3">
                Authentic Herbal Formulations
              </h3>
              <p className="text-stone-600 text-sm leading-relaxed">
                All medicinal oils are prepared with therapeutic Ceylon herbs, seeds, and bark in accordance with classical Ayurvedic pharmacology.
              </p>
            </div>

            <div className="bg-[#f4ede4]/40 p-8 rounded-2xl border border-stone-200/60">
              <div className="w-12 h-12 rounded-xl bg-[#132a1e] text-[#dfb969] flex items-center justify-center mb-6">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-xl font-bold text-[#132a1e] mb-3">
                Attentive, Respectful Care
              </h3>
              <p className="text-stone-600 text-sm leading-relaxed">
                We maintain an unhurried, respectful atmosphere where your comfort, modesty, and relaxation are given paramount consideration.
              </p>
            </div>

            <div className="bg-[#f4ede4]/40 p-8 rounded-2xl border border-stone-200/60">
              <div className="w-12 h-12 rounded-xl bg-[#132a1e] text-[#dfb969] flex items-center justify-center mb-6">
                <MapPin className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-xl font-bold text-[#132a1e] mb-3">
                Peaceful Hikkaduwa Setting
              </h3>
              <p className="text-stone-600 text-sm leading-relaxed">
                Conveniently located along Galle Road in Narigama, offering a tranquil sanctuary shielded from noise and beach bustle.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: EXPERIENCE GALLERY PREVIEW */}
      <section className="py-20 bg-[#132a1e] text-[#fcfaf7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#dfb969]">
                Atmosphere & Craft
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-2">
                Experience Sandali
              </h2>
            </div>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#dfb969] hover:text-white transition-colors"
            >
              <span>Explore Full Photo Gallery</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {galleryPreview.map((item) => (
              <div
                key={item.id}
                className="group relative aspect-square rounded-xl overflow-hidden shadow-md"
              >
                <img
                  src={item.image_url}
                  alt={item.alt_text}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <p className="text-xs font-medium text-white">{item.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: GOOGLE REVIEWS & TESTIMONIALS */}
      <section className="py-20 lg:py-28 bg-[#fcfaf7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f4ede4] text-[#132a1e] text-xs font-semibold mb-3">
              <Star className="w-3.5 h-3.5 text-[#c09443] fill-[#c09443]" />
              <span>5.0 Star Guest Experiences</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#132a1e]">
              Experiences That Speak for Themselves
            </h2>
            <p className="text-stone-600 mt-3 text-sm sm:text-base">
              Verified reviews from guests and travellers visiting Hikkaduwa.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {REVIEWS_DATA.map((review) => (
              <div
                key={review.id}
                className="bg-white p-6 rounded-2xl border border-stone-200/80 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 text-[#c09443] mb-3">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#c09443]" />
                    ))}
                  </div>
                  <p className="text-stone-700 text-sm leading-relaxed italic mb-4">
                    &ldquo;{review.text}&rdquo;
                  </p>
                </div>

                <div className="pt-4 border-t border-stone-100 flex items-center justify-between text-xs">
                  <div>
                    <span className="font-semibold text-[#132a1e] block">{review.author_name}</span>
                    <span className="text-stone-400">{review.relative_time}</span>
                  </div>
                  <span className="uppercase tracking-wider text-[10px] text-stone-500 font-medium px-2 py-0.5 rounded bg-stone-100">
                    {review.source}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Review Links */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm">
            <a
              href={BUSINESS_CONFIG.googleReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[#132a1e] hover:text-[#5e7a57] font-semibold"
            >
              <span>Read All Google Reviews</span>
              <ExternalLink className="w-4 h-4 text-[#c09443]" />
            </a>
            <span className="text-stone-300">•</span>
            <a
              href={BUSINESS_CONFIG.tripadvisorUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[#132a1e] hover:text-[#5e7a57] font-semibold"
            >
              <span>View Tripadvisor Reviews</span>
              <ExternalLink className="w-4 h-4 text-[#c09443]" />
            </a>
            <span className="text-stone-300">•</span>
            <a
              href={BUSINESS_CONFIG.googleReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#5e7a57] hover:underline font-medium"
            >
              <span>Write a Review</span>
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 7: BOOKING CALL TO ACTION BANNER */}
      <section className="py-20 bg-[#132a1e] relative overflow-hidden text-center text-[#fcfaf7]">
        <div className="absolute inset-0 opacity-15">
          <img
            src="https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&q=80&w=1600"
            alt="Wellness Banner Background"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#dfb969]">
            Take a Moment for Yourself
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-3 mb-6">
            Begin Your Wellness Experience Today
          </h2>
          <p className="text-stone-200 text-base sm:text-lg max-w-2xl mx-auto mb-10 leading-relaxed font-light">
            Appointments can be reserved online in less than two minutes. Or message our team directly on WhatsApp for custom consultation.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/book-appointment"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#c09443] hover:bg-[#dfb969] text-[#132a1e] text-base font-semibold px-8 py-4 rounded-full transition-all shadow-lg active:scale-95"
            >
              <Calendar className="w-5 h-5 text-[#132a1e]" />
              <span>Book Your Treatment</span>
            </Link>

            <a
              href={`https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${encodeURIComponent(
                BUSINESS_CONFIG.whatsappMessage
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba59] text-white text-base font-medium px-8 py-4 rounded-full shadow-lg transition-all"
            >
              <MessageCircle className="w-5 h-5" />
              <span>WhatsApp Us Directly</span>
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 8: LOCATION & DIRECTIONS */}
      <section className="py-20 bg-[#f4ede4]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5e7a57]">
                Visit Us in Hikkaduwa
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#132a1e]">
                Find Your Way to Wellness
              </h2>
              <p className="text-stone-600 leading-relaxed">
                Located conveniently on Galle Road in Hikkaduwa, near Narigama Beach. Accessible by tuk-tuk, scooter, or taxi from all major Hikkaduwa and Galle hotels and guesthouses.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#c09443] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-stone-500 block">Address</span>
                    <span className="text-stone-800 font-medium">{BUSINESS_CONFIG.address}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#c09443] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-stone-500 block">Opening Hours</span>
                    <span className="text-stone-800 font-medium">{BUSINESS_CONFIG.openingHoursFormatted}</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 flex flex-wrap gap-4">
                <a
                  href={BUSINESS_CONFIG.googleMapsDirections}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#132a1e] text-white text-sm font-medium px-6 py-3 rounded-full hover:bg-[#1e3f2d] transition-colors"
                >
                  <MapPin className="w-4 h-4 text-[#c09443]" />
                  <span>Get Google Maps Directions</span>
                </a>
              </div>
            </div>

            {/* Simulated Map View Card */}
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-stone-200">
              <div className="aspect-[4/3] rounded-xl bg-stone-100 overflow-hidden relative flex items-center justify-center border border-stone-200">
                <div className="text-center p-6 space-y-3">
                  <MapPin className="w-10 h-10 text-[#c09443] mx-auto animate-bounce" />
                  <p className="font-serif font-bold text-lg text-[#132a1e]">Sandali Ayurvedic Spa</p>
                  <p className="text-xs text-stone-500 max-w-xs mx-auto">
                    Galle Road, Narigama, Hikkaduwa (Near Beach Access)
                  </p>
                  <a
                    href={BUSINESS_CONFIG.googleMapsDirections}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5e7a57] hover:underline"
                  >
                    <span>Open in Google Maps App</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
