"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const requirements = [
  {
    number: "01",
    title: "New Factory & Machinery Imports",
    image: "/images/solution-machinery.jpg",
    imageAlt: "Heavy industrial machinery installation inside a modern factory",
    items: [
      "Machinery import planning",
      "MOOWR / IGCR duty-saving opportunities",
      "DGFT licensing",
      "Pre-shipment document checks",
    ],
  },
  {
    number: "02",
    title: "Customs Notices & HS Code Disputes",
    image: "/images/solution-customs.jpg",
    imageAlt: "Trade compliance folders and customs documentation on an executive desk",
    items: [
      "Audit replies",
      "HS classification reviews",
      "Structured show cause notice support",
    ],
  },
  {
    number: "03",
    title: "Duty Deferral & Faster Clearances",
    image: "/images/solution-clearance.jpg",
    imageAlt: "Freight trucks passing through an automated port customs green-channel gate",
    items: [
      "AEO (Authorised Economic Operator) certification",
      "Deferred duty setup",
      "Working capital improvement opportunities",
    ],
  },
  {
    number: "04",
    title: "Mandatory Certifications",
    image: "/images/solution-certifications.jpg",
    imageAlt: "Quality compliance engineer inspecting packaged export equipment",
    items: [
      "BIS FMCS certification for foreign manufacturers",
      "LMPC for pre-packaged goods and weights and measures compliance",
      "EPR plastic and e-waste approvals and filings",
    ],
  },
];

export default function SpecificRequirements() {
  return (
    <section
      id="solutions"
      className="flex min-h-svh flex-col justify-center bg-white pt-24 pb-16 text-slate-900"
    >
      <div className="mx-auto w-full max-w-[1480px] px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start"
        >
          <div className="lg:col-span-7">
            <h2 className="text-4xl font-extrabold uppercase leading-[1.08] tracking-tight text-[#2A3E72] sm:text-5xl lg:text-[3.25rem]">
              Need Help With a Specific Import/Export Project or Notice?
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pt-1.5">
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              Apart from our ongoing EXIM management services, we also support
              businesses with specific EXIM requirements.
            </p>
          </div>
        </motion.div>

        {/* 4 Cards */}
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {requirements.map((req, idx) => (
            <motion.div
              key={req.number}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="flex flex-col overflow-hidden rounded-none border border-[#2A3E72] bg-[#2A3E72] text-white transition-colors hover:border-[#72B840]"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/15">
                <Image
                  src={req.image}
                  alt={req.imageAlt}
                  fill
                  quality={95}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-center"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-sm font-bold uppercase tracking-wide text-white">
                      {req.title}
                    </h3>
                    <span className="text-xs font-bold tabular-nums text-[#72B840]">
                      {req.number}
                    </span>
                  </div>

                  <ul className="mt-5 space-y-2.5 border-t border-white/15 pt-5">
                    {req.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-sm leading-relaxed text-slate-200"
                      >
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#72B840]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
