"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";

const villas = [
  {
    name: "Mandala Ocean View",
    image: "/villa-1.jpg",
    bedrooms: "2 Bedrooms",
    size: "180 sqm",
    price: "From USD 245,000",
    tag: "Most Popular",
    description:
      "A refined two-bedroom villa with floor-to-ceiling glass that frames sweeping ocean panoramas.",
  },
  {
    name: "Mandala Hillside Retreat",
    image: "/villa-2.jpg",
    bedrooms: "3 Bedrooms",
    size: "240 sqm",
    price: "From USD 325,000",
    tag: null,
    description:
      "Elevated among the tree line, this three-bedroom residence offers privacy and a wraparound terrace.",
  },
  {
    name: "Mandala Signature Villa",
    image: "/villa-3.jpg",
    bedrooms: "4 Bedrooms",
    size: "320 sqm",
    price: "From USD 495,000",
    tag: "Signature",
    description:
      "Our flagship villa. A four-bedroom estate with a private infinity pool and uninterrupted sunset views.",
  },
];

export default function Villa() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll("[data-animate]").forEach((el, i) => {
              setTimeout(() => el.classList.add("animate-in"), i * 160);
            });
          }
        });
      },
      { threshold: 0.05 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="villas"
      ref={sectionRef}
      className="w-full bg-cream py-16 sm:py-24 md:py-36 overflow-hidden"
      aria-labelledby="villa-heading"
    >
      <style>{`
        [data-animate] {
          opacity: 0;
          transform: translateY(36px);
          transition: opacity 0.85s cubic-bezier(0.16, 1, 0.3, 1),
                      transform 0.85s cubic-bezier(0.16, 1, 0.3, 1);
        }
        [data-animate].animate-in {
          opacity: 1;
          transform: translateY(0);
        }
        .villa-card {
          transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1),
                      box-shadow 0.5s ease;
        }
        .villa-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 40px 80px rgba(31,28,21,0.18);
        }
        .villa-img {
          transition: transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .villa-card:hover .villa-img {
          transform: scale(1.06);
        }
        .villa-btn {
          position: relative;
          overflow: hidden;
        }
        .villa-btn::after {
          content: '';
          position: absolute;
          inset: 0;
          background: #AE8B57;
          transform: translateX(-101%);
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          z-index: 0;
        }
        .villa-btn:hover::after {
          transform: translateX(0);
        }
        .villa-btn span {
          position: relative;
          z-index: 1;
          transition: color 0.4s ease;
        }
        .villa-btn:hover span {
          color: #F3EEE8;
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-6 sm:px-10 md:px-16">

        {/* Header */}
        <div className="mb-12 md:mb-20 max-w-2xl">
          <span data-animate className="inline-flex items-center gap-3 text-gold uppercase tracking-[0.3em] text-xs mb-6 md:mb-8 block">
            <span className="w-8 h-px bg-gold inline-block" />
            The Villas
          </span>
          <h2
            id="villa-heading"
            data-animate
            className="text-warm-charcoal text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light leading-tight"
          >
            Designed for modern<br />
            <span className="text-gold italic">tropical living.</span>
          </h2>
          <p data-animate className="text-warm-charcoal/60 text-base mt-5 md:mt-6 leading-relaxed">
            Three distinct typologies each a study in light, materiality,
            and the art of living above the horizon.
          </p>
        </div>

        {/* Villa cards
            - Mobile: single column stack
            - Tablet (sm): 2-col grid
            - Desktop (md+): 3-col with stagger
        */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 items-start">
          {villas.map((villa, i) => (
            <div
              key={villa.name}
              data-animate
              className={`villa-card group bg-white overflow-hidden rounded-xl sm:rounded-2xl shadow-md ${
                i === 1 ? "md:mt-12" : ""
              }`}
            >
              {/* Image */}
              <div className="relative h-[240px] sm:h-[300px] md:h-[340px] lg:h-[380px] overflow-hidden">
                <Image
                  src={villa.image}
                  alt={`${villa.name} — ${villa.bedrooms}, ${villa.size}, South Lombok`}
                  fill
                  className="villa-img object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-warm-charcoal/60 to-transparent" />

                {villa.tag && (
                  <div className="absolute top-4 left-4 bg-gold text-cream text-xs uppercase tracking-[0.2em] px-3 py-1.5">
                    {villa.tag}
                  </div>
                )}

                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-cream/60 text-xs uppercase tracking-[0.15em]">Starting From</p>
                  <p className="text-cream text-lg sm:text-xl font-light">{villa.price}</p>
                </div>
              </div>

              {/* Content */}
              <div className="p-5 sm:p-7">
                <h3 className="text-warm-charcoal text-lg sm:text-xl font-light mb-1">
                  {villa.name}
                </h3>
                <div className="flex gap-3 sm:gap-4 text-xs uppercase tracking-[0.15em] text-gold mb-3 sm:mb-4">
                  <span>{villa.bedrooms}</span>
                  <span className="text-gold/30">·</span>
                  <span>{villa.size}</span>
                </div>
                <p className="text-warm-charcoal/60 text-sm leading-relaxed mb-5 sm:mb-7">
                  {villa.description}
                </p>

                <button
                  className="villa-btn border border-gold text-gold px-5 sm:px-6 py-2.5 sm:py-3 text-xs uppercase tracking-[0.2em] w-full sm:w-auto"
                  aria-label={`View details for ${villa.name}`}
                >
                  <span>View Details</span>
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}