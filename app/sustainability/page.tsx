"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { Eyebrow } from "@/components/brand/Eyebrow";

const treeSteps = [
  {
    num: "01",
    title: "Every Eligible Purchase",
    desc: "An eligible customer order contributes towards funding a tree plantation.",
  },
  {
    num: "02",
    title: "Responsible Plantation",
    desc: "Trees are planted through an identified local plantation partner, with preference for native species suitable for the region.",
  },
  {
    num: "03",
    title: "Record & Track",
    desc: "Plantation records, locations and dates are maintained to support accountability.",
  },
  {
    num: "04",
    title: "Monitor Growth",
    desc: "Follow-up checks are planned to understand tree survival and support maintenance.",
  },
];

const practices = [
  {
    title: "Thoughtful Material Management",
    desc: "Encouraging proper material handling, inventory control and responsible use of industrial materials to help minimise avoidable losses.",
  },
  {
    title: "Waste Awareness",
    desc: "Identifying opportunities to reduce operational waste and supporting appropriate segregation and disposal practices.",
  },
  {
    title: "Packaging & Dispatch",
    desc: "Exploring practical ways to optimise packaging, reduce unnecessary packaging material and consider recyclable alternatives.",
  },
  {
    title: "Energy & Resource Awareness",
    desc: "Promoting awareness around electricity, water and other resource consumption across business operations.",
  },
  {
    title: "Responsible Supply Chain",
    desc: "Building awareness of responsible material handling and environmental considerations across relevant supplier and partner relationships.",
  },
];

export default function SustainabilityPage() {
  const [activeStep, setActiveStep] = React.useState(0);
  const [sliderVal, setSliderVal] = React.useState(50);
  const [activePractice, setActivePractice] = React.useState(0);

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F6F9] text-[#0B1221]">
      <Navbar />
      <main className="flex-1 pt-20">
        {/* Starts from One Order. One Tree. */}
        <section className="py-20 md:py-28 bg-[#10231a] text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="lg:col-span-7"
              >
                <div className="inline-flex items-center gap-2 rounded-full border border-[#43c781]/40 bg-white/5 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#43c781]">
                  Every Order Can Make a Difference
                </div>
                <h1 className="mt-5 font-heading text-5xl sm:text-6xl lg:text-7xl font-extrabold uppercase tracking-[-0.03em] leading-[0.95]">
                  One Order.
                  <br />
                  <span className="text-[#43c781]">One Tree.</span>
                </h1>
                <p className="mt-5 text-base sm:text-lg font-semibold text-white/95">
                  Every Purchase. A Growing Commitment.
                </p>
                <p className="mt-3 text-sm sm:text-base text-white/80 leading-relaxed max-w-xl">
                  Through our proposed One Order. One Tree. initiative, MFOLKS Thermox
                  aims to support tree plantation for every eligible customer purchase—connecting
                  industrial commerce with a practical environmental contribution.
                </p>
                <p className="mt-3 text-xs text-[#43c781] font-semibold">
                  Status: Proposed programme. Launch status, eligibility and plantation
                  partner details will be published once formally established.
                </p>
              </motion.div>

              {/* Animated SVG Tree */}
              <div className="lg:col-span-5 flex justify-center">
                <svg
                  viewBox="0 0 400 420"
                  className="w-full max-w-[360px] h-auto"
                  role="img"
                  aria-label="Growing tree in front of an industrial skyline"
                >
                  <path
                    fill="none"
                    stroke="#ffffff30"
                    strokeWidth="2"
                    d="M0 400h400M20 400V290h40v110M60 330h50v70M300 400V260h14v140M314 310h66v90"
                  />
                  <motion.path
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.4, ease: "easeOut" }}
                    d="M200 400 L200 220 M200 300 L145 245 M200 270 L255 215 M200 220 L160 165 M200 220 L240 165"
                    fill="none"
                    stroke="#e8ddc8"
                    strokeWidth="10"
                    strokeLinecap="round"
                  />
                  <motion.circle
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 0.9 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    cx="200"
                    cy="155"
                    r="82"
                    fill="#43c781"
                  />
                  <motion.circle
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 0.75 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                    cx="145"
                    cy="205"
                    r="52"
                    fill="#43c781"
                  />
                  <motion.circle
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 0.75 }}
                    transition={{ duration: 0.8, delay: 0.9 }}
                    cx="255"
                    cy="200"
                    r="54"
                    fill="#43c781"
                  />
                </svg>
              </div>
            </div>

            {/* Interactive 4-Step Journey */}
            <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {treeSteps.map((s, idx) => (
                <button
                  key={s.num}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={`text-left border-t-2 pt-4 transition-colors ${
                    activeStep === idx
                      ? "border-[#43c781] text-white"
                      : "border-white/25 text-white/65 hover:text-white"
                  }`}
                >
                  <div className="font-heading text-lg font-bold text-[#43c781]">
                    {s.num}
                  </div>
                  <div className="mt-1 text-sm font-semibold">{s.title}</div>
                </button>
              ))}
            </div>
            <p className="mt-5 text-sm text-white/90">
              {treeSteps[activeStep].desc}
            </p>
          </div>
        </section>

        {/* Surface Restoration & Lifecycle Slider */}
        <section className="py-16 md:py-24 bg-white border-b border-border/60">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6">
                <Eyebrow label="Engineering With a Longer View" />
                <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#0B1221]">
                  Protecting Industrial Assets Supports{" "}
                  <span className="text-[#000080]">Responsible Resource Use.</span>
                </h2>
                <p className="mt-4 text-sm sm:text-base text-[#4D5B6E] leading-relaxed">
                  Suitable surface engineering and thermal spray coatings help protect
                  components against corrosion, wear and degradation—extending service
                  life and reducing premature replacement.
                </p>
              </div>

              <div className="lg:col-span-6">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-gradient-to-b from-[#4f575a] via-[#e3e8e8] to-[#33393b] border border-border">
                  <div
                    className="absolute inset-0 border-l-4 border-[#f7a23b]"
                    style={{
                      background:
                        "radial-gradient(#3b2415 2px, #8a5a38 3px, transparent 7px) 0 0 / 31px 27px, #765037aa",
                      clipPath: `inset(0 0 0 ${sliderVal}%)`,
                    }}
                  />
                  <span className="absolute bottom-3 left-3 rounded bg-black/70 px-2.5 py-0.5 text-xs font-bold text-white">
                    Restored
                  </span>
                  <span className="absolute bottom-3 right-3 rounded bg-black/70 px-2.5 py-0.5 text-xs font-bold text-white">
                    Worn
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={sliderVal}
                  onChange={(e) => setSliderVal(Number(e.target.value))}
                  aria-label="Compare restored and worn surface"
                  className="mt-3 w-full accent-[#189947]"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Everyday Operations Tabs */}
        <section className="py-16 md:py-24 bg-[#F4F6F9] border-b border-border/60">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Eyebrow label="Responsibility in Everyday Operations" />
            <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#0B1221] mb-8">
              Sustainability Begins With{" "}
              <span className="text-[#000080]">Daily Decisions.</span>
            </h2>

            <div className="flex flex-wrap gap-2 mb-6">
              {practices.map((p, idx) => (
                <button
                  key={p.title}
                  type="button"
                  onClick={() => setActivePractice(idx)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                    activePractice === idx
                      ? "bg-[#189947] text-white"
                      : "bg-white text-[#0B1221] border border-border hover:border-[#000080]"
                  }`}
                >
                  {p.title}
                </button>
              ))}
            </div>

            <div className="rounded-2xl bg-white p-8 border border-border/70">
              <h3 className="font-heading text-xl font-bold text-[#0B1221]">
                {practices[activePractice].title}
              </h3>
              <p className="mt-2 text-sm text-[#4D5B6E] max-w-2xl leading-relaxed">
                {practices[activePractice].desc}
              </p>
            </div>
          </div>
        </section>

        {/* Roadmap */}
        <section className="py-16 md:py-24 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Eyebrow label="Commitment in Action" />
            <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#0B1221] mb-10">
              Building Responsibility{" "}
              <span className="text-[#000080]">Step by Step.</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                ["01", "Establish", "Identify priority environmental areas and establish baseline operational metrics."],
                ["02", "Implement", "Develop the tree plantation programme and practical resource management improvements."],
                ["03", "Measure", "Track trees planted, survival rates, and operational resource consumption."],
                ["04", "Improve", "Review results and strengthen initiatives to improve environmental performance."],
              ].map(([num, title, desc]) => (
                <div
                  key={num}
                  className="rounded-2xl border border-border/70 bg-[#F9FAFB] p-6"
                >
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

            <div className="mt-10">
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#000080] px-6 py-3 text-sm font-semibold text-white hover:bg-[#189947] transition-colors"
              >
                Join Our Sustainability Initiative
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
