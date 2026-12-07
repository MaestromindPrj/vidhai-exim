"use client";

import { motion } from "framer-motion";
import { ArrowRight, Award } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="hero"
      className="hero-section-bg relative flex min-h-svh flex-col justify-between overflow-hidden pt-28 pb-10 text-white sm:pt-36 sm:pb-14"
    >
      <div className="relative z-10 mx-auto flex w-full max-w-[1480px] flex-1 flex-col justify-between px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <h1 className="text-4xl font-extrabold uppercase leading-[1.06] tracking-tight text-white drop-shadow-md sm:text-5xl lg:text-[3.5rem] xl:text-[4rem]">
            Experienced EXIM Management for Importers and Exporters.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/95 drop-shadow sm:text-lg">
            Get experienced senior EXIM leadership to plan, review and guide
            your import-export operations on a fixed monthly fee, working
            alongside your existing team and CHA.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
          className="mt-12 flex flex-col items-start gap-4 sm:mt-16"
        >
          <div className="inline-flex items-center gap-3 rounded-none border border-white/25 bg-black/45 px-4 py-3 backdrop-blur-sm">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-none bg-[#72B840] text-white">
              <Award className="h-5 w-5" />
            </span>
            <p className="text-sm font-semibold text-white">
              24+ years of experience in EXIM, Logistics &amp; Supply Chain.
            </p>
          </div>

          <a
            href="#contact-form"
            className="group inline-flex items-center gap-2.5 rounded-none border-2 border-[#72B840] bg-[#72B840] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-lg transition-all duration-200 hover:bg-black/45 hover:text-[#72B840] focus:outline-none focus:ring-2 focus:ring-[#72B840] focus:ring-offset-2 focus:ring-offset-[#2A3E72]"
          >
            <span>Book a Free 30-Minute EXIM Discussion</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
