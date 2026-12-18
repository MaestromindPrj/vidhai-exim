"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";

interface ServicesProps {
  onSelectService: (serviceName: string) => void;
}

const ongoingServices = [
  {
    number: "01",
    title: "EXIM Health Check",
    subtitle: "2-Week EXIM Health Check",
    formValue: "EXIM Health Check",
    whoFor:
      "Importers and exporters who want an independent assessment of their existing EXIM operations before committing to ongoing support",
    expectations: [
      "Structured review of 5–10 recent shipment files",
      "Verification of HSN codes, CHA bills, and freight invoices",
      "Review of DGFT schemes and legitimate duty benefits",
      "A clear report highlighting what is in order and what needs attention.",
    ],
    cta: "Discuss Your EXIM Health Check",
  },
  {
    number: "02",
    title: "Monthly EXIM Guidance & Review",
    formValue: "Monthly EXIM Guidance & Review",
    whoFor:
      "Businesses with an EXIM executive or accounts person handling daily activities but needing experienced senior-level guidance, periodic reviews and supervision.",
    expectations: [
      "Weekly shipping document and LC reviews",
      "Senior guidance for customs, HSN, and DGFT queries",
      "Periodic CHA and freight bill reviews",
      "Practical guidance for your existing EXIM or accounts staff",
      "Agreed review schedules and response windows.",
    ],
    cta: "Discuss Monthly EXIM Support",
  },
  {
    number: "03",
    title: "Part-Time Senior EXIM Management",
    formValue: "Part-Time Senior EXIM Management",
    whoFor:
      "Growing importers and exporters who need more involved senior EXIM leadership to establish, manage and strengthen their EXIM function without hiring a full-time senior manager.",
    expectations: [
      "EXIM planning, checklists and structured workflows.",
      "Guidance to establish or strengthen your EXIM function.",
      "Structured coordination with your existing CHA and freight forwarders.",
      "Tracking of eligible duty benefits and export incentives.",
      "Ongoing senior guidance, supervision and review of your internal staff.",
    ],
    cta: "Discuss Part-Time EXIM Management",
  },
];

const projectSubAreas = [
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
    imageAlt:
      "Trade compliance folders and customs documentation on an executive desk",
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
    imageAlt:
      "Freight trucks passing through an automated port customs green-channel gate",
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

export default function Services({ onSelectService }: ServicesProps) {
  return (
    <section
      id="services"
      className="flex min-h-svh flex-col justify-center bg-[#2A3E72] pt-24 pb-16 text-white"
    >
      <div className="mx-auto w-full max-w-[1480px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Sticky Editorial Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5"
          >
            <div className="lg:sticky lg:top-24 space-y-6">
              <div>
                <h2 className="text-4xl font-extrabold uppercase leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.25rem]">
                  Four Ways to Work With Vidhai
                </h2>
                <p className="mt-5 max-w-md text-sm leading-relaxed text-slate-200 sm:text-base">
                  Every importer and exporter has different requirements. Choose
                  the level of experienced EXIM support that suits your
                  business.
                </p>
              </div>

              <div className="relative aspect-[4/3] w-full overflow-hidden border border-white/20 shadow-lg">
                <Image
                  src="/images/services-advisory.jpg"
                  alt="Senior EXIM consultants reviewing shipping manifests and trade compliance folders"
                  fill
                  quality={95}
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </motion.div>

          {/* Right Column: 4 Engagement Options */}
          <div className="space-y-6 lg:col-span-7">
            {ongoingServices.map((service, idx) => (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="rounded-none border border-white/15 bg-white p-6 text-slate-900 shadow-md transition-shadow hover:shadow-lg sm:p-8"
              >
                <div className="border-b border-slate-100 pb-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-xl font-bold uppercase tracking-tight text-[#2A3E72] sm:text-2xl">
                        {service.subtitle || service.title}
                      </h3>
                    </div>
                    <span className="text-xs font-bold tabular-nums text-[#72B840]">
                      {service.number}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    <span className="font-semibold text-slate-900">
                      Who this is for:
                    </span>{" "}
                    {service.whoFor}
                  </p>
                </div>

                <div className="mt-5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#72B840]">
                    What You Can Expect
                  </h4>
                  <ul className="mt-3.5 space-y-2.5">
                    {service.expectations.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#72B840]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7">
                  <button
                    type="button"
                    onClick={() => onSelectService(service.formValue)}
                    className="group inline-flex w-full items-center justify-center gap-2 rounded-none border-2 border-[#2A3E72] bg-[#2A3E72] px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition-all duration-200 hover:bg-transparent hover:text-[#2A3E72] focus:outline-none focus:ring-2 focus:ring-[#2A3E72] focus:ring-offset-2"
                  >
                    <span>{service.cta}</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
              </motion.article>
            ))}

            {/* Option 04: Import/Export Project or Notice Support */}
            <motion.article
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.4, delay: 0.24 }}
              className="rounded-none border border-white/15 bg-white p-6 text-slate-900 shadow-md transition-shadow hover:shadow-lg sm:p-8"
            >
              <div className="border-b border-slate-100 pb-5">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-xl font-bold uppercase tracking-tight text-[#2A3E72] sm:text-2xl">
                    Import/Export Project or Notice Support
                  </h3>
                  <span className="text-xs font-bold tabular-nums text-[#72B840]">
                    04
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  Apart from our ongoing EXIM management services, we also
                  support businesses with specific EXIM requirements.
                </p>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {projectSubAreas.map((area) => (
                  <div
                    key={area.number}
                    className="flex flex-col overflow-hidden rounded-none border border-slate-200 bg-[#F8F9FA]"
                  >
                    <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-slate-200">
                      <Image
                        src={area.image}
                        alt={area.imageAlt}
                        fill
                        quality={95}
                        sizes="(max-width: 640px) 100vw, 25vw"
                        className="object-cover object-center"
                      />
                    </div>
                    <div className="p-4">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-xs font-bold uppercase tracking-wide text-[#2A3E72]">
                          {area.title}
                        </h4>
                        <span className="text-[11px] font-bold tabular-nums text-[#72B840]">
                          {area.number}
                        </span>
                      </div>
                      <ul className="mt-3 space-y-1.5 border-t border-slate-200 pt-3">
                        {area.items.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-xs leading-relaxed text-slate-600"
                          >
                            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#72B840]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-7">
                <button
                  type="button"
                  onClick={() =>
                    onSelectService("Customs Notices & HS Code Disputes")
                  }
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-none border-2 border-[#2A3E72] bg-[#2A3E72] px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition-all duration-200 hover:bg-transparent hover:text-[#2A3E72] focus:outline-none focus:ring-2 focus:ring-[#2A3E72] focus:ring-offset-2"
                >
                  <span>Discuss Your Specific EXIM Requirement</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </motion.article>
          </div>
        </div>
      </div>
    </section>
  );
}
