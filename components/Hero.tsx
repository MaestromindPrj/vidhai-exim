"use client";

import { motion } from "framer-motion";
import { Award } from "lucide-react";
import EnquiryForm from "./EnquiryForm";

interface HeroProps {
  selectedService: string;
  onServiceChange: (service: string) => void;
}

export default function Hero({ selectedService, onServiceChange }: HeroProps) {
  return (
    <section
      id="hero"
      className="hero-section-bg relative flex min-h-svh items-center overflow-hidden pt-24 pb-12 text-white sm:pt-28 sm:pb-16"
    >
      <div className="relative z-10 mx-auto w-full max-w-[1480px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Hero Copy */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="lg:col-span-6"
          >
            <h1 className="text-4xl font-extrabold uppercase leading-[1.28] tracking-wide text-white drop-shadow-md sm:text-5xl lg:text-[3.15rem] xl:text-[3.5rem]">
              Experienced EXIM Management for Importers and Exporters.
            </h1>

            <p className="mt-7 inline-block border-l-4 border-[#72B840] bg-[#2A3E72]/90 px-4 py-2 text-lg font-extrabold uppercase tracking-wider text-[#72B840] drop-shadow sm:text-xl">
              Save Money. Stay Compliant.
            </p>

            <p className="mt-7 max-w-xl text-base leading-[1.9] tracking-[0.015em] text-white/95 drop-shadow sm:text-lg">
              Get experienced senior EXIM leadership to plan, review and guide
              your import-export operations on a fixed monthly fee, working
              alongside your existing team and CHA.
            </p>

            <div className="mt-9 inline-flex items-center gap-3 rounded-none border border-white/35 bg-white/10 px-4 py-3 shadow-lg backdrop-blur-md">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-none bg-[#72B840] text-white">
                <Award className="h-5 w-5" />
              </span>
              <p className="text-sm font-semibold text-white drop-shadow-sm">
                24+ years of experience in EXIM, Logistics &amp; Supply Chain.
              </p>
            </div>
          </motion.div>

          {/* Right Enquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
            className="lg:col-span-6"
          >
            <EnquiryForm
              selectedService={selectedService}
              onServiceChange={onServiceChange}
              formId="hero-form"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
