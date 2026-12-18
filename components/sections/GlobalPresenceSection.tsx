"use client";

import { Eyebrow } from "@/components/brand/Eyebrow";
import { RealWorldMap } from "@/components/sections/RealWorldMap";

export function GlobalPresenceSection() {
  return (
    <section
      id="presence"
      className="relative overflow-hidden py-20 md:py-28 bg-white border-t border-border/60"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div>
            <Eyebrow label="Global Reach" />
            <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold tracking-[-0.03em] leading-[1.08]">
              <span className="text-[#0B1221]">Global Strength. </span>
              <span className="text-[#000080]">Lasting Impact.</span>
            </h2>
            <p className="mt-4 text-base lg:text-lg leading-relaxed text-[#4D5B6E] max-w-xl">
              Supplying coating plants and manufacturers across borders.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="h-[2px] w-8 bg-[#189947] rounded-full shrink-0" />
            <span className="text-xs font-bold tracking-[0.18em] uppercase text-[#000080]">
              Built for Tough Environments
            </span>
          </div>
        </div>

        {/* Real Political World Map */}
        <RealWorldMap />
      </div>
    </section>
  );
}
