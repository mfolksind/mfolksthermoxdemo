"use client";

import { motion } from "framer-motion";
import { Eyebrow } from "@/components/brand/Eyebrow";

const rowOne = [
  { name: "LS Cable & System", src: "/media/customers/ls-cable.png" },
  { name: "PGVCL", src: "/media/customers/pgvcl.png" },
  { name: "SBPDCL", src: "/media/customers/sbpdcl.png" },
  { name: "Tata Power-DDL", src: "/media/customers/tata-power-ddl.png" },
  { name: "UPCL", src: "/media/customers/upcl.png" },
];

const rowTwo = [
  { name: "BSES Rajdhani Power Limited", src: "/media/customers/bses.png" },
  { name: "GUVNL", src: "/media/customers/guvnl.png" },
  { name: "HPSEB", src: "/media/customers/hpseb.png" },
  { name: "J&K PDD", src: "/media/customers/pdd-jk.jpg" },
];

function LogoMarqueeRow({
  items,
  reverse = false,
  duration = 28,
}: {
  items: { name: string; src: string }[];
  reverse?: boolean;
  duration?: number;
}) {
  const repeated = [...items, ...items, ...items];

  return (
    <div className="relative overflow-hidden py-2">
      {/* Soft left/right fade masks */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-white to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-white to-transparent" />

      <motion.div
        className="flex w-max items-center gap-10"
        animate={{ x: reverse ? ["-33.333%", "0%"] : ["0%", "-33.333%"] }}
        transition={{
          duration,
          ease: "linear",
          repeat: Infinity,
        }}
      >
        {repeated.map((logo, idx) => (
          <div
            key={`${logo.name}-${idx}`}
            className="flex h-16 w-32 shrink-0 items-center justify-center px-2"
          >
            <img
              src={logo.src}
              alt={logo.name}
              loading="lazy"
              className="max-h-12 max-w-full object-contain grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
            />
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export function CustomersSection() {
  return (
    <section
      id="customers"
      className="py-16 md:py-20 bg-white border-t border-border/60"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-5">
            <Eyebrow label="Our Customers" />
            <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-bold tracking-[-0.03em] leading-[1.12] text-[#0B1221]">
              THERMOX&apos;s coating network caters to{" "}
              <span className="text-[#000080]">clients around the globe.</span>
            </h2>
          </div>

          {/* Right Smooth Running Logos (2 rows) */}
          <div className="lg:col-span-7 space-y-4">
            <LogoMarqueeRow items={rowOne} duration={26} />
            <LogoMarqueeRow items={rowTwo} reverse duration={24} />
          </div>
        </div>
      </div>
    </section>
  );
}
