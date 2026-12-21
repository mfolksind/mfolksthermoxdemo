"use client";

import { ArrowRight } from "lucide-react";

const pressLogos = [
  { name: "ABP News", src: "/media/press/abp.png" },
  { name: "The Times of India", src: "/media/press/toi.png" },
  { name: "ANI", src: "/media/press/ani.png" },
];

export function MediaCoverageSection() {
  return (
    <section className="py-16 md:py-20 bg-white border-t border-border/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Top Row: Media Coverage + Logos */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#0B1221]">
            Media Coverage
          </h2>

          <div className="flex flex-wrap items-center gap-8 sm:gap-12">
            {pressLogos.map((logo) => (
              <img
                key={logo.name}
                src={logo.src}
                alt={logo.name}
                loading="lazy"
                className="h-9 sm:h-11 w-auto object-contain opacity-90 hover:opacity-100 transition-opacity"
              />
            ))}
          </div>
        </div>

        {/* Bottom CTA Banner */}
        <div className="relative overflow-hidden rounded-2xl bg-[#189947] px-8 py-10 sm:px-12 sm:py-12">
          {/* Subtle Orbital Rings on Right */}
          <svg
            aria-hidden="true"
            viewBox="0 0 400 260"
            fill="none"
            className="pointer-events-none select-none absolute right-0 top-0 h-full w-auto opacity-20"
          >
            <circle cx="320" cy="130" r="170" stroke="#FFFFFF" strokeWidth="26" />
            <circle cx="320" cy="130" r="105" stroke="#FFFFFF" strokeWidth="22" />
          </svg>

          <div className="relative z-10 max-w-xl">
            <h3 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold uppercase tracking-[-0.02em] leading-[1.1] text-white">
              Ready to Manufacture at Scale?
            </h3>
            <p className="mt-3 text-sm sm:text-base text-white/90">
              Tell us about your project. We&apos;ll figure out the rest.
            </p>
            <div className="mt-6">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-md bg-[#0B1221] px-6 py-3 text-sm font-semibold text-white hover:bg-[#000080] transition-colors"
              >
                <span>Contact us</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
