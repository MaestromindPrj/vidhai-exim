"use client";

import { useState, useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "About", href: "#about", id: "about" },
  { label: "Services", href: "#services", id: "services" },
  { label: "Solutions", href: "#solutions", id: "solutions" },
  { label: "Why Us", href: "#why-us", id: "why-us" },
  { label: "Testimonials", href: "#testimonials", id: "testimonials" },
  { label: "FAQ", href: "#faq", id: "faq" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [inContact, setInContact] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    let rafId = 0;

    const updateOnScroll = () => {
      rafId = 0;
      const y = window.scrollY;
      const progress = Math.min(Math.max(y / 160, 0), 1);

      if (headerRef.current) {
        const el = headerRef.current;
        el.style.backgroundColor = `rgba(255, 255, 255, ${(progress * 0.85).toFixed(3)})`;
        const blurValue = `blur(${(progress * 12).toFixed(1)}px)`;
        el.style.backdropFilter = blurValue;
        el.style.setProperty("-webkit-backdrop-filter", blurValue);
        el.style.borderBottomColor = `rgba(226, 232, 240, ${(progress * 0.9).toFixed(3)})`;
        el.style.boxShadow =
          progress > 0.1
            ? `0 4px 16px rgba(15, 23, 42, ${(progress * 0.08).toFixed(3)})`
            : "none";
      }

      const nextScrolled = progress >= 0.45;
      setScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled));

      const contactEl = document.getElementById("contact");
      const contactVisible = Boolean(
        contactEl &&
          contactEl.getBoundingClientRect().top <= window.innerHeight * 0.8
      );
      setInContact((prev) => (prev === contactVisible ? prev : contactVisible));

      if (y < 40 || contactVisible) {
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
      ref={headerRef}
      className="fixed top-0 left-0 right-0 z-50 w-full border-b border-transparent transition-colors duration-200"
    >
      <div className="mx-auto flex h-18 max-w-[1480px] items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <a
          href="#hero"
          className={`text-xl font-extrabold tracking-tight uppercase transition-colors focus:outline-none ${
            scrolled ? "text-black" : "text-white drop-shadow-sm"
          }`}
        >
          VIDHAI EXIM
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
                  inContact
                    ? "text-slate-700"
                    : isActive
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
            href="#contact-form"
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
              href="#contact-form"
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
