"use client";

import * as React from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Eyebrow } from "@/components/brand/Eyebrow";
import { OrbitalArc } from "@/components/brand/OrbitalArc";

const products = [
  {
    title: "Thermal Spray Wires",
    tag: "Aluminum, Zinc , Copper, and SS",
    image: "/media/shaft-coating.jpg",
    alt: "High-precision thermal spray wire coating on industrial shaft",
    href: "/products?search=wire",
  },
  {
    title: "Thermal Spray Powders",
    tag: "Carbides, ceramics & metal powders",
    image: "/media/interior-coating.jpg",
    alt: "Internal bore thermal spray powder coating process",
    href: "/products?search=powder",
  },
  {
    title: "Guns & Accessories",
    tag: "HVOF, arc spray & coating booths",
    image: "/media/tank-coating.jpg",
    alt: "Industrial thermal spray gun and operator system",
    href: "/products?search=gun",
  },
];

export function ProductsSection() {
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const [paused, setPaused] = React.useState(false);

  React.useEffect(() => {
    const el = scrollRef.current;
    if (!el || paused) return;

    const id = window.setInterval(() => {
      if (window.innerWidth >= 768) return;
      const maxScroll = el.scrollWidth - el.clientWidth;
      if (maxScroll <= 0) return;

      const step = el.clientWidth * 0.84;
      if (el.scrollLeft + step >= maxScroll - 8) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollBy({ left: step, behavior: "smooth" });
      }
    }, 3000);

    return () => window.clearInterval(id);
  }, [paused]);

  return (
    <section
      id="products"
      className="relative overflow-hidden pt-16 pb-10 md:pt-20 md:pb-12 metallic-streaks border-t border-border/50"
    >
      <OrbitalArc
        variant="bottom-left"
        className="-left-20 bottom-10 opacity-60"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Split Area: 5 cols Left / 7 cols Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5"
          >
            <Eyebrow label="What We Make" />
            <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold tracking-[-0.03em] leading-[1.08]">
              <span className="text-[#0B1221]">Our </span>
              <span className="text-[#000080]">Products</span>
            </h2>
            <p className="mt-5 text-base lg:text-lg leading-relaxed text-[#4D5B6E] max-w-md">
              Advanced materials and equipment for industrial surface protection            </p>

            <div className="mt-8">
              <a
                href="/products"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "rounded-full border-[#000080] text-[#0B1221] hover:bg-[#000080] hover:text-white px-7 h-12 font-semibold group transition-colors"
                )}
              >
                Explore Our Products
                <ArrowRight className="ml-2.5 h-4 w-4 text-[#189947] group-hover:text-white group-hover:translate-x-1 transition-all" />
              </a>
            </div>
          </motion.div>

          {/* Right Studio Cutout Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 relative flex items-center justify-center min-h-[320px] md:min-h-[400px]"
          >
            <OrbitalArc
              variant="center-right"
              className="right-0 top-1/2 -translate-y-1/2 opacity-90"
            />
            {/* Soft studio floor shadow */}
            <div
              aria-hidden="true"
              className="absolute bottom-4 left-1/2 -translate-x-1/2 w-3/4 h-8 rounded-full bg-[#0B1221]/10 blur-xl"
            />
            <img
              src="/media/operator-cutout.png"
              alt="THERMOX thermal spray technician operating precision spray gun"
              className="relative z-10 max-h-[380px] md:max-h-[430px] w-auto object-contain -scale-x-100 drop-shadow-[0_18px_32px_rgba(11,18,33,0.12)]"
            />
          </motion.div>
        </div>

        {/* Bottom 3 Product Cards */}
        <div
          ref={scrollRef}
          onTouchStart={() => setPaused(true)}
          onTouchEnd={() => setPaused(false)}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="mt-14 flex md:grid md:grid-cols-3 gap-4 md:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory scroll-smooth pb-2 md:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {products.map((product, idx) => (
            <motion.div
              key={product.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="shrink-0 w-[82%] sm:w-[68%] md:w-auto snap-start"
            >
              <Card className="group relative h-48 overflow-hidden rounded-2xl bg-white/95 border border-border/80 shadow-sm hover:shadow-md hover:border-[#000080]/35 transition-all p-6 flex flex-col justify-between">
                {/* Right-anchored product visual with clean left fade */}
                <div className="pointer-events-none absolute inset-y-0 right-0 w-[52%] overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.alt}
                    className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(90deg, rgba(255,255,255,1) 0%, rgba(255,255,255,0.82) 28%, rgba(255,255,255,0) 72%)",
                    }}
                  />
                </div>

                {/* Left Content */}
                <div className="relative z-10 max-w-[62%]">
                  <span className="block w-6 h-[2px] bg-[#189947] rounded-full mb-3" />
                  <h3 className="font-heading text-xl font-bold tracking-[-0.02em] text-[#0B1221] leading-snug">
                    {product.title}
                  </h3>
                  <p className="mt-1.5 text-xs font-medium text-[#4D5B6E]">
                    {product.tag}
                  </p>
                </div>

                <a
                  href={product.href}
                  aria-label={`View ${product.title}`}
                  className="relative z-10 w-9 h-9 rounded-full border border-slate-300 flex items-center justify-center text-[#0B1221] group-hover:bg-[#189947] group-hover:border-[#189947] group-hover:text-white transition-colors"
                >
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Bottom Right Explore More Link */}
        <div className="mt-6 flex justify-end">
          <a
            href="/products"
            className="inline-flex items-center gap-3 text-sm font-semibold text-[#0B1221] hover:text-[#000080] group transition-colors"
          >
            <span>Explore More</span>
            <span className="relative flex items-center">
              <span className="block w-12 h-[1.5px] bg-[#189947] group-hover:w-16 transition-all duration-300" />
              <ArrowRight className="h-3.5 w-3.5 -ml-1 text-[#189947]" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
