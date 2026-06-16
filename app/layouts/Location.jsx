"use client";
import { useEffect, useRef } from "react";

const distances = [
  { place: "Kuta Lombok", time: "~15 min", detail: "Beaches & dining" },
  { place: "Airport", time: "~25 min", detail: "Lombok International" },
  { place: "Selong Belanak", time: "~20 min", detail: "World-class surf" },
  { place: "Mawun Beach", time: "~15 min", detail: "Pristine cove" },
];

export default function Location() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll("[data-animate]").forEach((el, i) => {
              setTimeout(() => el.classList.add("animate-in"), i * 120);
            });
          }
        });
      },
      { threshold: 0.08 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="location"
      ref={sectionRef}
      className="w-full bg-warm-charcoal py-16 sm:py-24 md:py-36 overflow-hidden"
      aria-labelledby="location-heading"
    >
      <style>{`
        [data-animate] {
          opacity: 0;
          transform: translateY(28px);
          transition: opacity 0.75s cubic-bezier(0.16, 1, 0.3, 1),
                      transform 0.75s cubic-bezier(0.16, 1, 0.3, 1);
        }
        [data-animate].animate-in {
          opacity: 1;
          transform: translateY(0);
        }
        .distance-card {
          border-left: 1px solid rgba(174,139,87,0.25);
          transition: border-color 0.3s ease, background 0.3s ease;
        }
        .distance-card:hover {
          border-color: rgba(174,139,87,0.8);
          background: rgba(174,139,87,0.06);
        }
        .map-frame {
          transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.6s ease;
        }
        .map-frame:hover {
          transform: scale(1.01);
          box-shadow: 0 32px 80px rgba(0,0,0,0.5);
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-6 sm:px-10 md:px-16">

        {/* Header row */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 md:gap-10 mb-12 md:mb-16">
          <div>
            <span data-animate className="inline-flex items-center gap-3 text-gold uppercase tracking-[0.3em] text-xs mb-4 md:mb-6 block">
              <span className="w-8 h-px bg-gold inline-block" />
              Location
            </span>
            <h2
              id="location-heading"
              data-animate
              className="text-cream text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light leading-tight"
            >
              Nestled in the hills<br />
              <span className="text-gold">of South Lombok.</span>
            </h2>
          </div>

          <p data-animate className="text-cream/60 text-base leading-relaxed max-w-xs sm:max-w-sm md:text-right">
            Tumpak, Pujut. Where seclusion and accessibility
            exist in perfect balance.
          </p>
        </div>

        {/* Map */}
        <div data-animate className="map-frame overflow-hidden rounded-xl sm:rounded-2xl shadow-2xl mb-8 md:mb-12">
          <iframe
            title="Mandala Villa location — Tumpak, Pujut, South Lombok"
            src="https://maps.google.com/maps?q=Tumpak%20Pujut%20Central%20Lombok%20Regency%20West%20Nusa%20Tenggara&t=&z=13&ie=UTF8&iwloc=&output=embed"
            width="100%"
            height="340"
            style={{ border: 0, display: "block" }}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
            className="sm:h-[420px] md:h-[500px]"
          />
        </div>

        {/* Distance cards — 2-col on mobile, 4-col on md+ */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-0">
          {distances.map((d) => (
            <div
              key={d.place}
              data-animate
              className="distance-card px-4 sm:px-6 py-6 sm:py-8 cursor-default"
            >
              <p className="text-gold uppercase text-xs tracking-[0.2em] mb-2 sm:mb-3">
                {d.place}
              </p>
              <p className="text-cream text-xl sm:text-2xl md:text-3xl font-light mb-1">
                {d.time}
              </p>
              <p className="text-cream/40 text-xs uppercase tracking-[0.15em]">
                {d.detail}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}