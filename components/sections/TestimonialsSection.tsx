"use client";

import { Eyebrow } from "@/components/brand/Eyebrow";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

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
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
            <div>
              <Eyebrow label="Client Stories" />
              <h2 className="font-heading text-4xl md:text-5xl font-bold tracking-[-0.03em] leading-[1.08]">
                <span className="text-[#0B1221]">Trusted by Industry </span>
                <span className="text-[#000080]">Leaders.</span>
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <CarouselPrevious className="static translate-y-0 h-10 w-10 rounded-full border-[#000080]/25 bg-transparent text-[#0B1221] hover:bg-[#000080] hover:text-white" />
              <CarouselNext className="static translate-y-0 h-10 w-10 rounded-full border-[#000080]/25 bg-transparent text-[#0B1221] hover:bg-[#000080] hover:text-white" />
            </div>
          </div>

          <CarouselContent className="-ml-8">
            {testimonials.map((item) => (
              <CarouselItem
                key={item.name}
                className="pl-8 basis-full md:basis-1/2 lg:basis-1/3"
              >
                <div className="h-full border-l border-border pl-6 flex flex-col justify-between py-1">
                  <div>
                    <span className="block w-6 h-[2px] bg-[#189947] rounded-full mb-5" />
                    <p className="text-base sm:text-lg leading-relaxed text-[#0B1221] font-medium">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>

                  <div className="mt-7">
                    <div className="text-sm font-bold text-[#0B1221]">
                      {item.name}
                    </div>
                    <div className="text-xs text-[#4D5B6E] mt-0.5">
                      {item.company} &middot;{" "}
                      <span className="text-[#000080] font-semibold">
                        {item.sector}
                      </span>
                    </div>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  );
}
