"use client";

import { motion } from "framer-motion";
import { Mail, MapPin } from "lucide-react";
import EnquiryForm from "./EnquiryForm";

interface FinalCTAProps {
  selectedService: string;
  onServiceChange: (service: string) => void;
}

export default function FinalCTA({
  selectedService,
  onServiceChange,
}: FinalCTAProps) {
  return (
    <section
      id="contact"
      className="relative flex min-h-svh flex-col justify-center overflow-hidden bg-white pt-24 pb-16 text-slate-900"
    >
      <div className="relative mx-auto w-full max-w-[1480px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Contact Info & CTA */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-bold uppercase tracking-widest text-[#72B840]">
              Get in Touch
            </p>
            <h2 className="mt-3 text-4xl font-extrabold uppercase leading-[1.08] tracking-tight text-[#2A3E72] sm:text-5xl lg:text-[3.25rem]">
              Looking for Experienced EXIM Management for Your Business?
            </h2>

            <p className="mt-5 text-sm leading-relaxed text-slate-600 sm:text-base">
              Let&apos;s understand your import-export requirements and discuss
              how Vidhai can support your business.
            </p>

            {/* Direct Contact Details */}
            <div className="mt-8 space-y-4 border-t border-slate-200 pt-6 text-sm text-slate-600">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#72B840]" />
                <p className="leading-relaxed">
                  Vidhai Exim Consulting LLP, Sree Narayana Complex, 29,
                  Velachery Main Rd, Spic Nagar, Sarathy Nagar, Velachery,
                  Chennai, Tamil Nadu 600042, India.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-[#72B840]" />
                <a
                  href="mailto:info@vidhaiexim.com"
                  className="transition-colors hover:text-[#2A3E72]"
                >
                  info@vidhaiexim.com
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Book a Discussion Form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <EnquiryForm
              selectedService={selectedService}
              onServiceChange={onServiceChange}
              formId="contact-form"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
