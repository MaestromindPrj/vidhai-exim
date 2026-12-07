"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";

interface ServicesProps {
  onSelectService: (serviceName: string) => void;
}

const services = [
  {
    title: "2-Week EXIM Health Check",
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
    title: "Part-Time Senior EXIM Manager",
    formValue: "Part-Time Senior EXIM Manager",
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
                  EXIM Management That Fits Your Business.
                </h2>
                <p className="mt-5 max-w-md text-sm leading-relaxed text-slate-200 sm:text-base">
                  Every importer and exporter has different requirements. Choose
                  the level of senior EXIM support that suits your business.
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

          {/* Right Column: 3 Service Cards */}
          <div className="space-y-6 lg:col-span-7">
            {services.map((service, idx) => (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="rounded-none border border-white/15 bg-white p-6 shadow-md transition-shadow hover:shadow-lg sm:p-8"
              >
                <div className="border-b border-slate-100 pb-5">
                  <h3 className="text-xl font-bold uppercase tracking-tight text-[#2A3E72] sm:text-2xl">
                    {service.title}
                  </h3>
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
          </div>
        </div>
      </div>
    </section>
  );
}
