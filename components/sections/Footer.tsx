"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Mail, Phone, MapPin, Check } from "lucide-react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

export function Footer() {
  const [email, setEmail] = React.useState("");
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-[#0B1221] text-white border-t-4 border-[#189947]"
    >
      {/* Subtle bottom THERMOX watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 -bottom-6 flex justify-center overflow-hidden"
      >
        <span className="font-heading text-[16vw] font-black tracking-[-0.04em] leading-none uppercase text-white/[0.03] whitespace-nowrap">
          THERMOX
        </span>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Col 1: Brand */}
          <div className="lg:col-span-4 space-y-5">
            <BrandLogo variant="dark" />
            <p className="text-sm leading-relaxed text-slate-300 max-w-xs">
              Your trusted partner for thermal spray materials, equipment and surface protection solutions.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="#contact"
                aria-label="LinkedIn"
                className="h-9 px-3.5 rounded-full border border-white/15 text-xs font-semibold text-slate-200 hover:border-[#189947] hover:text-white inline-flex items-center transition-colors"
              >
                LinkedIn
              </a>
              <a
                href="#contact"
                aria-label="YouTube"
                className="h-9 px-3.5 rounded-full border border-white/15 text-xs font-semibold text-slate-200 hover:border-[#189947] hover:text-white inline-flex items-center transition-colors"
              >
                YouTube
              </a>
            </div>
          </div>

          {/* Col 2: Products */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-[#189947] mb-4">
              Products
            </h3>
            <ul className="space-y-3 text-sm text-slate-300">
              <li>
                <Link href="/products" className="hover:text-white transition-colors">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/products?search=Wire" className="hover:text-white transition-colors">
                  Thermal Spray Wires
                </Link>
              </li>
              <li>
                <Link href="/products?search=Powder" className="hover:text-white transition-colors">
                  Thermal Spray Powders
                </Link>
              </li>
              <li>
                <Link href="/products?search=HVOF" className="hover:text-white transition-colors">
                  HVOF &amp; Arc Equipment
                </Link>
              </li>
              <li>
                <Link href="/products?search=Plant" className="hover:text-white transition-colors">
                  Turnkey Coating Plants
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Company */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-[#189947] mb-4">
              Company
            </h3>
            <ul className="space-y-3 text-sm text-slate-300">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/industries" className="hover:text-white transition-colors">
                  Industries
                </Link>
              </li>
              <li>
                <Link href="/sustainability" className="hover:text-white transition-colors">
                  Sustainability
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="hover:text-white transition-colors">
                  Technical FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact & Newsletter */}
          <div className="lg:col-span-4">
            <h3 className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-[#189947] mb-4">
              Get the Product Catalog
            </h3>
            <form onSubmit={handleSubmit} className="flex gap-2">
              <Input
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (submitted) setSubmitted(false);
                }}
                placeholder="Work email address"
                className="bg-white/5 border-white/15 text-white placeholder:text-slate-400 rounded-full h-11 px-4 focus-visible:ring-[#189947]"
              />
              <Button
                type="submit"
                size="icon"
                aria-label="Submit email"
                className="h-11 w-11 shrink-0 rounded-full bg-[#189947] hover:bg-[#189947]/90 text-white"
              >
                {submitted ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <ArrowRight className="h-4 w-4" />
                )}
              </Button>
            </form>
            {submitted && (
              <p className="mt-2 text-xs text-[#189947] font-medium">
                Thanks! We&apos;ll send the catalog shortly.
              </p>
            )}

            <div className="mt-6 space-y-2.5 text-sm text-slate-300">
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[#189947] shrink-0" />
                <span>info@mfolks.com</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-[#189947] shrink-0" />
                <span>+91-9711826427</span>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-[#189947] shrink-0" />
                <span>801-802, KLJ Tower Pitampura, New Delhi-110034, India</span>
              </div>
            </div>
          </div>
        </div>

        <Separator className="my-10 bg-white/10" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>&copy; 2026 MFOLKS | THERMOX. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#contact" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#contact" className="hover:text-white transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
