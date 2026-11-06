import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloating from "@/components/WhatsAppFloating";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://sandaliwellness.com"),
  title: {
    default: "Sandali Ayurvedic Wellness Centre | Ayurvedic Spa in Hikkaduwa, Sri Lanka",
    template: "%s | Sandali Ayurvedic Wellness Centre Hikkaduwa",
  },
  description:
    "Experience authentic Ayurvedic wellness at Sandali Ayurvedic Centre in Hikkaduwa, Sri Lanka. Traditional Abhyanga massage, Shirodhara, herbal steam baths, and natural therapies.",
  keywords: [
    "Ayurvedic Spa in Hikkaduwa",
    "Ayurvedic Massage Hikkaduwa",
    "Sandali Ayurvedic Spa",
    "Traditional Ayurveda Sri Lanka",
    "Shirodhara Hikkaduwa",
    "Spa near Hikkaduwa beach",
    "Ayurvedic treatments Southern Sri Lanka",
  ],
  authors: [{ name: "Sandali Ayurvedic Wellness Centre" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://sandaliwellness.com",
    siteName: "Sandali Ayurvedic Wellness Centre",
    title: "Sandali Ayurvedic Wellness Centre | Hikkaduwa, Sri Lanka",
    description:
      "Traditional Ayurvedic treatments, massage therapies, Shirodhara, and relaxation in Hikkaduwa, Sri Lanka. Book your appointment online.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=1200",
        width: 1200,
        height: 630,
        alt: "Sandali Ayurvedic Wellness Centre Hikkaduwa",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "DaySpa",
    name: "Sandali Ayurvedic Wellness Centre",
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=1200",
    url: "https://sandaliwellness.com",
    telephone: "+94771234567",
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Galle Road, Narigama",
      addressLocality: "Hikkaduwa",
      addressRegion: "Southern Province",
      addressCountry: "LK",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 6.1395,
      longitude: 80.1063,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "09:00",
        closes: "19:00",
      },
    ],
    sameAs: [
      "https://www.tripadvisor.com/Attraction_Review-g304134-d12072378-Reviews-Sandali_Ayurvedic_Spa-Hikkaduwa_Galle_District_Southern_Province.html",
    ],
  };

  return (
    <html
      lang="en"
      className={`${playfair.variable} ${jakarta.variable}`}
      suppressHydrationWarning
    >
      <body
        className="min-h-screen flex flex-col bg-[#fcfaf7] text-[#22201e] selection:bg-[#5e7a57] selection:text-white"
        suppressHydrationWarning
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Navbar />
        <main className="flex-1">{children}</main>
        <WhatsAppFloating />
        <Footer />
      </body>
    </html>
  );
}
