import { TopNav } from "@/components/layout/TopNav";
import { Footer } from "@/components/layout/Footer";
import { HeroBand } from "@/components/sections/HeroBand";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { SpecBand } from "@/components/sections/SpecBand";
import { ProcessBand } from "@/components/sections/ProcessBand";
import { AboutBand } from "@/components/sections/AboutBand";
import { TechStackBand } from "@/components/sections/TechStackBand";
import { CasesBand } from "@/components/sections/CasesBand";
import { TeamBand } from "@/components/sections/TeamBand";
import { TestimonialsBand } from "@/components/sections/TestimonialsBand";
import { CTABand } from "@/components/sections/CTABand";
import { ContactForm } from "@/components/sections/ContactForm";
import { ScrollBackdropWrapper } from "@/components/three/ScrollBackdropWrapper";

export default function Home() {
  return (
    <>
      <ScrollBackdropWrapper />
      <TopNav />
      <main className="flex-1 pt-16 relative z-1">
        <HeroBand />
        <ServicesGrid />
        <SpecBand />
        <ProcessBand />
        <AboutBand />
        <TechStackBand />
        <CasesBand />
        <TeamBand />
        <TestimonialsBand />
        <CTABand />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
