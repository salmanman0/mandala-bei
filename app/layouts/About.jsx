"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";

export default function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll("[data-animate]").forEach((el, i) => {
              setTimeout(() => {
                el.classList.add("animate-in");
              }, i * 150);
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full bg-cream overflow-hidden"
      aria-labelledby="about-heading"
    >
      <style>{`
        [data-animate] {
          opacity: 0;
          transform: translateY(32px);
          transition: opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1),
                      transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
        }
        [data-animate].animate-in {
          opacity: 1;
          transform: translateY(0);
        }
        .about-image-wrap {
          clip-path: polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%);
          transition: clip-path 0.7s cubic-bezier(0.16, 1, 0.3, 1);
        }
        @media (min-width: 768px) {
          .about-image-wrap {
            clip-path: polygon(8% 0%, 100% 0%, 100% 100%, 0% 100%);
          }
          .about-image-wrap:hover {
            clip-path: polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%);
          }
        }
        .about-quote-card {
          left: 1rem;
          bottom: 1.5rem;
          max-width: 220px;
        }
        @media (min-width: 768px) {
          .about-quote-card {
            left: -2rem;
            bottom: 2.5rem;
            max-width: 260px;
          }
        }
        @media (min-width: 1024px) {
          .about-quote-card {
            left: -3rem;
          }
        }
      `}</style>

      <div className="grid md:grid-cols-2">

        {/* LEFT — Text */}
        <div className="flex flex-col justify-center px-6 sm:px-10 md:px-16 lg:px-24 py-16 md:py-28 lg:py-36">

          <div data-animate>
            <span className="inline-flex items-center gap-3 text-gold uppercase tracking-[0.3em] text-xs mb-6 md:mb-8">
              <span className="w-8 h-px bg-gold inline-block" />
              About Mandala
            </span>
          </div>

          <h2
            id="about-heading"
            data-animate
            className="text-warm-charcoal text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light leading-[1.1] mb-8 md:mb-10"
          >
            A sanctuary{" "}
            <em className="not-italic text-gold">above</em>{" "}
            the ordinary.
          </h2>

          <div className="space-y-4 md:space-y-5 text-warm-charcoal/70 text-base leading-relaxed">
            <p data-animate>
              Nestled among the rolling hills of South Lombok, Mandala is a
              boutique villa development designed for those who seek more than
              just a property a way of life shaped by nature, stillness, and
              exceptional design.
            </p>
            <p data-animate>
              Every villa is thoughtfully positioned to capture panoramic ocean
              views, cooling tropical breezes, and breathtaking sunsets that
              colour the hillside in gold.
            </p>
            <p data-animate>
              Whether as a holiday retreat, a permanent residence, or a
              long-term investment, Mandala offers a rare opportunity in one of
              Indonesia's most promising coastal destinations.
            </p>
          </div>

          {/* Stats — scrollable row on mobile */}
          <div
            data-animate
            className="mt-10 md:mt-12 flex flex-wrap sm:flex-nowrap gap-6 sm:gap-10 border-t border-warm-charcoal/10 pt-6 md:pt-8 overflow-x-auto pb-1"
          >
            <div className="shrink-0">
              <p className="text-2xl sm:text-3xl font-light text-warm-charcoal">8</p>
              <p className="text-xs uppercase tracking-[0.2em] text-gold/70 mt-1">Exclusive Units</p>
            </div>
            <div className="w-px h-10 bg-warm-charcoal/15 shrink-0 self-center" />
            <div className="shrink-0">
              <p className="text-2xl sm:text-3xl font-light text-warm-charcoal">2026</p>
              <p className="text-xs uppercase tracking-[0.2em] text-gold/70 mt-1">Completion</p>
            </div>
            <div className="w-px h-10 bg-warm-charcoal/15 shrink-0 self-center" />
            <div className="shrink-0">
              <p className="text-2xl sm:text-3xl font-light text-warm-charcoal">180+</p>
              <p className="text-xs uppercase tracking-[0.2em] text-gold/70 mt-1">sqm From</p>
            </div>
          </div>

        </div>

        {/* RIGHT — Image */}
        <div data-animate className="relative min-h-[56vw] sm:min-h-[420px] md:min-h-full">
          <div className="about-image-wrap absolute inset-0 h-full w-full">
            <Image
              src="/about-section.jpg"
              alt="Interior of Mandala Villa overlooking South Lombok hills"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-warm-charcoal/40 via-transparent to-transparent" />
          </div>

          {/* Floating quote card */}
          <div
            data-animate
            className="about-quote-card absolute bg-cream shadow-xl px-5 py-5 z-10"
          >
            <p className="text-warm-charcoal/80 text-sm leading-relaxed italic">
              "Designed to let nature in and hold the world at a distance."
            </p>
            <span className="block mt-3 text-gold text-xs uppercase tracking-[0.2em]">
              Building Emotions
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}