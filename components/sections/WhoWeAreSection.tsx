"use client";

import * as React from "react";
import { motion, useInView } from "framer-motion";

function RollingNumber({
  target,
  unit = "",
  suffix = "+",
}: {
  target: number;
  unit?: string;
  suffix?: string;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    if (!inView) return;

    const duration = 2400;
    let startTime: number | null = null;
    let frameId = 0;

    const tick = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, target]);

  return (
    <div
      ref={ref}
      className="font-heading text-5xl sm:text-6xl font-black tracking-[-0.04em] tabular-nums leading-none"
    >
      <span className="text-[#0B1221]">{count}</span>
      <span className="text-[#189947]">
        {unit}
        {suffix}
      </span>
    </div>
  );
}

const highlights = [
  {
    target: 50,
    unit: "K",
    suffix: "+",
    eyebrow: "Annual Capacity",
    caption: "Metric tons of alloy & wire supplied per year",
  },
  {
    target: 1000,
    unit: "",
    suffix: "+",
    eyebrow: "Client Network",
    caption: "Active plants & industrial partners worldwide",
  },
  {
    target: 20,
    unit: "",
    suffix: "+",
    eyebrow: "Global Reach",
    caption: "Countries served with certified materials",
  },
];

export function WhoWeAreSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-white pt-20 pb-24 md:pt-28 md:pb-32"
    >
      {/* Bottom-Left Technical Line-Art Sketch of Thermal Spray Gun */}
      <div
        aria-hidden="true"
        className="hidden md:block pointer-events-none select-none absolute -left-8 bottom-0 w-[340px] sm:w-[440px] lg:w-[500px] opacity-75"
      >
        <svg
          viewBox="0 0 520 300"
          fill="none"
          className="w-full h-auto"
          stroke="#334155"
          strokeWidth="1.15"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Wire Spool Feed at Back */}
          <circle cx="62" cy="150" r="38" />
          <circle cx="62" cy="150" r="24" strokeDasharray="3 3" />
          <circle cx="62" cy="150" r="8" />
          <path d="M 98 136 L 145 136" />

          {/* Gun Main Housing / Body */}
          <path d="M 145 112 L 295 112 L 308 122 L 308 172 L 295 182 L 145 182 Z" />
          <rect x="165" y="124" width="115" height="46" rx="4" />
          {/* Internal Drive Rollers & Gears */}
          <circle cx="195" cy="147" r="13" />
          <circle cx="195" cy="147" r="5" />
          <circle cx="235" cy="147" r="13" />
          <circle cx="235" cy="147" r="5" />
          <line x1="258" y1="132" x2="270" y2="132" />
          <line x1="258" y1="142" x2="270" y2="142" />
          <line x1="258" y1="152" x2="270" y2="152" />
          <line x1="258" y1="162" x2="270" y2="162" />

          {/* Top Air Cap & Valve */}
          <rect x="200" y="96" width="38" height="16" rx="2" />
          <line x1="212" y1="90" x2="226" y2="90" />
          <line x1="219" y1="90" x2="219" y2="96" />

          {/* Ergonomic Grip / Handle */}
          <path d="M 178 182 L 160 264 L 198 264 L 220 182" />
          <path d="M 222 182 C 228 202 222 212 208 214" />
          {/* Trigger */}
          <path d="M 226 182 L 232 204 L 216 204" />

          {/* Hose & Power Cables */}
          <path d="M 162 264 C 148 286 126 296 92 298" />
          <path d="M 176 264 C 166 286 146 296 116 298" />
          <path d="M 192 264 C 184 286 168 296 144 298" />

          {/* Front Nozzle Assembly */}
          <path d="M 308 128 L 348 122 L 348 172 L 308 166" />
          <path d="M 348 130 L 378 136 L 378 158 L 348 164" />
          <line x1="330" y1="125" x2="330" y2="169" />

          {/* Spray Plume / Atomized Cone */}
          <path d="M 382 142 L 495 104" strokeDasharray="4 4" />
          <path d="M 382 147 L 508 147" strokeDasharray="5 4" />
          <path d="M 382 152 L 495 190" strokeDasharray="4 4" />
          <path d="M 382 144 L 472 126" strokeOpacity="0.65" />
          <path d="M 382 150 L 472 168" strokeOpacity="0.65" />
          {/* Fine Spray Particles */}
          <circle cx="442" cy="134" r="1.5" />
          <circle cx="468" cy="142" r="1.5" />
          <circle cx="486" cy="126" r="1.5" />
          <circle cx="456" cy="158" r="1.5" />
          <circle cx="490" cy="166" r="1.5" />
          <circle cx="502" cy="147" r="1.5" />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 pb-28 sm:pb-36 lg:pb-48"
          >
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#189947]/45 bg-white px-4 py-1.5 mb-6">
              <span className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#0B1221]">
                Who We Are
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#189947]" />
            </div>

            <h2 className="font-heading text-4xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.08] text-[#0B1221]">
              Thermal Spray &amp; Surface Engineering in India
            </h2>

            <p className="mt-5 text-base leading-relaxed text-[#4D5B6E] max-w-md">
              MFOLKS |MFOLKS Thermox specialises in thermal spray technologies, coating materials and industrial equipment, offering a comprehensive portfolio of wires, powders, spray guns, machinery and spare parts to meet the evolving requirements of industrial surface protection.
            </p>
          </motion.div>

          {/* Right Column */}
          <div className="lg:col-span-7">
            {/* Vision & Mission 2-Col */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pb-10 border-b border-border/80">
              {/* Our Vision */}
              <div>
                <svg
                  viewBox="0 0 56 56"
                  fill="none"
                  className="h-12 w-12 mb-4"
                  stroke="#0B1221"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M 10 42 L 46 42" />
                  <path d="M 14 42 L 14 20 L 28 12 L 42 20 L 42 42" />
                  <circle cx="28" cy="27" r="6" />
                  <path d="M 28 17 L 28 21" />
                  <path d="M 28 33 L 28 37" />
                  <path d="M 18 27 L 22 27" />
                  <path d="M 34 27 L 38 27" />
                </svg>
                <div className="flex items-center gap-2">
                  <h3 className="font-heading text-xl font-bold text-[#0B1221]">
                    Our Vision
                  </h3>
                  <span className="h-2 w-2 rounded-full bg-[#189947]" />
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#4D5B6E]">
                  To set global benchmarks in metallising and surface engineering, earning worldwide trust through excellence, innovation and lasting industrial value.
                </p>
              </div>

              {/* Our Mission */}
              <div>
                <svg
                  viewBox="0 0 56 56"
                  fill="none"
                  className="h-12 w-12 mb-4"
                  stroke="#0B1221"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="28" cy="26" r="16" />
                  <ellipse cx="28" cy="26" rx="7" ry="16" />
                  <line x1="12" y1="26" x2="44" y2="26" />
                  <path d="M 15 18 Q 28 21 41 18" />
                  <path d="M 15 34 Q 28 31 41 34" />
                  <circle cx="38" cy="18" r="2.5" fill="#189947" stroke="none" />
                </svg>
                <div className="flex items-center gap-2">
                  <h3 className="font-heading text-xl font-bold text-[#0B1221]">
                    Our Mission
                  </h3>
                  <span className="h-2 w-2 rounded-full bg-[#189947]" />
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#4D5B6E]">
                  To provide industries with reliable, high-quality metallising solutions at competitive prices, making advanced technologies and materials accessible without compromising on quality or performance
                </p>
              </div>
            </div>

            {/* 3 Big Rolling Stat Rows */}
            <div className="divide-y divide-border/80">
              {highlights.map((item) => (
                <div
                  key={item.eyebrow}
                  className="grid grid-cols-1 sm:grid-cols-12 items-center gap-4 py-7"
                >
                  <div className="sm:col-span-5">
                    <RollingNumber
                      target={item.target}
                      unit={item.unit}
                      suffix={item.suffix}
                    />
                  </div>
                  <div className="sm:col-span-7">
                    <div className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#0B1221]">
                      {item.eyebrow}
                    </div>
                    <p className="mt-1 text-sm text-[#4D5B6E]">{item.caption}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
