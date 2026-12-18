import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://vidhaiexim.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title:
    "Vidhai EXIM Consulting LLP | Experienced EXIM Management in Chennai, India",
  description:
    "Get experienced senior EXIM leadership to plan, review and guide your import-export operations on a fixed monthly fee, working alongside your existing team and CHA. 24+ years of experience in EXIM, Logistics & Supply Chain.",
  keywords: [
    "Vidhai EXIM Consulting LLP",
    "EXIM management",
    "EXIM consultant Chennai",
    "import export advisory India",
    "DGFT compliance",
    "HSN classification review",
    "MOOWR IGCR",
    "AEO certification",
    "part-time EXIM manager",
    "EXIM health check",
  ],
  authors: [{ name: "Vidhai Exim Consulting LLP" }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Vidhai EXIM Consulting LLP",
    title: "Vidhai EXIM Consulting LLP | Experienced EXIM Management",
    description:
      "Senior EXIM leadership to plan, review and guide your import-export operations on a fixed monthly fee, alongside your existing team and CHA.",
    images: [
      {
        url: "/images/hero-bg.jpg",
        width: 1376,
        height: 768,
        alt: "Vidhai EXIM Consulting LLP — Experienced EXIM Management for Importers and Exporters",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vidhai EXIM Consulting LLP | Experienced EXIM Management",
    description:
      "Senior EXIM leadership to plan, review and guide your import-export operations on a fixed monthly fee.",
    images: ["/images/hero-bg.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${siteUrl}/#organization`,
      name: "Vidhai Exim Consulting LLP",
      url: siteUrl,
      email: "info@vidhaiexim.com",
      sameAs: ["https://www.linkedin.com/in/shanmugam-exim"],
      description:
        "Vidhai provides experienced senior EXIM management, advisory, reviews and guidance for importers and exporters on a fixed monthly fee, working alongside your existing team and CHA.",
      founder: {
        "@type": "Person",
        name: "S. Shanmugam",
      },
      address: {
        "@type": "PostalAddress",
        streetAddress:
          "Sree Narayana Complex, 29, Velachery Main Rd, Spic Nagar, Sarathy Nagar, Velachery",
        addressLocality: "Chennai",
        addressRegion: "Tamil Nadu",
        postalCode: "600042",
        addressCountry: "IN",
      },
      areaServed: {
        "@type": "Country",
        name: "India",
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "EXIM Management Services",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "2-Week EXIM Health Check",
              description:
                "Independent assessment of existing EXIM operations, 5–10 recent shipment files, HSN codes, CHA bills, freight invoices, and DGFT schemes.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Monthly EXIM Guidance & Review",
              description:
                "Weekly shipping document and LC reviews, senior guidance for customs, HSN, and DGFT queries, and periodic CHA and freight bill reviews.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Part-Time Senior EXIM Management",
              description:
                "Senior EXIM leadership to establish, manage, and strengthen your EXIM function without hiring a full-time senior manager.",
            },
          },
        ],
      },
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Vidhai EXIM Consulting LLP",
      publisher: {
        "@id": `${siteUrl}/#organization`,
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${siteUrl}/#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "Do I need to hire a full-time EXIM manager?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Not necessarily. If your business needs experienced senior EXIM leadership but does not require a full-time senior manager, Vidhai can provide support on a fixed monthly fee. If your business does not have a dedicated EXIM team, we can also help establish a structured EXIM function.",
          },
        },
        {
          "@type": "Question",
          name: "What is the minimum commitment?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The minimum engagement period depends on the nature of your requirements and the level of support needed. We will discuss your business needs and agree on a suitable engagement period before starting our services.",
          },
        },
        {
          "@type": "Question",
          name: "How is the monthly fee decided?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Our monthly fee is based on your business requirements, the volume and complexity of EXIM operations, the level of management support required and the agreed scope of services. We follow a fixed monthly fee structure with complete clarity on the services included.",
          },
        },
        {
          "@type": "Question",
          name: "Do you handle customs clearance or freight forwarding?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. Vidhai provides EXIM management, advisory, supervision and review services. Customs clearance and freight forwarding continue to be handled by your existing Customs House Agent (CHA) and freight forwarders. We work alongside them to improve coordination, compliance and operational efficiency.",
          },
        },
        {
          "@type": "Question",
          name: "Can my current team carry on as they are?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Absolutely. Your existing EXIM staff, accounts team, CHA and freight forwarders can continue their daily responsibilities. We provide experienced senior-level guidance, supervision and periodic reviews without disrupting your existing working arrangements.",
          },
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <head>
        <link
          rel="preload"
          as="image"
          href="/images/hero-bg.jpg"
          fetchPriority="high"
        />
        <link rel="preconnect" href="https://calendly.com" />
      </head>
      <body className="min-h-screen bg-white font-sans text-slate-900 antialiased selection:bg-[#72B840]/20 selection:text-[#2A3E72]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
      </body>
    </html>
  );
}
