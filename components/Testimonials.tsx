"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";

const testimonials = [
  {
    quote:
      '"I had a very positive experience with VIDHAI EXIM CONSULTING LLP, led by Mr. S. Shanmugam. I was facing an issue with a product import, and his clear, practical guidance helped me resolve it. What stood out to me was his in-depth knowledge of import and export matters and the courteous, ethical way he conducts his work. He took the time to understand my situation and guided me through the next steps. I would confidently recommend him and his team to anyone looking for professional import and export guidance."',
    client: "MH SCIENTIFICS",
    location: "Tirupati",
  },
  {
    quote:
      '"Thank you. Shanmugam of Vidhai Exim for giving very useful consultancy for cost-saving import of industrial energy systems. Best wishes to you & team."',
    client: "MY GREEN ENERGY",
    location: "Chennai",
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const orderedTestimonials = [
    testimonials[activeIndex],
    testimonials[(activeIndex + 1) % testimonials.length],
  ];

  return (
    <section
      id="testimonials"
      className="flex min-h-svh flex-col justify-center bg-[#2A3E72] pt-24 pb-16 text-white"
    >
      <div className="mx-auto w-full max-w-[1480px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end"
        >
          <h2 className="max-w-2xl text-4xl font-extrabold uppercase leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.25rem]">
            Trusted Guidance. Real Experiences.
          </h2>

          {/* Navigation Arrows */}
          <div className="flex items-center gap-2 self-start sm:self-auto">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="flex h-11 w-11 items-center justify-center rounded-none border border-white/30 bg-transparent text-white transition-colors hover:bg-white hover:text-[#2A3E72] focus:outline-none focus:ring-2 focus:ring-[#72B840]"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="flex h-11 w-11 items-center justify-center rounded-none bg-[#72B840] text-white transition-colors hover:bg-[#5FA031] focus:outline-none focus:ring-2 focus:ring-[#72B840]"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {orderedTestimonials.map((item) => (
            <motion.blockquote
              key={item.client}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col justify-between rounded-none bg-white p-7 text-slate-800 shadow-lg sm:p-9"
            >
              <div>
                <Quote className="h-7 w-7 text-[#72B840]" aria-hidden="true" />
                <p className="mt-5 text-base font-medium leading-relaxed text-slate-700 sm:text-lg">
                  {item.quote}
                </p>
              </div>

              <footer className="mt-8 border-t border-slate-200 pt-5">
                <p className="text-sm font-bold uppercase tracking-wider text-[#2A3E72]">
                  {item.client}
                </p>
                <p className="mt-0.5 text-xs font-medium text-slate-500">
                  {item.location}
                </p>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
