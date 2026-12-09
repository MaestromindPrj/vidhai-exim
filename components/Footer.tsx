"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, X } from "lucide-react";

const footerLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Why Us", href: "#why-us" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
];

type LegalModal = "terms" | "privacy" | null;

export default function Footer() {
  const [openModal, setOpenModal] = useState<LegalModal>(null);

  return (
    <footer className="border-t border-slate-200 bg-white text-slate-900">
      <div className="mx-auto max-w-[1480px] px-4 pt-16 pb-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Intro & CTA */}
          <div className="lg:col-span-5">
            <a href="#hero" className="inline-block focus:outline-none">
              <Image
                src="/images/vidhai-logo.png"
                alt="Vidhai EXIM Consulting LLP"
                width={471}
                height={258}
                className="h-14 w-auto object-contain"
              />
            </a>
            <p className="mt-4 max-w-sm text-base font-medium leading-relaxed text-slate-700">
              Have an EXIM requirement to discuss? We&apos;re here to help you
              find the right way forward.
            </p>
            <a
              href="#hero-form"
              className="mt-6 inline-flex items-center gap-2 rounded-none border-2 border-[#72B840] bg-[#72B840] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white transition-all duration-200 hover:bg-transparent hover:text-[#72B840]"
            >
              <span>Get in Touch</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-xs font-semibold uppercase tracking-wider text-[#2A3E72] transition-colors hover:text-[#72B840]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Social
            </h3>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href="mailto:info@vidhaiexim.com"
                  className="text-xs font-semibold uppercase tracking-wider text-[#2A3E72] transition-colors hover:text-[#72B840]"
                >
                  Email
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/shanmugam-exim"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold uppercase tracking-wider text-[#2A3E72] transition-colors hover:text-[#72B840]"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>

          {/* Address */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Address
            </h3>
            <address className="mt-4 not-italic text-sm leading-relaxed text-slate-600">
              <p className="font-semibold text-[#2A3E72]">
                Vidhai Exim Consulting LLP
              </p>
              <p className="mt-1">
                Sree Narayana Complex,
                <br />
                29, Velachery Main Rd,
                <br />
                Spic Nagar, Sarathy Nagar, Velachery,
                <br />
                Chennai, Tamil Nadu 600042, India.
              </p>
            </address>
          </div>
        </div>

        {/* Legal Links */}
        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-slate-200 pt-5 text-xs text-slate-500 sm:flex-row">
          <p>&copy; 2026 Vidhai Exim Consulting LLP. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setOpenModal("terms")}
              className="font-semibold uppercase tracking-wider text-[#2A3E72] transition-colors hover:text-[#72B840]"
            >
              Terms &amp; Conditions
            </button>
            <button
              type="button"
              onClick={() => setOpenModal("privacy")}
              className="font-semibold uppercase tracking-wider text-[#2A3E72] transition-colors hover:text-[#72B840]"
            >
              Privacy Policy
            </button>
          </div>
        </div>
      </div>

      {/* Legal Modal */}
      {openModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          onClick={() => setOpenModal(null)}
        >
          <div
            className="w-full max-w-lg rounded-none border border-[#2A3E72] bg-white p-6 text-slate-800 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <h3
                id="legal-modal-title"
                className="text-lg font-extrabold uppercase tracking-tight text-[#2A3E72]"
              >
                {openModal === "terms"
                  ? "Terms & Conditions"
                  : "Privacy Policy"}
              </h3>
              <button
                type="button"
                onClick={() => setOpenModal(null)}
                aria-label="Close"
                className="p-1 text-slate-500 transition-colors hover:text-[#2A3E72]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600">
              {openModal === "terms" ? (
                <>
                  <p>
                    Vidhai Exim Consulting LLP provides EXIM management,
                    advisory, reviews, and guidance. We do not undertake customs
                    clearance or freight forwarding.
                  </p>
                  <p>
                    All consultations, health checks, and ongoing retainers are
                    governed by mutually agreed scope and engagement terms
                    between your business and Vidhai Exim Consulting LLP.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    Information shared via our enquiry form (such as your name,
                    company name, phone number, email address, and EXIM
                    requirement details) is used solely to respond to your
                    consultation request.
                  </p>
                  <p>
                    Vidhai Exim Consulting LLP respects your business
                    confidentiality and does not sell or share your contact or
                    shipment information with unrelated third parties.
                  </p>
                </>
              )}
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setOpenModal(null)}
                className="rounded-none border-2 border-[#2A3E72] bg-[#2A3E72] px-5 py-2 text-xs font-bold uppercase tracking-wider text-white transition-all duration-200 hover:bg-transparent hover:text-[#2A3E72]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
