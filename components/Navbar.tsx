"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "About", href: "#about", id: "about" },
  { label: "Services", href: "#services", id: "services" },
  { label: "Why Us", href: "#why-us", id: "why-us" },
  { label: "Testimonials", href: "#testimonials", id: "testimonials" },
  { label: "FAQ", href: "#faq", id: "faq" },
  { label: "Get in Touch", href: "#contact", id: "contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    let rafId = 0;

    const updateOnScroll = () => {
      rafId = 0;
      const y = window.scrollY;
      const nextScrolled = y > 24;
      setScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled));

      if (y < 40) {
        setActiveSection((prev) => (prev === "" ? prev : ""));
        return;
      }

      let current = "";
      for (const link of navLinks) {
        const sectionEl = document.getElementById(link.id);
        if (sectionEl && sectionEl.getBoundingClientRect().top <= 140) {
          current = link.id;
        }
      }
      setActiveSection((prev) => (prev === current ? prev : current));
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateOnScroll);
      }
    };

    updateOnScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 w-full border-b transition-all duration-300 ${
        scrolled
          ? "border-slate-200/90 bg-white/85 shadow-md backdrop-blur-md"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-18 max-w-[1480px] items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <a
          href="#hero"
          className="inline-flex items-center focus:outline-none"
        >
          <Image
            src="/images/vidhai-logo.png"
            alt="Vidhai EXIM Consulting LLP"
            width={471}
            height={258}
            priority
            className="h-11 w-auto object-contain sm:h-12"
          />
        </a>

        {/* Desktop Nav */}
        <nav
          className="hidden items-center gap-4 lg:flex lg:gap-6 xl:gap-7"
          aria-label="Primary"
        >
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`whitespace-nowrap text-xs font-semibold uppercase tracking-wider transition-colors duration-200 xl:text-sm ${
                  isActive
                    ? "text-[#72B840]"
                    : scrolled
                      ? "text-slate-700 hover:text-[#72B840]"
                      : "text-white/95 drop-shadow-sm hover:text-[#72B840]"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:block">
          <a
            href="#hero-form"
            className={`inline-flex items-center justify-center rounded-none border-2 border-[#72B840] bg-[#72B840] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#72B840] focus:ring-offset-2 focus:ring-offset-white ${
              scrolled
                ? "hover:bg-transparent hover:text-[#72B840]"
                : "hover:bg-black/40 hover:text-[#72B840]"
            }`}
          >
            Book a Free Discussion
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className={`inline-flex items-center justify-center rounded-none p-2 transition-colors focus:outline-none lg:hidden ${
            scrolled
              ? "text-slate-800 hover:bg-slate-200/60 hover:text-[#2A3E72]"
              : "text-white hover:bg-white/15"
          }`}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200/80 bg-white/95 backdrop-blur-md px-4 pb-6 pt-4 lg:hidden">
          <nav className="flex flex-col space-y-2" aria-label="Mobile">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  className={`rounded-none px-3 py-2 text-sm font-semibold uppercase tracking-wider transition-colors ${
                    isActive
                      ? "border-l-2 border-[#72B840] bg-slate-100 text-[#2A3E72]"
                      : "text-slate-800 hover:bg-slate-100 hover:text-[#2A3E72]"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <a
              href="#hero-form"
              onClick={handleLinkClick}
              className="mt-2 inline-flex w-full items-center justify-center rounded-none border-2 border-[#72B840] bg-[#72B840] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-all duration-200 hover:bg-transparent hover:text-[#72B840]"
            >
              Book a Free Discussion
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
