"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, Mail, MapPin, Clock, ExternalLink } from "lucide-react";
import { BUSINESS_CONFIG } from "@/lib/data";

export default function Footer() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <footer className="bg-[#132a1e] text-[#f4ede4] pt-16 pb-12 border-t border-[#1e3f2d]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand Col */}
          <div className="space-y-4">
            <span className="font-serif text-2xl font-bold tracking-wide text-[#fcfaf7]">
              Sandali
            </span>
            <p className="text-xs uppercase tracking-[0.2em] text-[#c09443]">
              Ayurvedic Wellness Centre
            </p>
            <p className="text-sm text-stone-300 leading-relaxed">
              Rooted in centuries-old Sri Lankan Ayurvedic healing wisdom. We offer restorative body therapies, herbal steam rituals, and authentic wellness care in Hikkaduwa.
            </p>
            <div className="pt-2 flex items-center gap-3">
              <a
                href={BUSINESS_CONFIG.tripadvisorUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-[#dfb969] hover:underline"
              >
                <span>Tripadvisor Reviews</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              <span className="text-stone-500">•</span>
              <a
                href={BUSINESS_CONFIG.googleReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-[#dfb969] hover:underline"
              >
                <span>Google Reviews</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Treatments Col */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#c09443] mb-4">
              Ayurvedic Treatments
            </h3>
            <ul className="space-y-2.5 text-sm text-stone-300">
              <li>
                <Link href="/treatments/full-body-ayurvedic-massage" className="hover:text-white transition-colors">
                  Full Body Abhyanga Massage
                </Link>
              </li>
              <li>
                <Link href="/treatments/shirodhara-head-massage" className="hover:text-white transition-colors">
                  Shirodhara & Head Therapy
                </Link>
              </li>
              <li>
                <Link href="/treatments/herbal-steam-bath-body-polish" className="hover:text-white transition-colors">
                  Herbal Steam Bath (Swedana)
                </Link>
              </li>
              <li>
                <Link href="/treatments/padabhyanga-foot-massage" className="hover:text-white transition-colors">
                  Padabhyanga Foot Massage
                </Link>
              </li>
              <li>
                <Link href="/treatments/pinda-sweda-herbal-bolus" className="hover:text-white transition-colors">
                  Pinda Sweda (Herbal Bolus)
                </Link>
              </li>
              <li>
                <Link href="/treatments" className="text-[#dfb969] hover:underline inline-block pt-1">
                  View All Treatments →
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#c09443] mb-4">
              Navigation & Information
            </h3>
            <ul className="space-y-2.5 text-sm text-stone-300">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Our Centre & Philosophy
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-white transition-colors">
                  Atmosphere & Gallery
                </Link>
              </li>
              <li>
                <Link href="/book-appointment" className="hover:text-white transition-colors">
                  Online Appointment Booking
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-white transition-colors">
                  Ayurveda Articles & Travel Guides
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Location & Contact
                </Link>
              </li>
              <li>
                <Link href="/admin" className="text-stone-400 hover:text-stone-200 transition-colors">
                  Admin Management Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Location & Opening Hours */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#c09443] mb-4">
              Visit & Contact
            </h3>
            <div className="space-y-3 text-sm text-stone-300">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#c09443] shrink-0 mt-0.5" />
                <span>{BUSINESS_CONFIG.address}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#c09443] shrink-0" />
                <span>Open Daily: 9:00 AM – 7:00 PM</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#c09443] shrink-0" />
                <a href={`tel:${BUSINESS_CONFIG.phoneRaw}`} className="hover:text-white transition-colors">
                  {BUSINESS_CONFIG.phone}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#c09443] shrink-0" />
                <a href={`mailto:${BUSINESS_CONFIG.email}`} className="hover:text-white transition-colors">
                  {BUSINESS_CONFIG.email}
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 mt-8 border-t border-[#1e3f2d] flex flex-col sm:flex-row justify-between items-center text-xs text-stone-400 gap-4">
          <p>
            © 2026 Sandali Ayurvedic Wellness Centre. All rights reserved. Hikkaduwa, Sri Lanka.
          </p>
          <div className="flex items-center space-x-6">
            <span>Traditional Ayurveda</span>
            <span>Natural Herbal Oils</span>
            <span>Certified Therapists</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
