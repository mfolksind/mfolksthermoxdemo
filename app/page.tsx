import { Navbar } from "@/components/sections/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { WhoWeAreSection } from "@/components/sections/WhoWeAreSection";
import { ProductsSection } from "@/components/sections/ProductsSection";
import { SolutionsStackSection } from "@/components/sections/SolutionsStackSection";
import { GlobalPresenceSection } from "@/components/sections/GlobalPresenceSection";
import { CustomersSection } from "@/components/sections/CustomersSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { MediaCoverageSection } from "@/components/sections/MediaCoverageSection";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F4F6F9] text-[#0B1221]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <WhoWeAreSection />
        <ProductsSection />
        <SolutionsStackSection />
        <GlobalPresenceSection />
        <CustomersSection />
        <TestimonialsSection />
        <FaqSection />
        <MediaCoverageSection />
      </main>
      <Footer />
    </div>
  );
}
