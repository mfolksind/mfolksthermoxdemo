"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { Eyebrow } from "@/components/brand/Eyebrow";

const challenges = [
  {
    title: "Corrosion & Oxidation",
    desc: "Moisture, chemicals, atmospheric exposure and high-temperature environments gradually degrade exposed metal surfaces.",
    where: "Steel structures, pipelines, boilers and power infrastructure.",
    color: "#a85a2a",
    arc: "M25 150A125 125 0 0 1 150 25",
  },
  {
    title: "Wear & Abrasion",
    desc: "Continuous friction, material contact and repeated mechanical movement wear surfaces down and affect dimensions.",
    where: "Rollers, shafts, pump components and material-handling equipment.",
    color: "#189947",
    arc: "M150 25A125 125 0 0 1 275 150",
  },
  {
    title: "Heat & Thermal Degradation",
    desc: "High operating temperatures, thermal cycling and hot gases affect surface properties of critical components.",
    where: "Boilers, turbines, heat exchangers and high-temperature systems.",
    color: "#e5482d",
    arc: "M25 150A125 125 0 0 0 150 275",
  },
  {
    title: "Erosion & Surface Damage",
    desc: "Fast-moving particles, fluids and repeated impact gradually remove surface material and reduce efficiency.",
    where: "Pumps, valves, flow-handling equipment and turbines.",
    color: "#d99b16",
    arc: "M150 275A125 125 0 0 0 275 150",
  },
];

const industries = [
  {
    name: "Infrastructure & Structural Engineering",
    headline: "Protecting the structures that connect and support modern economies.",
    image: "/media/marine-coating.jpg",
    challenges: [
      "Atmospheric and environmental corrosion",
      "Long-term exposure to moisture",
      "Surface degradation in coastal environments",
    ],
    applications: [
      "Bridges and structural steel",
      "Transmission towers",
      "Marine and coastal infrastructure",
    ],
  },
  {
    name: "Power Generation & Energy",
    headline: "Supporting equipment operating under demanding thermal and mechanical conditions.",
    image: "/media/interior-coating.jpg",
    challenges: [
      "High-temperature oxidation",
      "Thermal cycling and surface degradation",
      "Particle erosion in critical equipment",
    ],
    applications: [
      "Boiler tubes and superheaters",
      "Turbine components",
      "Heat exchangers & power plant equipment",
    ],
  },
  {
    name: "Oil, Gas & Petrochemical",
    headline: "Addressing surface challenges in demanding process environments.",
    image: "/media/tank-coating.jpg",
    challenges: [
      "Corrosive operating environments",
      "Chemical and fluid exposure",
      "Erosion and abrasion in process lines",
    ],
    applications: [
      "Pump and valve components",
      "Pipeline-related equipment",
      "Refinery & petrochemical machinery",
    ],
  },
  {
    name: "Heavy Engineering & Steel Processing",
    headline: "Supporting equipment exposed to continuous mechanical stress.",
    image: "/media/shaft-coating.jpg",
    challenges: [
      "Continuous mechanical wear",
      "Abrasion and material contact",
      "Dimensional loss and restoration needs",
    ],
    applications: [
      "Industrial rollers and shafts",
      "Hydraulic components",
      "Steel processing machinery",
    ],
  },
];

export default function IndustriesPage() {
  const [activeChallenge, setActiveChallenge] = React.useState(0);
  const [activeIndustry, setActiveIndustry] = React.useState(0);

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F6F9] text-[#0B1221]">
      <Navbar />
      <main className="flex-1 pt-20">
        {/* Hero */}
        <section className="relative overflow-hidden py-12 md:py-16 bg-[#0B1221] text-white">
          <img
            src="/media/industries-hero-bg.jpg"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B1221]/90 via-[#0B1221]/70 to-[#0B1221]/40" />
          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Eyebrow label="Industries & Applications" />
            <h1 className="mt-2 font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] leading-[1.06] max-w-3xl">
              Built for Industries.{" "}
              <span className="text-[#4ADE80]">Engineered for Surface Challenges.</span>
            </h1>
            <p className="mt-4 text-base text-white/80 max-w-xl leading-relaxed">
              Thermal spray coatings and metallising systems for corrosion, wear,
              heat, and erosion across critical industries.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {industries.map((ind, idx) => (
                <a
                  key={ind.name}
                  href="#industries"
                  onClick={() => setActiveIndustry(idx)}
                  className="rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#189947] hover:border-[#189947] transition-colors"
                >
                  {ind.name}
                </a>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#industries"
                className="inline-flex items-center gap-2 rounded-full bg-[#189947] px-6 py-3 text-sm font-semibold text-white hover:bg-[#000080] transition-colors"
              >
                Explore Applications
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                href="/#contact"
                className="inline-flex items-center rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white hover:bg-white hover:text-[#0B1221] transition-colors"
              >
                Discuss Your Application
              </Link>
            </div>
          </div>
        </section>

        {/* Interactive Surface Challenges + Center Flanged Component SVG */}
        <section className="py-16 md:py-24 bg-white border-b border-border/60">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Eyebrow label="The Challenge" />
            <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#0B1221]">
              Industrial Performance Is Only as Strong as the{" "}
              <span className="text-[#000080]">Surfaces Behind It.</span>
            </h2>

            <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-4 space-y-4">
                {challenges.slice(0, 2).map((ch, idx) => (
                  <button
                    key={ch.title}
                    type="button"
                    onMouseEnter={() => setActiveChallenge(idx)}
                    onClick={() => setActiveChallenge(idx)}
                    className={`w-full text-left border-t-2 pt-4 pb-2 transition-colors ${
                      activeChallenge === idx
                        ? "border-[#189947]"
                        : "border-border/70 opacity-75 hover:opacity-100"
                    }`}
                  >
                    <h3 className="font-heading text-lg font-bold text-[#0B1221]">
                      {ch.title}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-[#4D5B6E]">
                      {ch.desc}
                    </p>
                    <p className="mt-2 text-[11px] font-semibold text-[#000080]">
                      Where: {ch.where}
                    </p>
                  </button>
                ))}
              </div>

              <div className="lg:col-span-4 flex justify-center">
                <svg
                  viewBox="0 0 300 300"
                  className="w-64 h-64 sm:w-72 sm:h-72"
                  role="img"
                  aria-label="Flanged component with affected surface zones"
                >
                  <circle
                    cx="150"
                    cy="150"
                    r="125"
                    fill="#F4F6F9"
                    stroke="#CBD5E1"
                    strokeWidth="2"
                  />
                  <circle
                    cx="150"
                    cy="150"
                    r="55"
                    fill="#FFFFFF"
                    stroke="#94A3B8"
                    strokeWidth="12"
                  />
                  <g fill="#94A3B8">
                    <circle cx="150" cy="55" r="10" />
                    <circle cx="245" cy="150" r="10" />
                    <circle cx="150" cy="245" r="10" />
                    <circle cx="55" cy="150" r="10" />
                  </g>
                  {challenges.map((ch, idx) => (
                    <path
                      key={ch.title}
                      d={ch.arc}
                      fill="none"
                      stroke={ch.color}
                      strokeWidth="18"
                      strokeDasharray={idx === 3 ? "14 7" : undefined}
                      className="transition-opacity duration-300"
                      style={{ opacity: activeChallenge === idx ? 1 : 0.2 }}
                    />
                  ))}
                </svg>
              </div>

              <div className="lg:col-span-4 space-y-4">
                {challenges.slice(2, 4).map((ch, idx) => {
                  const realIdx = idx + 2;
                  return (
                    <button
                      key={ch.title}
                      type="button"
                      onMouseEnter={() => setActiveChallenge(realIdx)}
                      onClick={() => setActiveChallenge(realIdx)}
                      className={`w-full text-left border-t-2 pt-4 pb-2 transition-colors ${
                        activeChallenge === realIdx
                          ? "border-[#189947]"
                          : "border-border/70 opacity-75 hover:opacity-100"
                      }`}
                    >
                      <h3 className="font-heading text-lg font-bold text-[#0B1221]">
                        {ch.title}
                      </h3>
                      <p className="mt-1.5 text-xs sm:text-sm text-[#4D5B6E]">
                        {ch.desc}
                      </p>
                      <p className="mt-2 text-[11px] font-semibold text-[#000080]">
                        Where: {ch.where}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Industry-Specific Applications */}
        <section id="industries" className="py-16 md:py-24 bg-[#F4F6F9] border-b border-border/60">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Eyebrow label="Industry-Specific Applications" />
            <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#0B1221] mb-8">
              Different Industries.{" "}
              <span className="text-[#000080]">One Focus on Surface Performance.</span>
            </h2>

            <div className="flex flex-wrap gap-2.5 mb-8">
              {industries.map((ind, idx) => (
                <button
                  key={ind.name}
                  type="button"
                  onClick={() => setActiveIndustry(idx)}
                  className={`rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold transition-colors ${
                    activeIndustry === idx
                      ? "bg-[#000080] text-white"
                      : "bg-white text-[#0B1221] border border-border hover:border-[#000080]"
                  }`}
                >
                  0{idx + 1}. {ind.name}
                </button>
              ))}
            </div>

            <motion.div
              key={activeIndustry}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 rounded-3xl bg-white p-6 sm:p-10 border border-border/70 shadow-sm items-center"
            >
              <div className="lg:col-span-5 overflow-hidden rounded-2xl bg-[#E9EEF4]">
                <img
                  src={industries[activeIndustry].image}
                  alt={industries[activeIndustry].name}
                  className="w-full h-72 object-cover"
                />
              </div>
              <div className="lg:col-span-7 space-y-5">
                <h3 className="font-heading text-2xl font-bold text-[#0B1221]">
                  {industries[activeIndustry].headline}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-[#4D5B6E] mb-2.5">
                      Key Challenges
                    </div>
                    <ul className="space-y-2">
                      {industries[activeIndustry].challenges.map((c) => (
                        <li
                          key={c}
                          className="flex items-start gap-2 text-xs sm:text-sm text-[#4D5B6E]"
                        >
                          <CheckCircle2 className="h-4 w-4 text-[#189947] shrink-0 mt-0.5" />
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-[#4D5B6E] mb-2.5">
                      Potential Applications
                    </div>
                    <ul className="space-y-2">
                      {industries[activeIndustry].applications.map((a) => (
                        <li
                          key={a}
                          className="flex items-start gap-2 text-xs sm:text-sm text-[#0B1221] font-medium"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-[#000080] mt-2 shrink-0" />
                          <span>{a}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="pt-2">
                  <Link
                    href="/products"
                    className="inline-flex items-center gap-2 rounded-full bg-[#189947] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[#000080] transition-colors"
                  >
                    Explore Relevant Products
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* From Challenge to Technology (Animated Running Line) */}
        <section className="py-16 md:py-24 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Eyebrow label="From Challenge to Technology" />
            <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#0B1221] mb-10">
              The Right Surface Solution Starts with the{" "}
              <span className="text-[#000080]">Right Understanding.</span>
            </h2>

            <div className="relative border-t-2 border-border pt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <motion.span
                aria-hidden="true"
                className="hidden lg:block absolute -top-[2px] left-0 h-[2px] bg-[#189947]"
                initial={{ width: "0%" }}
                whileInView={{ width: "100%" }}
                viewport={{ once: true }}
                transition={{ duration: 1.4, ease: "easeOut" }}
              />
              {[
                ["01", "Understand the Application", "Identify the component, substrate material, operating environment and primary surface challenge."],
                ["02", "Identify the Technology", "Evaluate the relevant coating approach, such as thermal spraying or metallising."],
                ["03", "Select the Material", "Choose suitable wires, powders and coating materials according to required properties."],
                ["04", "Align Equipment & Process", "Match the spray equipment, system configuration and supporting components."],
              ].map(([num, title, desc]) => (
                <div key={num} className="rounded-2xl bg-[#F9FAFB] p-6">
                  <div className="font-heading text-3xl font-black text-[#189947]">
                    {num}
                  </div>
                  <h3 className="mt-3 font-heading text-base font-bold text-[#0B1221]">
                    {title}
                  </h3>
                  <p className="mt-2 text-xs text-[#4D5B6E] leading-relaxed">
                    {desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
