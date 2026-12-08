"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Mail, MapPin } from "lucide-react";

const MAPS_SEARCH_URL =
  "https://www.google.com/maps/search/?api=1&query=Sree+Narayana+Complex,+29,+Velachery+Main+Rd,+Velachery,+Chennai,+Tamil+Nadu+600042";

const MAPS_EMBED_URL =
  "https://maps.google.com/maps?q=Sree%20Narayana%20Complex,%2029,%20Velachery%20Main%20Rd,%20Velachery,%20Chennai%20600042&t=&z=15&ie=UTF8&iwloc=&output=embed";

export default function FinalCTA() {
  const [mapActive, setMapActive] = useState(false);
  return (
    <section
      id="contact"
      className="relative flex min-h-svh flex-col justify-center overflow-hidden bg-[#2A3E72] pt-24 pb-16 text-white"
    >
      <div className="relative mx-auto w-full max-w-[1480px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Contact Info & CTA */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6"
          >
            <p className="text-xs font-bold uppercase tracking-widest text-[#72B840]">
              Get in Touch
            </p>
            <h2 className="mt-3 text-4xl font-extrabold uppercase leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.25rem]">
              Looking for Experienced EXIM Management for Your Business?
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-200 sm:text-base">
              Let&apos;s understand your import-export requirements and discuss
              how Vidhai can support your business.
            </p>

            {/* Direct Contact Details */}
            <div className="mt-8 space-y-4 border-t border-white/15 pt-6 text-sm text-slate-200">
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
                  className="transition-colors hover:text-[#72B840]"
                >
                  info@vidhaiexim.com
                </a>
              </div>
              <div className="flex items-center gap-3">
                <svg
                  className="h-4 w-4 shrink-0 fill-current text-[#72B840]"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
                <a
                  href="https://www.linkedin.com/in/shanmugam-exim"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#72B840]"
                >
                  linkedin.com/in/shanmugam-exim
                </a>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#hero-form"
                className="group inline-flex items-center justify-center gap-2 rounded-none border-2 border-[#72B840] bg-[#72B840] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition-all duration-200 hover:bg-transparent hover:text-[#72B840]"
              >
                <span>Book a Free 30-Minute EXIM Discussion</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={MAPS_SEARCH_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-none border-2 border-white/30 bg-transparent px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition-all duration-200 hover:border-white hover:bg-white hover:text-[#2A3E72]"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>

          {/* Right Embedded Chennai Office Map */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <div
              className="relative overflow-hidden rounded-none border-2 border-white/20 bg-[#223462] shadow-2xl"
              onMouseLeave={() => setMapActive(false)}
            >
              <div className="flex items-center justify-between border-b border-white/15 px-4 py-3 text-xs font-bold uppercase tracking-wider text-slate-200">
                <span>Chennai Office Location</span>
                <span className="text-[#72B840]">Velachery, Chennai</span>
              </div>
              <div className="relative">
                <iframe
                  src={MAPS_EMBED_URL}
                  title="Vidhai Exim Consulting LLP — Chennai Office Map"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className={`h-[360px] w-full border-0 sm:h-[420px] ${
                    mapActive ? "pointer-events-auto" : "pointer-events-none"
                  }`}
                />
                {!mapActive && (
                  <button
                    type="button"
                    onClick={() => setMapActive(true)}
                    className="absolute inset-0 flex items-end justify-end bg-transparent p-3 focus:outline-none"
                    aria-label="Enable interactive map"
                  >
                    <span className="bg-[#2A3E72]/90 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white shadow">
                      Click to interact with map
                    </span>
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
