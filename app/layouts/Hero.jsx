"use client";
import Image from "next/image";
import { FaLongArrowAltDown } from "react-icons/fa";
import AosProvider from "../components/AosProvider";

export default function Hero() {
  return (
    <AosProvider>
      {/* role="banner" = landmark semantik untuk screen reader & crawler */}
      <header
        role="banner"
        className="relative w-full h-screen min-h-[500px] overflow-hidden"
      >
        <Image
          src="/hero-section.jpg"
          alt="Pemandangan Mandala Luxury Villas di perbukitan South Lombok menghadap Samudra Hindia"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-warm-charcoal/60 flex flex-col justify-end pb-20 px-6 sm:px-10 md:px-16 lg:px-20">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 md:gap-10">

            {/* Left: H1 — SATU-SATUNYA h1 di seluruh halaman */}
            <div className="flex flex-col">
              <h1
                className="text-gold/95 text-5xl sm:text-6xl md:text-7xl lg:text-8xl uppercase font-bold tracking-[0.2em] leading-none"
                data-aos="flip-down"
                data-aos-duration="2000"
              >
                Mandala
              </h1>
              {/* Menggunakan <p> bukan <h2> agar tidak bentrok dengan heading hierarchy section lain */}
              <p
                className="text-cream text-sm sm:text-base uppercase font-light tracking-[0.18em] mt-3 max-w-xs sm:max-w-sm"
                data-aos="fade-right"
                data-aos-duration="1000"
              >
                Luxury Villas in the Hills of South Lombok, Indonesia
              </p>
            </div>

            {/* Right: tagline */}
            <p
              className="text-cream/80 text-sm sm:text-base leading-relaxed tracking-[0.05em] max-w-xs sm:max-w-sm md:text-right"
              data-aos="fade-left"
            >
              Where ocean views meet hillside serenity every moment invites
              you to slow down, reconnect, and live exceptionally.
            </p>
          </div>
        </div>

        {/* Scroll indicator — aria-hidden agar tidak terbaca screen reader */}
        <div
          aria-hidden="true"
          className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center text-cream tracking-[0.1em] lowercase text-xs"
        >
          <p>Scroll down</p>
          <FaLongArrowAltDown className="mx-auto mt-2 animate-bounce" />
        </div>
      </header>
    </AosProvider>
  );
}