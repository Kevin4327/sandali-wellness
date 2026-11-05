"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, Calendar, Clock, MapPin } from "lucide-react";
import { BUSINESS_CONFIG } from "@/lib/data";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Treatments", href: "/treatments" },
    { name: "About Us", href: "/about" },
    { name: "Gallery", href: "/gallery" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/contact" },
  ];

  const isAdmin = pathname.startsWith("/admin");
  if (isAdmin) {
    return null; // Admin has its own layout
  }

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300">
      {/* Top Notification Bar */}
      <div className="bg-[#132a1e] text-[#f4ede4] text-xs py-2 px-4 border-b border-[#1e3f2d]">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center gap-4 text-xs font-medium">
            <span className="flex items-center gap-1.5 opacity-90">
              <MapPin className="w-3.5 h-3.5 text-[#c09443]" />
              Galle Rd, Hikkaduwa, Sri Lanka
            </span>
            <span className="hidden sm:flex items-center gap-1.5 opacity-90">
              <Clock className="w-3.5 h-3.5 text-[#c09443]" />
              {BUSINESS_CONFIG.openingHoursFormatted}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={`tel:${BUSINESS_CONFIG.phoneRaw}`}
              className="flex items-center gap-1.5 hover:text-[#c09443] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#c09443]" />
              <span>{BUSINESS_CONFIG.phone}</span>
            </a>
            <Link
              href="/admin"
              className="text-stone-400 hover:text-stone-200 transition-colors hidden md:inline-block text-[11px]"
            >
              Staff Portal
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav
        className={`w-full transition-all duration-300 ${
          scrolled
            ? "bg-[#fcfaf7]/95 backdrop-blur-md shadow-sm py-3.5 border-b border-stone-200/80"
            : "bg-[#fcfaf7] py-4 border-b border-stone-200/60"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          {/* Logo & Brand */}
          <Link href="/" className="flex flex-col group">
            <span className="font-serif text-2xl sm:text-3xl font-semibold tracking-wide text-[#132a1e] group-hover:text-[#5e7a57] transition-colors">
              Sandali
            </span>
            <span className="text-[10px] tracking-[0.25em] uppercase text-[#4d4036] font-medium -mt-1">
              Ayurvedic Wellness Centre
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-sm font-medium tracking-wide transition-colors relative py-1 ${
                    isActive
                      ? "text-[#132a1e] font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-[#c09443]"
                      : "text-stone-700 hover:text-[#132a1e]"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          {/* Actions & Book CTA */}
          <div className="hidden sm:flex items-center space-x-4">
            <Link
              href="/book-appointment"
              className="inline-flex items-center gap-2 bg-[#132a1e] hover:bg-[#1e3f2d] text-[#fcfaf7] text-sm font-medium px-5 py-2.5 rounded-full transition-all shadow-sm hover:shadow active:scale-[0.98]"
            >
              <Calendar className="w-4 h-4 text-[#c09443]" />
              <span>Book Appointment</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <Link
              href="/book-appointment"
              className="inline-flex items-center gap-1.5 bg-[#132a1e] text-[#fcfaf7] text-xs font-medium px-3.5 py-2 rounded-full sm:hidden"
            >
              <Calendar className="w-3.5 h-3.5 text-[#c09443]" />
              <span>Book</span>
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-stone-700 hover:text-[#132a1e] hover:bg-stone-100 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {isOpen && (
          <div className="lg:hidden bg-[#fcfaf7] border-b border-stone-200 px-4 pt-3 pb-6 space-y-3 animate-in fade-in slide-in-from-top-4 duration-200">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`block py-2 text-base font-medium transition-colors ${
                    isActive
                      ? "text-[#132a1e] font-semibold pl-2 border-l-2 border-[#c09443]"
                      : "text-stone-700 hover:text-[#132a1e]"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
            <div className="pt-2 border-t border-stone-200 flex flex-col gap-2">
              <Link
                href="/book-appointment"
                onClick={() => setIsOpen(false)}
                className="w-full flex items-center justify-center gap-2 bg-[#132a1e] text-[#fcfaf7] text-sm font-medium py-3 rounded-full"
              >
                <Calendar className="w-4 h-4 text-[#c09443]" />
                Book Your Treatment
              </Link>
              <Link
                href="/admin"
                onClick={() => setIsOpen(false)}
                className="text-center text-xs text-stone-500 py-1"
              >
                Staff Admin Login
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
