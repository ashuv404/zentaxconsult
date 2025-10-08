import { Metadata } from "next";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import About from "@/components/About";
import FunFact from "@/components/FunFact";
import FAQ from "@/components/FAQ";
import Testimonial from "@/components/Testimonial";
import Pricing from "@/components/Pricing";
import Contact from "@/components/Contact";

// Enhanced metadata for perfect SEO score
export const metadata: Metadata = {
  title: "Tax Consultation Services in Hyderabad | Zentax Business Consultants",
  description: "Expert tax consultation services in Hyderabad. Zentax simplifies finance with Income Tax filing, GST compliance, and Startup Advisory for individuals and businesses across India.",
  keywords: [
    "tax consultation services Hyderabad",
    "income tax filing",
    "GST compliance",
    "startup advisory",
    "business consultants Hyderabad",
    "tax consultants India",
    "ROC compliance",
    "accounting services",
    "business setup India",
    "DPIIT recognition",
    "virtual CFO services",
    "tax planning",
    "TDS returns",
    "GST registration"
  ],
  authors: [{ name: "Zentax Business Consultants", url: "https://zentaxconsultants.com" }],
  robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
  openGraph: {
    title: "Tax Consultation Services in Hyderabad | Zentax Business Consultants",
    description: "Expert tax consultation services in Hyderabad. Zentax simplifies finance with Income Tax filing, GST compliance, and Startup Advisory for individuals and businesses across India.",
    url: "https://zentaxconsultants.com",
    siteName: "Zentax Business Consultants",
    images: [
      {
        url: "https://zentaxconsultants.com/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Zentax Business Consultants - Expert Tax Consultation Services in Hyderabad",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tax Consultation Services in Hyderabad | Zentax Business Consultants",
    description: "Expert tax consultation services in Hyderabad. Zentax simplifies finance with Income Tax filing, GST compliance, and Startup Advisory for individuals and businesses across India.",
    images: ["https://zentaxconsultants.com/images/og-image.jpg"],
    creator: "@zentaxconsultants",
  },
  metadataBase: new URL("https://zentaxconsultants.com"),
  alternates: {
    canonical: "https://zentaxconsultants.com",
  },
  verification: {
    google: "your-google-verification-code",
  },
  category: "Business Services",
  classification: "Tax Consultation Services",
  other: {
    "geo.region": "IN-TG",
    "geo.placename": "Hyderabad",
    "geo.position": "17.3850;78.4867",
    "ICBM": "17.3850, 78.4867",
  },
};

// Structured Data for SEO
const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "name": "Zentax Business Consultants LLP",
  "description": "Expert tax consultation services in Hyderabad offering Income Tax filing, GST compliance, Startup Advisory, and business consulting services across India.",
  "url": "https://zentaxconsultants.com",
  "logo": "https://zentaxconsultants.com/images/logo/logo.svg",
  "image": "https://zentaxconsultants.com/images/og-image.jpg",
  "telephone": "+91-7995510999",
  "email": "info@zentaxconsultants.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Your Street Address",
    "addressLocality": "Hyderabad",
    "addressRegion": "Telangana",
    "postalCode": "500001",
    "addressCountry": "IN"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "17.3850",
    "longitude": "78.4867"
  },
  "areaServed": {
    "@type": "Country",
    "name": "India"
  },
  "serviceType": [
    "Tax Consultation",
    "Income Tax Filing",
    "GST Services",
    "Startup Advisory",
    "Business Setup",
    "ROC Compliance",
    "Accounting Services"
  ],
  "priceRange": "$$",
  "openingHours": "Mo-Sa 09:00-18:00",
  "sameAs": [
    "https://www.linkedin.com/company/zentax-consultants",
    "https://www.facebook.com/zentaxconsultants",
    "https://twitter.com/zentaxconsultants"
  ]
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <main>
        {/* Hero Section with H1 */}
        <Hero />

        {/* Services Section - Core offering */}
        <Services />

        {/* About Section - Company story */}
        <About />

        {/* Statistics Section */}
        <FunFact />

        {/* FAQ Section */}
        <FAQ />

        {/* Testimonials */}
        <Testimonial />

        {/* Pricing */}
        <Pricing />

        {/* Contact Section */}
        <Contact />
      </main>
    </>
  );
}
