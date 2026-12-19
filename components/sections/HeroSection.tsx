"use client";

import * as React from "react";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import { motion } from "framer-motion";

export function HeroSection() {
  const videoARef = React.useRef<HTMLVideoElement>(null);
  const videoBRef = React.useRef<HTMLVideoElement>(null);
  const [activeLayer, setActiveLayer] = React.useState<"A" | "B">("A");
  const activeLayerRef = React.useRef<"A" | "B">("A");
  const crossfadingRef = React.useRef(false);

  React.useEffect(() => {
    const videoA = videoARef.current;
    const videoB = videoBRef.current;
    if (!videoA || !videoB) return;

    const applySpeed = (video: HTMLVideoElement) => {
      video.playbackRate = 1.5;
    };

    const startCrossfade = (current: HTMLVideoElement, next: HTMLVideoElement, nextLayer: "A" | "B") => {
      if (crossfadingRef.current) return;
      if (!current.duration || Number.isNaN(current.duration)) return;

      const remaining = current.duration - current.currentTime;
      if (remaining <= 1.8) {
        crossfadingRef.current = true;
        activeLayerRef.current = nextLayer;
        next.currentTime = 0;
        applySpeed(next);
        next.play().catch(() => {});
        setActiveLayer(nextLayer);

        window.setTimeout(() => {
          current.pause();
          current.currentTime = 0;
          crossfadingRef.current = false;
        }, 1250);
      }
    };

    const onTimeA = () => {
      if (activeLayerRef.current === "A") startCrossfade(videoA, videoB, "B");
    };
    const onTimeB = () => {
      if (activeLayerRef.current === "B") startCrossfade(videoB, videoA, "A");
    };

    applySpeed(videoA);
    applySpeed(videoB);
    videoA.play().catch(() => {});

    videoA.addEventListener("timeupdate", onTimeA);
    videoB.addEventListener("timeupdate", onTimeB);

    return () => {
      videoA.removeEventListener("timeupdate", onTimeA);
      videoB.removeEventListener("timeupdate", onTimeB);
    };
  }, []);

  return (
    <section className="relative min-h-screen w-full overflow-hidden flex flex-col justify-end pb-10 md:pb-14 pt-28 bg-[#0B1221]">
      {/* Full-bleed smooth background video */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video
          ref={videoARef}
          muted
          playsInline
          preload="auto"
          className={`absolute inset-0 h-full w-full object-cover object-center scale-[1.12] origin-top-left brightness-[0.95] contrast-[1.06] saturate-[1.05] transition-opacity duration-[1200ms] ease-in-out ${
            activeLayer === "A" ? "opacity-100" : "opacity-0"
          }`}
        >
          <source src="/media/trimmed_018f050589524ccdbad7d106595a8758.mp4" type="video/mp4" />
        </video>
        <video
          ref={videoBRef}
          muted
          playsInline
          preload="auto"
          className={`absolute inset-0 h-full w-full object-cover object-center scale-[1.12] origin-top-left brightness-[0.95] contrast-[1.06] saturate-[1.05] transition-opacity duration-[1200ms] ease-in-out ${
            activeLayer === "B" ? "opacity-100" : "opacity-0"
          }`}
        >
          <source src="/media/trimmed_018f050589524ccdbad7d106595a8758.mp4" type="video/mp4" />
        </video>

        {/* Smooth atmospheric dark gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(95deg, rgba(11,18,33,0.84) 0%, rgba(11,18,33,0.54) 46%, rgba(11,18,33,0.22) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(11,18,33,0.42) 0%, rgba(11,18,33,0) 28%, rgba(11,18,33,0.78) 100%)",
          }}
        />
        {/* Soft top-left white shade so the navbar logo stays clearly visible */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 h-[340px] w-[640px]"
          style={{
            background:
              "radial-gradient(ellipse at 0% 0%, rgba(255,255,255,0.72) 0%, rgba(255,255,255,0.42) 25%, rgba(255,255,255,0.14) 50%, rgba(255,255,255,0) 72%)",
          }}
        />
      </div>

      {/* Subtle Orbital Arc Accent on Top Right */}
      {/* <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute right-0 top-0 z-10 opacity-30"
      >
        <svg viewBox="0 0 420 420" fill="none" className="w-[340px] h-[340px] md:w-[460px] md:h-[460px]">
          <circle cx="420" cy="0" r="320" stroke="#FFFFFF" strokeWidth="1" />
          <circle cx="420" cy="0" r="230" stroke="#FFFFFF" strokeWidth="1" strokeDasharray="4 6" />
          <circle cx="194" cy="226" r="5" fill="#4ADE80" />
        </svg>
      </div> */}

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          {/* Frosted Live Engineering Pill */}


          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-heading text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-[-0.03em] leading-[1.03] text-white"
          >
            Protecting What Moves
            <br />
            the World.
          </motion.h1>

          {/* Green Accent Dash */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="origin-left w-16 h-[3px] bg-gradient-to-r from-[#189947] to-[#4ADE80]/30 my-6 rounded-full"
          />

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="text-base sm:text-lg leading-relaxed text-white/90 max-w-xl font-normal"
          >
            Thermal spray coatings and alloys that keep industrial machinery
            running longer across power, marine, and aerospace plants.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href="#products"
              className="inline-flex items-center gap-3.5 rounded-full bg-white text-[#0B1221] pl-6 pr-2 py-2 font-semibold text-sm sm:text-base shadow-lg hover:bg-slate-100 transition-all group"
            >
              <span>Explore Products</span>
              <span className="w-9 h-9 rounded-full bg-[#189947] text-white flex items-center justify-center group-hover:bg-[#000080] transition-colors">
                <ArrowUpRight className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </span>
            </a>

            <a
              href="#presence"
              className="inline-flex items-center rounded-full border border-white/35 bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 px-6 h-13 font-semibold text-sm sm:text-base transition-all"
            >
              Global Footprint
            </a>
          </motion.div>
        </div>

        {/* Bottom Precision Strip */}
        {/* <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-14 pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs tracking-[0.16em] uppercase text-white/85 font-medium"
        >
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#4ADE80]" />
              HVOF &amp; Arc Spray
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#4ADE80]" />
              50K+ MT Annual Output
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#4ADE80]" />
              20+ Countries Served
            </span>
          </div>

          <a
            href="#products"
            className="hidden sm:inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors"
          >
            <span>Scroll</span>
            <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[#4ADE80]" />
          </a>
        </motion.div> */}
      </div>
    </section>
  );
}
