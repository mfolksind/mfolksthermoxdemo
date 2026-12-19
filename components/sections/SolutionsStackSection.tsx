"use client";

import * as React from "react";
import { ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type Slide = {
  tag: string;
  title: string;
  text: string;
  media: { type: "image" | "video"; src: string; contain?: boolean };
};

const slides: Slide[] = [
  {
    tag: "Spray Wires",
    title: "POWER GENERATION",
    text: "Specialised coating materials and technologies for protecting critical components exposed to heat, wear and demanding operating conditions.",
    media: { type: "image", src: "/media/shaft-coating.jpg" },
  },
  {
    tag: "Spray Powders",
    title: "Steel & Metal Processing ",
    text: "Thermal spray technologies and specialised materials for components exposed to friction, abrasion, heat and continuous operation.",
    media: { type: "image", src: "/media/interior-coating.jpg" },
  },
  {
    tag: "Machinery",
    title: "Oil, Gas & Petrochemical ",
    text: "Surface protection materials and thermal spray equipment for pipelines, processing facilities and industrial components",
    media: { type: "image", src: "/media/spray-process-cutout.png", contain: true },
  },
  {
    tag: "Turnkey Plants",
    title: "CEMENT & MINING ",
    text: "Coating materials and equipment for industrial components operating in abrasive, high-impact and demanding environments.",
    media: { type: "image", src: "/media/interior-coating.jpg" },
  },
  {
    tag: "Marine & Offshore",
    title: "Hull & Marine Protection",
    text: "Thermal spray materials and equipment for corrosion protection of ships, offshore structures and marine assets.",
    media: { type: "image", src: "/media/marine-coating.jpg" },
  },
  {
    tag: "Heavy Infrastructure",
    title: "AEROSPACE & ENGINEERING",
    text: "Advanced thermal spray materials and technologies for specialised components requiring precision surface protection and performance.",
    media: { type: "image", src: "/media/tank-coating.jpg" },
  },
];

const INTERVAL = 3000;
const EASE = [0.22, 1, 0.36, 1] as const;

function Media({ slide, active }: { slide: Slide; active: boolean }) {
  if (slide.media.type === "video") {
    return (
      <motion.video
        autoPlay
        muted
        loop
        playsInline
        initial={false}
        animate={{ scale: active ? 1 : 1.18 }}
        transition={{ duration: active ? 4 : 0.6, ease: "easeOut" }}
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src={slide.media.src} type="video/mp4" />
      </motion.video>
    );
  }

  if (slide.media.contain) {
    return (
      <div className="absolute inset-0 bg-gradient-to-br from-[#E9EEF4] via-white to-[#DCE3EC]">
        <motion.img
          src={slide.media.src}
          alt={slide.title}
          initial={false}
          animate={{ scale: active ? 1 : 1.18 }}
          transition={{ duration: active ? 4 : 0.6, ease: "easeOut" }}
          className="absolute left-0 bottom-0 h-full w-auto max-w-[75%] object-contain object-left-bottom origin-bottom-left"
        />
      </div>
    );
  }

  return (
    <motion.img
      src={slide.media.src}
      alt={slide.title}
      initial={false}
      animate={{ scale: active ? 1 : 1.18 }}
      transition={{ duration: active ? 4 : 0.6, ease: "easeOut" }}
      className="absolute inset-0 h-full w-full object-cover"
    />
  );
}

export function SolutionsStackSection() {
  const total = slides.length;
  const [active, setActive] = React.useState(0);
  const [paused, setPaused] = React.useState(false);
  const touchStartX = React.useRef<number | null>(null);

  // Auto-run: each new card enters from the LEFT and moves right into the centre
  React.useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setActive((a) => (a - 1 + total) % total);
    }, INTERVAL);
    return () => window.clearInterval(id);
  }, [paused, total]);

  const getOffset = (i: number) => {
    let d = i - active;
    if (d > total / 2) d -= total;
    if (d < -total / 2) d += total;
    return d; // 0 = centre, -1 = left, 1 = right
  };

  return (
    <section id="solutions" className="relative overflow-hidden bg-[#F4F6F9] pt-10 pb-16 md:pt-12 md:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-8 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#189947]/45 bg-white px-4 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#189947]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#0B1221]">
              Our Solutions
            </span>
          </div>
          <h2 className="mt-4 font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] leading-[1.1] text-[#0B1221]">
            Driving Industrial Performance
            <br className="hidden sm:block" />{" "}
            <span className="text-[#000080]">Through Surface Engineering</span>
          </h2>
        </div>
      </div>

      {/* Auto-running carousel stage (does not capture page scroll) */}
      <div
        className="relative h-[440px] sm:h-[500px] lg:h-[540px] w-full touch-pan-y"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={(e) => {
          setPaused(true);
          touchStartX.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          const startX = touchStartX.current;
          const endX = e.changedTouches[0]?.clientX ?? null;
          if (startX !== null && endX !== null) {
            const diff = startX - endX;
            if (Math.abs(diff) > 40) {
              setActive((a) => (diff > 0 ? (a + 1) % total : (a - 1 + total) % total));
            }
          }
          touchStartX.current = null;
          setPaused(false);
        }}
      >
        {slides.map((slide, i) => {
          const offset = getOffset(i);
          const isCenter = offset === 0;
          const visible = Math.abs(offset) <= 1;

          return (
            <motion.div
              key={slide.title}
              initial={false}
              animate={{
                x: `${offset * 78}%`,
                scale: isCenter ? 1 : 0.82,
                opacity: visible ? (isCenter ? 1 : 0.55) : 0,
                zIndex: isCenter ? 3 : visible ? 2 : 1,
              }}
              transition={{ duration: 0.9, ease: EASE }}
              onClick={() => !isCenter && setActive(i)}
              className={`absolute left-1/2 top-0 h-full w-[86%] sm:w-[72%] lg:w-[62%] -ml-[43%] sm:-ml-[36%] lg:-ml-[31%] overflow-hidden rounded-[28px] shadow-[0_30px_60px_rgba(11,18,33,0.18)] ${isCenter ? "" : "cursor-pointer"
                }`}
            >
              <Media slide={slide} active={isCenter} />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0B1221]/10 to-[#0B1221]/35" />

              {/* Counter */}
              <div className="absolute left-6 top-6 rounded-full bg-white/85 backdrop-blur px-3 py-1 text-xs font-semibold tabular-nums text-[#0B1221]">
                0{i + 1} <span className="text-[#4D5B6E]">/ 0{total}</span>
              </div>

              {/* Info card – only on the centre slide */}
              <AnimatePresence>
                {isCenter && (
                  <motion.div
                    key="info"
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 16 }}
                    transition={{ duration: 0.6, delay: 0.35, ease: EASE }}
                    className="absolute right-4 bottom-6 left-4 sm:left-auto sm:right-8 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 sm:w-[380px]"
                  >
                    <div className="relative rounded-3xl bg-white p-7 shadow-xl">
                      <span className="inline-block rounded-full bg-[#189947] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white">
                        {slide.tag}
                      </span>
                      <h3 className="mt-4 font-heading text-2xl font-bold tracking-[-0.02em] text-[#0B1221]">
                        {slide.title}
                      </h3>
                      <div className="my-4 h-px w-full bg-border" />
                      <p className="text-sm leading-relaxed text-[#4D5B6E]">{slide.text}</p>
                      <a
                        href="#contact"
                        aria-label={`Enquire about ${slide.title}`}
                        className="absolute -bottom-5 right-8 flex h-11 w-11 items-center justify-center rounded-full bg-[#000080] text-white ring-[6px] ring-white transition-colors hover:bg-[#189947]"
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>

      {/* Dots */}
      <div className="mt-10 flex items-center justify-center gap-2.5">
        {slides.map((s, i) => (
          <button
            key={s.title}
            type="button"
            aria-label={`Show ${s.title}`}
            onClick={() => setActive(i)}
            className={`h-2 rounded-full transition-all duration-500 ${i === active ? "w-8 bg-[#189947]" : "w-2 bg-[#CBD5E1] hover:bg-[#94A3B8]"
              }`}
          />
        ))}
      </div>
    </section>
  );
}
