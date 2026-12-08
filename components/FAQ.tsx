"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string | null;
}

const faqs: FAQItem[] = [
  {
    question: "Do I need to hire a full-time EXIM manager?",
    answer:
      "Not necessarily. If your business needs experienced senior EXIM leadership but does not require a full-time senior manager, Vidhai can provide support on a fixed monthly fee.\n\nIf your business does not have a dedicated EXIM team, we can also help establish a structured EXIM function.",
  },
  {
    question: "What is the minimum commitment?",
    answer:
      "The minimum engagement period depends on the nature of your requirements and the level of support needed. We will discuss your business needs and agree on a suitable engagement period before starting our services.",
  },
  {
    question: "How is the monthly fee decided?",
    answer:
      "Our monthly fee is based on your business requirements, the volume and complexity of EXIM operations, the level of management support required and the agreed scope of services. We follow a fixed monthly fee structure with complete clarity on the services included.",
  },
  {
    question: "Do you handle customs clearance or freight forwarding?",
    answer:
      "No. Vidhai provides EXIM management, advisory, supervision and review services. Customs clearance and freight forwarding continue to be handled by your existing Customs House Agent (CHA) and freight forwarders. We work alongside them to improve coordination, compliance and operational efficiency.",
  },
  {
    question: "Can my current team carry on as they are?",
    answer:
      "Absolutely. Your existing EXIM staff, accounts team, CHA and freight forwarders can continue their daily responsibilities. We provide experienced senior-level guidance, supervision and periodic reviews without disrupting your existing working arrangements.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="faq"
      className="flex min-h-svh flex-col justify-center bg-white pt-24 pb-16 text-slate-900"
    >
      <div className="mx-auto w-full max-w-[1480px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Heading */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5"
          >
            <h2 className="text-4xl font-extrabold uppercase leading-[1.08] tracking-tight text-[#2A3E72] sm:text-5xl lg:text-[3.25rem]">
              Before You Get Started With Vidhai EXIM
            </h2>
          </motion.div>

          {/* Right Accordion */}
          <div className="space-y-3 lg:col-span-7">
            {faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={faq.question}
                  className="overflow-hidden rounded-none border border-slate-200 bg-[#F8F9FA] transition-colors hover:border-slate-300"
                >
                  <button
                    type="button"
                    onClick={() => toggle(idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left focus:outline-none sm:px-6 sm:py-5"
                  >
                    <span className="text-sm font-bold uppercase tracking-wide text-[#2A3E72]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#72B840]" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-slate-200 bg-white px-5 pb-5 pt-4 text-sm leading-relaxed text-slate-600 sm:px-6">
                          {faq.answer ? (
                            <div className="space-y-3 whitespace-pre-line">
                              {faq.answer}
                            </div>
                          ) : (
                            <p className="text-slate-600">
                              Please book a{" "}
                              <a
                                href="#hero-form"
                                className="font-semibold text-[#72B840] underline underline-offset-2 hover:text-[#5FA031]"
                              >
                                free 30-minute EXIM discussion
                              </a>{" "}
                              so we can walk you through this based on your
                              business requirements.
                            </p>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
