"use client";

import { Eyebrow } from "@/components/brand/Eyebrow";

const testimonials = [
  {
    quote:
      "We moved our wind tower line to THERMOX Zn-Al wire two years ago. Smooth feeding, no tangles, and faster coverage.",
    name: "Rajesh Kulkarni",
    company: "Vayu Energy Structures",
    sector: "Wind & Power",
  },
  {
    quote:
      "Their carbide powders stay consistent from order to order. Our turbine shaft rework has dropped to almost zero.",
    name: "Markus Hoffmann",
    company: "AeroCoat GmbH",
    sector: "Aerospace",
  },
  {
    quote:
      "They set up our twin-booth arc spray plant on time, complete with dust collection and safety controls.",
    name: "Arjun Luthra",
    company: "PetroFlow Engineering",
    sector: "Oil & Gas",
  },
  {
    quote:
      "Container shipments to Rotterdam and Houston always arrive on schedule with full test certificates.",
    name: "Sarah Chen",
    company: "Pacific Marine Coatings",
    sector: "Marine",
  },
];

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="py-20 md:py-24 bg-[#F4F6F9] border-t border-border/60"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
          <div>
            <Eyebrow label="Client Stories" />
            <h2 className="font-heading text-4xl md:text-5xl font-bold tracking-[-0.03em] leading-[1.08]">
              <span className="text-[#0B1221]">Trusted by Industry </span>
              <span className="text-[#000080]">Leaders.</span>
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-start pt-3">
          {testimonials.map((item, idx) => {
            const staggerClass =
              idx % 4 === 1
                ? "lg:mt-8"
                : idx % 4 === 2
                  ? "lg:mt-16"
                  : idx % 4 === 3
                    ? "lg:mt-24"
                    : "";

            return (
              <div
                key={item.name}
                className={`group relative rounded-3xl bg-white p-7 pt-9 border border-border/60 shadow-[0_8px_28px_rgba(11,18,33,0.04)] hover:bg-[#000080] hover:border-[#000080] hover:shadow-[0_20px_44px_rgba(0,0,128,0.18)] hover:-translate-y-1 transition-all duration-500 ease-out flex flex-col justify-between min-h-[280px] ${staggerClass}`}
              >
                {/* Overlapping top-left circular numbered badge */}
                <span className="absolute -left-3 -top-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#189947] text-xs font-bold text-white ring-4 ring-[#F4F6F9] shadow-sm group-hover:bg-white group-hover:text-[#000080] transition-colors duration-500 ease-out">
                  0{idx + 1}.
                </span>

                <div>
                  <p className="text-base leading-relaxed text-[#0B1221] font-medium group-hover:text-white transition-colors duration-500 ease-out">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-border/60 group-hover:border-white/20 transition-colors duration-500 ease-out">
                  <div className="text-sm font-bold text-[#0B1221] group-hover:text-white transition-colors duration-500 ease-out">
                    {item.name}
                  </div>
                  <div className="text-xs text-[#4D5B6E] mt-0.5 group-hover:text-white/80 transition-colors duration-500 ease-out">
                    {item.company} &middot;{" "}
                    <span className="text-[#000080] font-semibold group-hover:text-[#4ADE80] transition-colors duration-500 ease-out">
                      {item.sector}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
