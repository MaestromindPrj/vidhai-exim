"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const highlights = [
  {
    number: "01",
    title: "EXIM Planning",
    description:
      "Plan imports and exports in advance, including documentation, HSN classification, licences and necessary approvals.",
  },
  {
    number: "02",
    title: "Team Guidance & Supervision",
    description:
      "Guide your existing EXIM or accounts staff with experienced supervision, practical advice and regular reviews.",
  },
  {
    number: "03",
    title: "Compliance & Documentation",
    description:
      "Review shipping documents, compliance requirements and internal workflows to reduce errors, rework and avoidable delays.",
  },
  {
    number: "04",
    title: "Customs Duty & Scheme Review",
    description:
      "Review HSN classifications, EPCG, Advance Authorisation and eligible FTA benefits to identify legitimate duty-saving opportunities.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="flex min-h-svh flex-col justify-center bg-white pt-24 pb-16"
    >
      <div className="mx-auto w-full max-w-[1480px] px-4 sm:px-6 lg:px-8">
        {/* Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start"
        >
          <div className="lg:col-span-7">
            <h2 className="text-4xl font-extrabold uppercase leading-[1.08] tracking-tight text-[#2A3E72] sm:text-5xl lg:text-[3.25rem]">
              Your Import-Export Operations, Guided by Experienced Leadership.
            </h2>
          </div>
          <div className="space-y-4 lg:col-span-5 lg:pt-1">
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              Vidhai provides EXIM management, advisory, reviews and guidance.
              Your existing staff, CHA and freight forwarders continue their
              respective daily execution activities.
            </p>
            <p className="text-sm font-semibold text-[#2A3E72] sm:text-base">
              We do not undertake customs clearance or freight forwarding.
            </p>
          </div>
        </motion.div>

        {/* 4 Highlight Cards */}
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item, idx) => (
            <motion.div
              key={item.number}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="flex flex-col justify-between rounded-none border border-[#2A3E72] bg-[#2A3E72] p-6 text-white transition-colors hover:border-[#72B840]"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-sm font-bold uppercase tracking-wide text-white">
                    {item.title}
                  </h3>
                  <span className="text-xs font-bold tabular-nums text-[#72B840]">
                    {item.number}
                  </span>
                </div>
                <p className="mt-6 text-sm leading-relaxed text-slate-200">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Editorial Summary Callout with Image Split */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mt-12 grid grid-cols-1 overflow-hidden rounded-none border border-[#2A3E72] bg-[#223462] text-white lg:grid-cols-12"
        >
          <div className="flex flex-col justify-center space-y-4 p-6 text-sm font-medium leading-relaxed text-slate-100 sm:p-8 sm:text-base lg:col-span-7 lg:p-10">
            <p>
              Managing imports and exports involves planning, documentation,
              customs compliance, duty management and coordination with multiple
              parties.
            </p>
            <p>
              Vidhai provides experienced senior EXIM management to help you
              manage these responsibilities with better structure, control and
              confidence.
            </p>
            <p>
              Whether you have an existing EXIM team or no dedicated EXIM
              function, we work with your business to provide the leadership,
              guidance and supervision it needs.
            </p>
          </div>
          <div className="relative min-h-[240px] w-full border-t border-white/15 lg:col-span-5 lg:min-h-full lg:border-t-0 lg:border-l">
            <Image
              src="/images/about-operations.jpg"
              alt="International seaport container terminal operations"
              fill
              quality={95}
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover object-center"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
