"use client";

import { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Location", href: "#location" },
  { label: "Villas", href: "#villas" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (menuOpen) setMenuOpen(false);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [menuOpen]);

  // Highlight active nav item based on scroll position
  useEffect(() => {
    const sections = NAV_LINKS.map((l) => l.href.replace("#", ""));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const handleSmoothScroll = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <nav
      className={`
        fixed top-0 left-0 w-full z-50
        transition-all duration-500
        ${scrolled || menuOpen ? "bg-cream shadow-sm" : "bg-transparent"}
      `}
      role="navigation"
      aria-label="Main navigation"
    >
      <style>{`
        .nav-link {
          position: relative;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -3px;
          left: 0;
          width: 0;
          height: 1px;
          background: currentColor;
          transition: width 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .nav-link:hover::after,
        .nav-link.is-active::after {
          width: 100%;
        }
        .nav-link.is-active {
          opacity: 1 !important;
        }
        .mobile-menu {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .mobile-menu.is-open {
          max-height: 320px;
        }
        .hamburger-line {
          display: block;
          width: 22px;
          height: 1.5px;
          background: currentColor;
          transition: transform 0.35s ease, opacity 0.35s ease;
          transform-origin: center;
        }
        .hamburger.is-open .line-1 {
          transform: translateY(5px) rotate(45deg);
        }
        .hamburger.is-open .line-2 {
          opacity: 0;
          transform: scaleX(0);
        }
        .hamburger.is-open .line-3 {
          transform: translateY(-5px) rotate(-45deg);
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-6 md:px-16 h-16 md:h-20 flex items-center justify-between">

        {/* Logo */}
        <a
          href="#"
          onClick={(e) => handleSmoothScroll(e, "body")}
          className={`
            text-base md:text-lg uppercase tracking-[0.25em] font-light
            transition-colors duration-500
            ${scrolled || menuOpen ? "text-warm-charcoal" : "text-cream"}
          `}
          aria-label="Mandala — return to top"
        >
          Mandala
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex gap-10 list-none m-0 p-0" role="list">
          {NAV_LINKS.map((item) => {
            const sectionId = item.href.replace("#", "");
            const isActive = activeSection === sectionId;
            return (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={(e) => handleSmoothScroll(e, item.href)}
                  className={`
                    nav-link uppercase text-xs tracking-[0.15em]
                    transition-all duration-500
                    ${isActive ? "is-active" : "opacity-70 hover:opacity-100"}
                    ${scrolled ? "text-warm-charcoal" : "text-cream"}
                  `}
                  aria-current={isActive ? "location" : undefined}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Hamburger — mobile only */}
        <button
          className={`md:hidden flex flex-col gap-[5px] p-2 -mr-2 hamburger ${menuOpen ? "is-open" : ""} transition-colors duration-500 ${scrolled || menuOpen ? "text-warm-charcoal" : "text-cream"}`}
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          <span className="hamburger-line line-1" />
          <span className="hamburger-line line-2" />
          <span className="hamburger-line line-3" />
        </button>

      </div>

      {/* Mobile Dropdown Menu */}
      <div className={`mobile-menu md:hidden ${menuOpen ? "is-open" : ""} bg-cream`}>
        <ul className="flex flex-col px-6 pb-6 pt-2 gap-5 list-none" role="list">
          {NAV_LINKS.map((item) => {
            const sectionId = item.href.replace("#", "");
            const isActive = activeSection === sectionId;
            return (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={(e) => handleSmoothScroll(e, item.href)}
                  className={`
                    uppercase text-xs tracking-[0.2em] transition-colors duration-300
                    ${isActive ? "text-gold" : "text-warm-charcoal/70 hover:text-warm-charcoal"}
                  `}
                  aria-current={isActive ? "location" : undefined}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}