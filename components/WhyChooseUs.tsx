"use client";

import { motion } from "framer-motion";

const pillars = [
  {
    title: "Real Operational Experience",
    description:
      "24+ years of hands-on EXIM, Logistics and Supply Chain experience.",
  },
  {
    title: "Work With Your Existing Team",
    description:
      "Experienced senior EXIM leadership that works alongside your existing team and CHA, without disrupting your current arrangements.",
  },
  {
    title: "Practical Business Approach",
    description:
      "Checklists, SOPs and structured reviews designed around actual business operations.",
  },
  {
    title: "Long-Term Partnership",
    description:
      "Continued support focused on compliance, operational discipline and cost control.",
  },
];

export default function WhyChooseUs() {
  return (
    <section
      id="why-us"
      className="flex min-h-svh flex-col justify-center bg-white pt-24 pb-16 text-slate-900"
    >
      <div className="mx-auto w-full max-w-[1480px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="max-w-3xl"
        >
          <h2 className="text-4xl font-extrabold uppercase leading-[1.08] tracking-tight text-[#2A3E72] sm:text-5xl lg:text-[3.25rem]">
            Experience You Can Rely On. Guidance You Can Put Into Practice.
          </h2>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar, idx) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.07 }}
              className="flex flex-col justify-between rounded-none border border-[#2A3E72] bg-[#2A3E72] p-7 text-white transition-colors hover:border-[#72B840]"
            >
              <div>
                <span className="inline-block h-1 w-8 rounded-none bg-[#72B840]" />
                <h3 className="mt-4 text-sm font-bold uppercase tracking-wide text-white">
                  {pillar.title}
                </h3>
              </div>
              <p className="mt-6 text-sm leading-relaxed text-slate-200">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
