"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { Eyebrow } from "@/components/brand/Eyebrow";

const ecosystemNodes = [
  { label: "Metallurgy", x: 220, y: 48, highlight: false },
  { label: "Non-ferrous Metals", x: 375, y: 140, highlight: false },
  { label: "Conductors", x: 360, y: 330, highlight: false },
  { label: "Wires & Cables", x: 80, y: 330, highlight: false },
  { label: "Electrical Protection", x: 65, y: 140, highlight: false },
  { label: "Thermox Surface Engineering", x: 220, y: 396, highlight: true },
];

const principles = [
  {
    num: "01",
    title: "Metallurgical Precision",
    desc: "Material composition, mechanical properties and application suitability matter. We focus on technical consistency to support dependable coating performance.",
  },
  {
    num: "02",
    title: "Lifecycle Value",
    desc: "The objective extends beyond the initial coating. We focus on surface protection, wear resistance, component restoration and extended asset service life.",
  },
  {
    num: "03",
    title: "Responsive Engineering",
    desc: "Industrial challenges require practical solutions. We emphasise application understanding, technical coordination and product recommendations aligned with operating conditions.",
  },
  {
    num: "04",
    title: "Supply Reliability",
    desc: "Industrial operations depend on material availability and predictable procurement. We focus on supply coordination, product consistency and dependable commercial execution.",
  },
];

const industries = [
  {
    num: "01",
    name: "Infrastructure & Bridges",
    headline: "Built to Withstand the Elements.",
    desc: "Metallising and protective coating applications designed to protect steel structures and infrastructure exposed to moisture and atmospheric conditions.",
    image: "/media/marine-coating.jpg",
  },
  {
    num: "02",
    name: "Power Generation & Boilers",
    headline: "Protection Under Extreme Conditions.",
    desc: "Surface protection approaches for components exposed to high operating temperatures, particle erosion and demanding thermal conditions.",
    image: "/media/interior-coating.jpg",
  },
  {
    num: "03",
    name: "Oil, Gas & Petrochemical",
    headline: "Protection in Aggressive Environments.",
    desc: "Coating solutions addressing corrosion, chemical exposure and demanding service conditions across industrial processing infrastructure.",
    image: "/media/tank-coating.jpg",
  },
  {
    num: "04",
    name: "Heavy Machinery & Steel",
    headline: "Restoring Strength. Extending Performance.",
    desc: "Thermal spray applications designed to address surface wear, dimensional restoration and component degradation in heavy equipment.",
    image: "/media/shaft-coating.jpg",
  },
];

export default function AboutPage() {
  const [activeInd, setActiveInd] = React.useState(0);

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F6F9] text-[#0B1221]">
      <Navbar />
      <main className="flex-1 pt-20">
        {/* Who We Are */}
        <section className="relative overflow-hidden min-h-[460px] md:min-h-[calc(100vh-5rem)] flex items-end md:items-center py-12 md:py-16 bg-[#0B1221] text-white">
          <img
            src="/media/about-hero-bg.jpg"
            alt="Thermal spray coating on industrial gear shaft"
            className="absolute inset-0 h-full w-full object-cover object-[70%_center] md:object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B1221]/92 via-[#0B1221]/65 to-transparent" />

          <div className="relative z-10 w-full pl-4 pr-4 sm:pl-8 lg:pl-12">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="max-w-xl"
            >
              <Eyebrow label="Who We Are" />
              <h1 className="mt-2 font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] leading-[1.06] text-white">
                Protecting Industrial Assets.{" "}
                <span className="text-[#4ADE80]">Engineering Longer Performance.</span>
              </h1>
              <p className="mt-4 text-base text-white/85 leading-relaxed max-w-xl">
                MFOLKS Thermox delivers thermal spray wires, powders, and coating
                systems engineered for heavy wear, heat, and corrosion.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 rounded-full bg-[#189947] px-6 py-3 text-sm font-semibold text-white hover:bg-[#000080] transition-colors"
                >
                  Explore Products
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/#contact"
                  className="inline-flex items-center rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white hover:bg-white hover:text-[#0B1221] transition-colors"
                >
                  Connect With Our Team
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* The MFOLKS Ecosystem (Animated SVG Particles) */}
        <section className="py-16 md:py-24 bg-[#F4F6F9] border-b border-border/60">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6">
                <Eyebrow label="The MFOLKS Ecosystem" />
                <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#0B1221]">
                  Backed by Industrial Strength.{" "}
                  <span className="text-[#000080]">Built for Global Requirements.</span>
                </h2>
                <p className="mt-4 text-sm sm:text-base text-[#4D5B6E] leading-relaxed">
                  MFOLKS Thermox operates within the wider industrial ecosystem of
                  MFOLKS Industries Private Limited, bringing together capabilities
                  across metallurgy, non-ferrous metals, conductors, wires, cables and
                  electrical protection systems.
                </p>
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    "Metallurgical Understanding",
                    "Integrated Supply Capabilities",
                    "Operational Depth",
                    "Long-Term Business Perspective",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2.5 rounded-xl bg-white p-3.5 border border-border/60 text-xs sm:text-sm font-semibold text-[#0B1221]"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[#189947] shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6 flex justify-center">
                <svg
                  viewBox="0 0 440 440"
                  className="w-full max-w-[420px] h-auto"
                  role="img"
                  aria-label="MFOLKS Industries ecosystem diagram"
                >
                  {ecosystemNodes.map((node, i) => {
                    const pathId = `eco-line-${i}`;
                    return (
                      <g key={node.label}>
                        <path
                          id={pathId}
                          d={`M220 220L${node.x} ${node.y}`}
                          stroke={node.highlight ? "#189947" : "#CBD5E1"}
                          strokeWidth={node.highlight ? 3 : 1.5}
                          fill="none"
                        />
                        <circle r="4" fill="#189947">
                          <animateMotion
                            dur="3s"
                            begin={`${i * 0.45}s`}
                            repeatCount="indefinite"
                          >
                            <mpath href={`#${pathId}`} />
                          </animateMotion>
                        </circle>
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r={node.highlight ? 9 : 7}
                          fill={node.highlight ? "#189947" : "#000080"}
                        />
                        <text
                          x={node.x}
                          y={node.y + 24}
                          textAnchor="middle"
                          className="fill-[#0B1221] text-[12px] font-bold"
                        >
                          {node.label}
                        </text>
                      </g>
                    );
                  })}
                  <circle
                    cx="220"
                    cy="220"
                    r="74"
                    fill="#FFFFFF"
                    stroke="#000080"
                    strokeWidth="2"
                  />
                  <text
                    x="220"
                    y="214"
                    textAnchor="middle"
                    className="fill-[#0B1221] text-[15px] font-extrabold"
                  >
                    MFOLKS
                  </text>
                  <text
                    x="220"
                    y="234"
                    textAnchor="middle"
                    className="fill-[#4D5B6E] text-[11px] font-semibold"
                  >
                    Industries Pvt. Ltd.
                  </text>
                </svg>
              </div>
            </div>
          </div>
        </section>

        {/* Quality & Technical Capabilities (Running Line + Dot) */}
        <section className="py-16 md:py-24 bg-white border-b border-border/60">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Eyebrow label="Quality & Technical Capabilities" />
            <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#0B1221]">
              Material Integrity. Process Control.{" "}
              <span className="text-[#000080]">Performance Confidence.</span>
            </h2>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-5 rounded-3xl bg-[#F4F6F9] p-8 border border-border/60">
                <div className="font-heading text-6xl sm:text-7xl font-black tracking-[-0.04em] text-[#189947]">
                  50K+
                </div>
                <p className="mt-2 text-sm font-semibold text-[#0B1221]">
                  Metric tons annual supply capacity across alloy and wire products
                </p>
              </div>
              <div className="md:col-span-7">
                <p className="text-sm sm:text-base text-[#4D5B6E] leading-relaxed">
                  In surface engineering, material consistency and process reliability
                  directly influence coating performance and component life.
                </p>
              </div>
            </div>

            {/* Running Line with Moving Green Dot */}
            <div className="relative mt-14 border-t-2 border-border pt-5 grid grid-cols-2 sm:grid-cols-4 gap-4">
              <motion.span
                aria-hidden="true"
                className="absolute -top-[7px] h-3 w-3 rounded-full bg-[#189947] shadow-[0_0_10px_#189947]"
                animate={{ left: ["0%", "98%"] }}
                transition={{ duration: 4.5, ease: "linear", repeat: Infinity }}
              />
              {["MATERIAL", "TESTING", "VERIFICATION", "DOCUMENTATION"].map(
                (step, i) => (
                  <div key={step} className="text-xs sm:text-sm font-bold tracking-wider text-[#0B1221]">
                    <span className="text-[#189947] mr-1.5">0{i + 1}</span>
                    {step}
                  </div>
                )
              )}
            </div>
          </div>
        </section>

        {/* What Guides Us */}
        <section className="py-16 md:py-24 bg-[#F4F6F9] border-b border-border/60">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Eyebrow label="What Guides Us" />
            <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#0B1221] mb-10">
              Engineering Decisions That Deliver{" "}
              <span className="text-[#000080]">Industrial Value.</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {principles.map((p, idx) => (
                <div
                  key={p.num}
                  className={`group rounded-3xl bg-white p-7 border border-border/70 hover:bg-[#000080] hover:border-[#000080] transition-all duration-500 ${
                    idx % 2 === 1 ? "lg:mt-6" : ""
                  }`}
                >
                  <div className="font-heading text-4xl font-black text-[#189947] group-hover:text-white transition-colors">
                    {p.num}
                  </div>
                  <h3 className="mt-4 font-heading text-lg font-bold text-[#0B1221] group-hover:text-white transition-colors">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#4D5B6E] group-hover:text-white/85 leading-relaxed transition-colors">
                    {p.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Expanding Industries Accordion */}
        <section className="py-16 md:py-24 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Eyebrow label="Industries We Serve" />
            <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#0B1221] mb-8">
              Protecting Performance Across{" "}
              <span className="text-[#000080]">Critical Industries.</span>
            </h2>

            <div className="flex flex-col md:flex-row gap-2 md:h-[420px]">
              {industries.map((ind, idx) => {
                const isOpen = activeInd === idx;
                return (
                  <div
                    key={ind.num}
                    onMouseEnter={() => setActiveInd(idx)}
                    onClick={() => setActiveInd(idx)}
                    className={`relative overflow-hidden rounded-2xl cursor-pointer transition-all duration-500 flex flex-col justify-end p-6 text-white ${
                      isOpen ? "md:flex-[4] min-h-[260px]" : "md:flex-[1] min-h-[100px]"
                    }`}
                  >
                    <img
                      src={ind.image}
                      alt={ind.name}
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B1221]/90 via-[#0B1221]/50 to-[#0B1221]/25" />
                    <span className="relative z-10 text-2xl font-black text-[#4ADE80]">
                      {ind.num}
                    </span>
                    <h3 className="relative z-10 font-heading text-lg font-bold mt-1">
                      {ind.name}
                    </h3>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="relative z-10 mt-2 space-y-2"
                      >
                        <p className="text-xs sm:text-sm text-white/90 max-w-md">
                          {ind.desc}
                        </p>
                        <Link
                          href="/industries"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#4ADE80] hover:underline"
                        >
                          Explore Applications →
                        </Link>
                      </motion.div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
