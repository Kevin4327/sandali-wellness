import { notFound } from "next/navigation";
import Link from "next/link";
import { Clock, Calendar, Check, ArrowLeft, Shield, Sparkles, MessageCircle, HelpCircle } from "lucide-react";
import { TREATMENTS_DATA, BUSINESS_CONFIG } from "@/lib/data";
import { formatPrice, formatDuration } from "@/lib/utils";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return TREATMENTS_DATA.map((t) => ({
    slug: t.slug,
  }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const treatment = TREATMENTS_DATA.find((t) => t.slug === slug);
  if (!treatment) return { title: "Treatment Not Found" };

  return {
    title: `${treatment.name} | Sandali Ayurvedic Wellness Centre Hikkaduwa`,
    description: treatment.short_description,
    openGraph: {
      title: `${treatment.name} - Sandali Ayurvedic Spa Hikkaduwa`,
      description: treatment.short_description,
      images: [{ url: treatment.image_url }],
    },
  };
}

export default async function TreatmentDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const treatment = TREATMENTS_DATA.find((t) => t.slug === slug);

  if (!treatment) {
    notFound();
  }

  const relatedTreatments = TREATMENTS_DATA.filter((t) => t.id !== treatment.id).slice(0, 3);

  return (
    <div className="py-12 sm:py-20 bg-[#fcfaf7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb & Back */}
        <div className="mb-8">
          <Link
            href="/treatments"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#5e7a57] hover:text-[#132a1e] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Treatments</span>
          </Link>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column: Details */}
          <div className="lg:col-span-7 space-y-10">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f4ede4] text-[#132a1e] text-xs font-semibold mb-4">
                <Sparkles className="w-3.5 h-3.5 text-[#c09443]" />
                <span>Authentic Ceylon Ayurveda</span>
              </div>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#132a1e] leading-tight">
                {treatment.name}
              </h1>
              <p className="text-lg text-stone-600 mt-4 leading-relaxed font-light">
                {treatment.short_description}
              </p>
            </div>

            {/* Primary Image */}
            <div className="rounded-2xl overflow-hidden shadow-lg aspect-[16/10] relative">
              <img
                src={treatment.image_url}
                alt={treatment.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* In-Depth Description */}
            <div className="space-y-4">
              <h2 className="font-serif text-2xl font-bold text-[#132a1e]">
                About This Therapy
              </h2>
              <p className="text-stone-700 leading-relaxed whitespace-pre-line text-base">
                {treatment.full_description || treatment.short_description}
              </p>
            </div>

            {/* Key Benefits */}
            {treatment.benefits && treatment.benefits.length > 0 && (
              <div className="bg-[#f4ede4]/60 p-8 rounded-2xl border border-stone-200/80">
                <h3 className="font-serif text-xl font-bold text-[#132a1e] mb-4">
                  Key Therapeutic Benefits
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {treatment.benefits.map((benefit, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-[#132a1e] flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-[#dfb969]" />
                      </div>
                      <span className="text-sm text-stone-700">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Ideal For */}
            {treatment.ideal_for && (
              <div className="border-l-4 border-[#c09443] pl-6 py-2">
                <h3 className="font-serif text-lg font-bold text-[#132a1e] mb-1">
                  Ideal For
                </h3>
                <p className="text-stone-600 text-sm">{treatment.ideal_for}</p>
              </div>
            )}

            {/* Preparation & FAQs */}
            <div className="space-y-6 pt-4 border-t border-stone-200">
              <h2 className="font-serif text-2xl font-bold text-[#132a1e] flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-[#c09443]" />
                <span>What to Expect & FAQ</span>
              </h2>

              <div className="space-y-4">
                <div className="bg-white p-5 rounded-xl border border-stone-200">
                  <h4 className="font-semibold text-stone-900 text-sm mb-1">
                    What should I wear?
                  </h4>
                  <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
                    We provide hygienic disposable undergarments and fresh linen towels. We advise wearing comfortable, loose clothing that you don&apos;t mind if slight residual herbal oil touches.
                  </p>
                </div>

                <div className="bg-white p-5 rounded-xl border border-stone-200">
                  <h4 className="font-semibold text-stone-900 text-sm mb-1">
                    Can I shower right after the massage?
                  </h4>
                  <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
                    Ayurveda recommends allowing the warm medicated oils to absorb for 20-30 minutes so therapeutic botanicals permeate the tissues. A warm shower or herbal steam is provided afterwards.
                  </p>
                </div>

                <div className="bg-white p-5 rounded-xl border border-stone-200">
                  <h4 className="font-semibold text-stone-900 text-sm mb-1">
                    Can I book for a couple or two people simultaneously?
                  </h4>
                  <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
                    Yes! Simultaneous sessions are available depending on daily therapist schedules. Please mention this in the booking notes or WhatsApp us directly.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Sticky Booking Card */}
          <div className="lg:col-span-5">
            <div className="sticky top-28 bg-white p-8 rounded-2xl shadow-md border border-stone-200/90 space-y-6">
              <div className="border-b border-stone-100 pb-6">
                <span className="text-xs uppercase font-semibold tracking-wider text-stone-400 block mb-1">
                  Treatment Overview
                </span>
                <h3 className="font-serif text-2xl font-bold text-[#132a1e]">
                  {treatment.name}
                </h3>

                <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-stone-600 text-sm">
                    <Clock className="w-4 h-4 text-[#c09443]" />
                    <span>{formatDuration(treatment.duration_minutes)}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-stone-400 block">Investment</span>
                    <span className="text-xl font-bold text-[#132a1e]">
                      {formatPrice(treatment.price)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-3 text-xs text-stone-600">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-[#5e7a57]" />
                  <span>No upfront online payment required</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-[#5e7a57]" />
                  <span>Free cancellation up to 4 hours in advance</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-[#5e7a57]" />
                  <span>Immediate confirmation or WhatsApp receipt</span>
                </div>
              </div>

              {/* Direct Booking Link */}
              <div className="pt-2 space-y-3">
                <Link
                  href={`/book-appointment?treatment=${treatment.id}`}
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#132a1e] hover:bg-[#1e3f2d] text-white text-base font-semibold py-4 rounded-xl transition-all shadow-md active:scale-[0.99]"
                >
                  <Calendar className="w-5 h-5 text-[#c09443]" />
                  <span>Book This Treatment</span>
                </Link>

                <a
                  href={`https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${encodeURIComponent(
                    `Hello Sandali, I would like to enquire about booking "${treatment.name}".`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#f4ede4] hover:bg-stone-200 text-[#132a1e] text-sm font-medium py-3 rounded-xl transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#25D366]" />
                  <span>Enquire on WhatsApp</span>
                </a>
              </div>

              <div className="p-4 bg-stone-50 rounded-xl text-center">
                <p className="text-xs text-stone-500">
                  Location: {BUSINESS_CONFIG.address}
                </p>
                <p className="text-xs font-semibold text-stone-700 mt-1">
                  Daily Open: 9:00 AM – 7:00 PM
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Related Treatments Section */}
        <div className="mt-24 pt-16 border-t border-stone-200">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#132a1e] mb-8">
            Other Recommended Therapies
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedTreatments.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl overflow-hidden shadow-sm border border-stone-200 group flex flex-col justify-between p-5"
              >
                <div>
                  <h3 className="font-serif font-bold text-lg text-[#132a1e] group-hover:text-[#5e7a57] transition-colors mb-1">
                    {item.name}
                  </h3>
                  <p className="text-stone-500 text-xs line-clamp-2 mb-4">
                    {item.short_description}
                  </p>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-stone-100">
                  <span className="text-sm font-bold text-stone-900">
                    {formatPrice(item.price)}
                  </span>
                  <Link
                    href={`/treatments/${item.slug}`}
                    className="text-xs font-semibold text-[#5e7a57] hover:underline"
                  >
                    View →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
