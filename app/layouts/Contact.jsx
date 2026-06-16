"use client";
import { useEffect, useRef, useState } from "react";

const WA_NUMBER = "6287846024390"; // nomor WA tujuan (tanpa + atau spasi)

export default function Contact() {
  const sectionRef = useRef(null);
  const [focused, setFocused] = useState(null);
  const [values, setValues] = useState({ name: "", email: "", phone: "", message: "" });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll("[data-animate]").forEach((el, i) => {
              setTimeout(() => el.classList.add("animate-in"), i * 130);
            });
          }
        });
      },
      { threshold: 0.08 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const fields = [
    { id: "name",    type: "text",  label: "Full Name",     autoComplete: "name" },
    { id: "email",   type: "email", label: "Email Address", autoComplete: "email" },
    { id: "phone",   type: "tel",   label: "Phone Number",  autoComplete: "tel" },
  ];

  const handleChange = (id, val) => {
    setValues((prev) => ({ ...prev, [id]: val }));
    // Hapus error saat user mulai mengisi
    if (val.trim()) setErrors((prev) => ({ ...prev, [id]: false }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validasi semua field
    const newErrors = {};
    let hasError = false;
    [...fields.map((f) => f.id), "message"].forEach((id) => {
      if (!values[id].trim()) {
        newErrors[id] = true;
        hasError = true;
      }
    });

    if (hasError) {
      setErrors(newErrors);
      // Shake the button
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 600);
      return;
    }

    // Susun pesan WA
    const msg = [
      `Halo, saya tertarik dengan Mandala Villa. Berikut detail saya:`,
      ``,
      `Nama    : ${values.name}`,
      `Email   : ${values.email}`,
      `Telepon : ${values.phone}`,
      ``,
      `Pesan:`,
      values.message,
    ].join("\n");

    const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="w-full bg-warm-charcoal overflow-hidden"
      aria-labelledby="contact-heading"
    >
      <style>{`
        [data-animate] {
          opacity: 0;
          transform: translateY(28px);
          transition: opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1),
                      transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
        }
        [data-animate].animate-in {
          opacity: 1;
          transform: translateY(0);
        }

        /* ── Field wrap ── */
        .field-wrap {
          position: relative;
          border-bottom: 1px solid rgba(243,238,232,0.2);
          transition: border-color 0.3s ease;
        }
        .field-wrap.is-focused  { border-color: #AE8B57; }
        .field-wrap.has-error   { border-color: #e07070 !important; }

        .field-wrap label {
          position: absolute;
          left: 0;
          top: 50%;
          transform: translateY(-50%);
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.15em;
          color: rgba(243,238,232,0.4);
          pointer-events: none;
          transition: top 0.25s ease, font-size 0.25s ease, color 0.25s ease, transform 0.25s ease;
        }
        .field-wrap.is-focused label,
        .field-wrap.has-value  label { top: 6px; transform: none; font-size: 0.625rem; color: #AE8B57; }
        .field-wrap.has-error  label { color: #e07070; }

        .field-wrap input,
        .field-wrap textarea {
          background: transparent;
          border: none;
          outline: none;
          width: 100%;
          color: #F3EEE8;
          padding: 20px 0 8px;
          font-size: 1rem;
          font-family: inherit;
        }
        .field-wrap textarea          { resize: none; padding-top: 24px; }
        .field-wrap textarea + label  { top: 16px; transform: none; }
        .field-wrap.is-focused textarea + label,
        .field-wrap.has-value  textarea + label { top: 4px; }

        /* ── Error message ── */
        .field-error {
          font-size: 0.625rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #e07070;
          margin-top: 4px;
          display: block;
          height: 0;
          overflow: hidden;
          opacity: 0;
          transition: height 0.25s ease, opacity 0.25s ease;
        }
        .field-error.visible {
          height: 16px;
          opacity: 1;
        }

        /* ── Contact info ── */
        .contact-info-item { transition: color 0.3s ease; }
        .contact-info-item:hover { color: #AE8B57; }

        /* ── Submit button ── */
        .submit-btn {
          position: relative;
          overflow: hidden;
          background: transparent;
          border: 1px solid #AE8B57;
          color: #AE8B57;
          transition: color 0.4s ease, border-color 0.3s ease;
          cursor: pointer;
        }
        .submit-btn::after {
          content: '';
          position: absolute;
          inset: 0;
          background: #AE8B57;
          transform: translateY(101%);
          transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .submit-btn:hover { color: #F3EEE8; }
        .submit-btn:hover::after { transform: translateY(0); }
        .submit-btn span { position: relative; z-index: 1; }

        /* Shake animation when validation fails */
        @keyframes shake {
          0%,100% { transform: translateX(0); }
          20%      { transform: translateX(-6px); }
          40%      { transform: translateX(6px); }
          60%      { transform: translateX(-4px); }
          80%      { transform: translateX(4px); }
        }
        .submit-btn.shake { animation: shake 0.5s ease; border-color: #e07070; color: #e07070; }
        .submit-btn.shake::after { background: #e07070; }

        /* ── Gold line ── */
        .gold-line {
          width: 0; height: 1px; background: #AE8B57;
          transition: width 1.4s cubic-bezier(0.16,1,0.3,1) 0.5s;
        }
        .gold-line.animate-in { width: 100%; }
      `}</style>

      <div className="grid md:grid-cols-2">

        {/* ── LEFT panel ── */}
        <div className="flex flex-col justify-between px-6 sm:px-10 md:px-16 lg:px-20 py-14 sm:py-20 md:py-28 lg:py-32">
          <div>
            <span data-animate className="inline-flex items-center gap-3 text-gold uppercase tracking-[0.3em] text-xs mb-6 md:mb-8 block">
              <span className="w-8 h-px bg-gold inline-block" />
              Get In Touch
            </span>

            <h2
              id="contact-heading"
              data-animate
              className="text-cream text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light leading-[1.1] mb-6 md:mb-8"
            >
              Discover your place<br />
              <span className="text-gold italic">above the hills.</span>
            </h2>

            <p data-animate className="text-cream/60 text-base leading-relaxed max-w-sm">
              Whether you're seeking a private retreat, a holiday home, or a
              long-term investment our team is ready to guide you.
            </p>
          </div>

          <div data-animate className="mt-12 sm:mt-16 space-y-6">
            <div className="gold-line" />
            <address className="not-italic space-y-4 mt-6">
              <a
                href="https://maps.google.com/?q=Tumpak+Pujut+South+Lombok"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-info-item flex items-start gap-4 text-cream/70 text-sm"
                aria-label="View location on Google Maps"
              >
                <span className="text-gold mt-0.5 shrink-0">↗</span>
                <span>South Lombok, Indonesia<br /><span className="text-cream/40 text-xs">Tumpak, Pujut</span></span>
              </a>
              <a href="mailto:jamie@be-investment.com" className="contact-info-item flex items-center gap-4 text-cream/70 text-sm break-all">
                <span className="text-gold shrink-0">→</span>
                jamie@be-investment.com
              </a>
              <a href="tel:+6287846024390" className="contact-info-item flex items-center gap-4 text-cream/70 text-sm">
                <span className="text-gold shrink-0">→</span>
                +62 878 4602 4390
              </a>
            </address>
          </div>
        </div>

        {/* ── RIGHT — Form panel ── */}
        <div
          data-animate
          className="bg-[#171410] flex flex-col justify-center px-6 sm:px-10 md:px-14 lg:px-20 py-14 sm:py-20 md:py-28 lg:py-32"
        >
          <h3 className="text-cream text-xl sm:text-2xl font-light mb-10 sm:mb-12">
            Request a Brochure
          </h3>

          <form
            className="space-y-7 sm:space-y-8"
            onSubmit={handleSubmit}
            noValidate
            aria-label="Brochure request form"
          >
            {/* Text fields */}
            {fields.map((f) => (
              <div key={f.id}>
                <div
                  className={[
                    "field-wrap",
                    focused === f.id          ? "is-focused" : "",
                    values[f.id]              ? "has-value"  : "",
                    errors[f.id]              ? "has-error"  : "",
                  ].join(" ")}
                >
                  <input
                    id={f.id}
                    type={f.type}
                    autoComplete={f.autoComplete}
                    name={f.id}
                    value={values[f.id]}
                    onFocus={() => setFocused(f.id)}
                    onBlur={() => setFocused(null)}
                    onChange={(e) => handleChange(f.id, e.target.value)}
                    aria-label={f.label}
                    aria-invalid={!!errors[f.id]}
                  />
                  <label htmlFor={f.id}>{f.label}</label>
                </div>
                <span className={`field-error ${errors[f.id] ? "visible" : ""}`}>
                  Wajib diisi
                </span>
              </div>
            ))}

            {/* Textarea */}
            <div>
              <div
                className={[
                  "field-wrap",
                  focused === "message"  ? "is-focused" : "",
                  values.message         ? "has-value"  : "",
                  errors.message         ? "has-error"  : "",
                ].join(" ")}
                style={{ borderBottom: "1px solid rgba(243,238,232,0.2)" }}
              >
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={values.message}
                  onFocus={() => setFocused("message")}
                  onBlur={() => setFocused(null)}
                  onChange={(e) => handleChange("message", e.target.value)}
                  aria-label="Tell us about your interest"
                  aria-invalid={!!errors.message}
                />
                <label htmlFor="message">Tell us about your interest…</label>
              </div>
              <span className={`field-error ${errors.message ? "visible" : ""}`}>
                Wajib diisi
              </span>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className={`submit-btn w-full py-4 uppercase tracking-[0.2em] text-xs mt-2 ${submitted ? "shake" : ""}`}
              aria-label="Submit brochure request via WhatsApp"
            >
              <span>Request Brochure via WhatsApp</span>
            </button>

          </form>
        </div>

      </div>
    </section>
  );
}