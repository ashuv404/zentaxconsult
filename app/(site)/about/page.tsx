import React from "react";
import About from "@/components/About";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us - Zentax Business Consultants | Trusted Tax & Business Experts",
  description: "Learn about Zentax Business Consultants LLP - your trusted partner for tax consultancy services. Over 200 businesses trust our expertise in income tax, GST, and business advisory services in Hyderabad, India.",
  keywords: "about zentax consultants, tax consultancy firm, business consultants hyderabad, tax experts india, professional tax services",
  openGraph: {
    title: "About Us - Zentax Business Consultants",
    description: "Trusted tax & business experts serving over 200 businesses with exceptional consultancy services in Hyderabad, India.",
    type: "website",
    locale: "en_IN",
    siteName: "Zentax Business Consultants",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us - Zentax Business Consultants",
    description: "Trusted tax & business experts serving over 200 businesses with exceptional consultancy services in Hyderabad, India.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "/about",
  },
};

const AboutPage = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Zentax Business Consultants LLP",
    "description": "Trusted tax and business consultancy services in Hyderabad, India. Serving over 200 businesses with expert income tax, GST, and business advisory services.",
    "url": "https://zentaxconsultants.com",
    "logo": "https://zentaxconsultants.com/images/logo/logo.png",
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+91-7995510999",
      "contactType": "customer service",
      "areaServed": "IN",
      "availableLanguage": ["English", "Hindi", "Telugu"]
    },
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Hyderabad",
      "addressRegion": "Telangana",
      "addressCountry": "IN"
    },
    "sameAs": [
      "https://www.linkedin.com/company/zentax-consultants",
      "https://www.facebook.com/zentaxconsultants"
    ],
    "foundingDate": "2019",
    "numberOfEmployees": "10-50",
    "slogan": "Your Trusted Tax & Business Partners",
    "serviceArea": {
      "@type": "Country",
      "name": "India"
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <div className="pb-20 pt-40">
        <About />
      </div>
    </>
  );
};

export default AboutPage;