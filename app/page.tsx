import Hero from "./layouts/Hero";
import About from "./layouts/About";
import Villa from "./layouts/Villa";
import Contact from "./layouts/Contact";
import Location from "./layouts/Location";
import Navbar from "./components/Navbar";
import Banner from "./components/Banner";

// metadataBase TIDAK diulang di sini — sudah ada di layout.tsx
export const metadata = {
  title: "Mandala | Luxury Villas for Sale in South Lombok | Building Emotions",
  description:
    "Discover Mandala, an exclusive collection of luxury villas in South Lombok. Designed by Building Emotions — premium off-plan investment opportunities for global buyers in Indonesia.",
  keywords: [
    "Luxury Villas Lombok",
    "Villas for Sale Lombok",
    "South Lombok Real Estate",
    "Indonesia Property Investment",
    "Off Plan Villas Indonesia",
    "Luxury Real Estate Indonesia",
    "Lombok Investment Property",
    "Mandala Villas",
    "villa dijual Lombok",
    "investasi properti Lombok",
  ],
  alternates: {
    canonical: "https://building-emotions.com/mandala",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { "max-image-preview": "large" },
  },
  openGraph: {
    type: "website",
    siteName: "Building Emotions",
    title: "Mandala | Luxury Villas in South Lombok",
    description:
      "Exclusive off-plan luxury villas in South Lombok designed for international buyers seeking lifestyle and investment opportunities in Indonesia.",
    url: "https://building-emotions.com/mandala",
    locale: "en_US",
    images: [
      {
        url: "/mandala-og.png",
        width: 1200,
        height: 630,
        alt: "Mandala Luxury Villas — South Lombok hillside ocean view",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mandala | Luxury Villas in South Lombok",
    description:
      "Discover premium villas in South Lombok with strong investment potential and exceptional tropical living.",
    images: ["/mandala-og.png"],
  },
};

export default function Home() {
  // JSON-LD: kombinasi LodgingBusiness + ItemList villa
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LodgingBusiness",
        "@id": "https://building-emotions.com/mandala#business",
        name: "Mandala Villas",
        description:
          "Boutique luxury villa development in South Lombok, Indonesia. Off-plan investment villas with panoramic ocean views.",
        url: "https://building-emotions.com/mandala",
        logo: "https://building-emotions.com/logo.png",
        image: "https://building-emotions.com/mandala-og.png",
        telephone: "+6287846024390",
        email: "jamie@be-investment.com",
        priceRange: "USD 245,000 – USD 495,000",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Tumpak, Pujut",
          addressLocality: "South Lombok",
          addressRegion: "West Nusa Tenggara",
          addressCountry: "ID",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: "-8.9",
          longitude: "116.3",
        },
        amenityFeature: [
          { "@type": "LocationFeatureSpecification", name: "Private Pool", value: true },
          { "@type": "LocationFeatureSpecification", name: "Ocean View", value: true },
          { "@type": "LocationFeatureSpecification", name: "Hill View", value: true },
        ],
      },
      {
        "@type": "ItemList",
        name: "Mandala Villa Types",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            item: {
              "@type": "Accommodation",
              name: "Mandala Ocean View",
              description:
                "Two-bedroom villa with floor-to-ceiling glass framing sweeping ocean panoramas. 180 sqm.",
              numberOfRooms: 2,
              floorSize: { "@type": "QuantitativeValue", value: 180, unitCode: "MTK" },
              offers: {
                "@type": "Offer",
                price: "245000",
                priceCurrency: "USD",
                availability: "https://schema.org/InStock",
              },
            },
          },
          {
            "@type": "ListItem",
            position: 2,
            item: {
              "@type": "Accommodation",
              name: "Mandala Hillside Retreat",
              description:
                "Three-bedroom residence elevated among the tree line with wraparound terrace. 240 sqm.",
              numberOfRooms: 3,
              floorSize: { "@type": "QuantitativeValue", value: 240, unitCode: "MTK" },
              offers: {
                "@type": "Offer",
                price: "325000",
                priceCurrency: "USD",
                availability: "https://schema.org/InStock",
              },
            },
          },
          {
            "@type": "ListItem",
            position: 3,
            item: {
              "@type": "Accommodation",
              name: "Mandala Signature Villa",
              description:
                "Four-bedroom estate with private infinity pool and uninterrupted sunset views. 320 sqm.",
              numberOfRooms: 4,
              floorSize: { "@type": "QuantitativeValue", value: 320, unitCode: "MTK" },
              offers: {
                "@type": "Offer",
                price: "495000",
                priceCurrency: "USD",
                availability: "https://schema.org/InStock",
              },
            },
          },
        ],
      },
      {
        "@type": "Organization",
        "@id": "https://building-emotions.com#org",
        name: "Building Emotions",
        url: "https://building-emotions.com",
        logo: "https://building-emotions.com/logo.png",
        description:
          "Boutique luxury villa developer in South Lombok specializing in premium off-plan real estate investments.",
        areaServed: "South Lombok, Indonesia",
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+6287846024390",
          email: "jamie@be-investment.com",
          contactType: "sales",
          availableLanguage: ["English", "Indonesian"],
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Navbar />

      {/* H1 ada di dalam Hero */}
      <Hero />

      {/* Banner — judul menggunakan <p> bukan <h1> karena H1 sudah di Hero */}
      <Banner>
        <div className="flex flex-col items-start justify-start gap-5 sm:gap-6 text-gold w-full">
          <div>
            {/* Bukan h1 — pakai p agar hierarki heading tetap bersih */}
            <p className="text-3xl sm:text-4xl md:text-5xl font-bold">
              Mandala Villa
            </p>
            <p className="text-base sm:text-lg text-gold/80 mt-2">
              Villas in South Lombok with breathtaking ocean views and serene hillside surroundings.
            </p>
          </div>

          <div className="flex flex-wrap gap-6 sm:gap-10 border-t border-gold/30 pt-5 sm:pt-6 w-full">
            <div data-aos="flip-up">
              <p className="text-xs uppercase tracking-[0.2em] text-gold/60">Units Available</p>
              <p className="text-xl sm:text-2xl font-semibold">8</p>
            </div>
            <div data-aos="flip-up">
              <p className="text-xs uppercase tracking-[0.2em] text-gold/60">Starting From</p>
              <p className="text-xl sm:text-2xl font-semibold">USD 245,000</p>
            </div>
            <div data-aos="flip-up">
              <p className="text-xs uppercase tracking-[0.2em] text-gold/60">Bedrooms</p>
              <p className="text-xl sm:text-2xl font-semibold">2 – 3</p>
            </div>
          </div>

          <a
            className="mt-2 sm:mt-4 px-6 sm:px-8 py-3 sm:py-4 rounded-md bg-gold text-cream uppercase tracking-[0.15em] text-xs sm:text-sm font-medium hover:bg-gold/90 transition-all duration-300"
            href="#contact"
            data-aos="zoom-in-right"
            aria-label="Request Mandala Villa brochure via WhatsApp"
          >
            Request Brochure
          </a>
        </div>
      </Banner>

      <About />
      <Location />
      <Villa />
      <Contact />

      {/* Footer — penting untuk E-E-A-T dan internal linking */}
      <footer className="w-full bg-warm-charcoal border-t border-cream/10 py-10 px-6 sm:px-10 md:px-16">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-cream/40 text-xs uppercase tracking-[0.15em]">
          <p>© {new Date().getFullYear()} Building Emotions. All rights reserved.</p>
          <address className="not-italic flex flex-col sm:flex-row gap-3 sm:gap-6">
            <a href="mailto:jamie@be-investment.com" className="hover:text-gold transition-colors duration-300">
              jamie@be-investment.com
            </a>
            <a href="tel:+6287846024390" className="hover:text-gold transition-colors duration-300">
              +62 878 4602 4390
            </a>
            <span>South Lombok, Indonesia</span>
          </address>
        </div>
      </footer>
    </>
  );
}