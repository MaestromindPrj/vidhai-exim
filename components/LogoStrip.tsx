"use client";

import Image from "next/image";

const logos = [
  { id: "l1", src: "/images/logo-1.png", width: 136, height: 81, alt: "Logoipsum" },
  { id: "l2", src: "/images/logo-2.png", width: 135, height: 81, alt: "Logoipsum" },
  { id: "l3", src: "/images/logo-3.png", width: 134, height: 81, alt: "Logoipsum" },
  { id: "l4", src: "/images/logo-1.png", width: 136, height: 81, alt: "Logoipsum" },
  { id: "l5", src: "/images/logo-2.png", width: 135, height: 81, alt: "Logoipsum" },
  { id: "l6", src: "/images/logo-3.png", width: 134, height: 81, alt: "Logoipsum" },
];

const trackLogos = [...logos, ...logos];

export default function LogoStrip() {
  return (
    <section
      aria-label="Client and partner logos"
      className="w-full overflow-hidden bg-[#72B840] py-4"
    >
      <div className="relative flex w-full">
        <div className="animate-logo-marquee flex w-max shrink-0 items-center gap-16 pr-16 sm:gap-24 sm:pr-24">
          {[...trackLogos, ...trackLogos].map((logo, index) => (
            <div key={`${logo.id}-${index}`} className="shrink-0 select-none">
              <Image
                src={logo.src}
                alt={logo.alt}
                width={logo.width}
                height={logo.height}
                unoptimized
                className="h-12 w-auto object-contain sm:h-14"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
