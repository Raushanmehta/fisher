import HeroSection from "@/sections/HeroSecton";
import AboutSection from "@/sections/AboutSection";
import ServiceSection from "@/sections/ServiceSection";
import WhyChooseUsSection from "@/sections/WhyChooseUsSection";
import TestimonialSection from "@/sections/TestimonialSection";
import ContactSection from "@/sections/ContactSection";
import CtaSection from "@/sections/CtaSection";

export default function Home() {
  return (
    <main className="w-full">
      <HeroSection />
      <AboutSection />
      <ServiceSection />
      <WhyChooseUsSection />
      <TestimonialSection />
      <ContactSection />
      <CtaSection />
    </main>
  );
}
