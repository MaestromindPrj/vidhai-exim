"use client";

import { useState } from "react";
import { MotionConfig } from "framer-motion";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import LogoStrip from "@/components/LogoStrip";
import Services from "@/components/Services";
import SpecificRequirements from "@/components/SpecificRequirements";
import WhyChooseUs from "@/components/WhyChooseUs";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  const [selectedService, setSelectedService] = useState<string>(
    "EXIM Health Check"
  );

  const handleSelectService = (serviceName: string) => {
    setSelectedService(serviceName);
    const el = document.getElementById("contact-form");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">
          <Hero />
          <About />
          <LogoStrip />
          <Services onSelectService={handleSelectService} />
          <SpecificRequirements />
          <WhyChooseUs />
          <Testimonials />
          <FAQ />
          <FinalCTA
            selectedService={selectedService}
            onServiceChange={setSelectedService}
          />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
