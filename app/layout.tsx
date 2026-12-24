import * as React from "react";
import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { Navbar } from "@/components/sections/Navbar";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "MFOLKS | THERMOX — Thermal Spray & Surface Engineering Solutions",
  description:
    "Advanced thermal spray wires, powders, HVOF systems, and turnkey coating plants engineered to extend industrial asset life worldwide.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F4F6F9] text-[#0B1221]">
        <SmoothScroll>
          <React.Suspense fallback={null}>
            <Navbar />
          </React.Suspense>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
