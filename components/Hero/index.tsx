"use client";

import Image from "next/image";
import { useState, useEffect, useMemo, useCallback, memo } from "react";
import Link from "next/link";

// Memoized typing animation component for better performance
const TypingAnimation = memo(({ cities }: { cities: string[] }) => {
  const [currentCityIndex, setCurrentCityIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    const currentCity = cities[currentCityIndex];
    let timeoutId: NodeJS.Timeout;

    if (isTyping) {
      if (displayedText.length < currentCity.length) {
        timeoutId = setTimeout(() => {
          setDisplayedText(currentCity.slice(0, displayedText.length + 1));
        }, 100);
      } else {
        timeoutId = setTimeout(() => {
          setIsTyping(false);
        }, 2000);
      }
    } else {
      if (displayedText.length > 0) {
        timeoutId = setTimeout(() => {
          setDisplayedText(displayedText.slice(0, -1));
        }, 50);
      } else {
        setCurrentCityIndex((prev) => (prev + 1) % cities.length);
        setIsTyping(true);
      }
    }

    return () => clearTimeout(timeoutId);
  }, [displayedText, isTyping, currentCityIndex, cities]);

  return (
    <span className="text-primary">
      {displayedText}
      <span className="animate-pulse">|</span>
    </span>
  );
});

TypingAnimation.displayName = 'TypingAnimation';

// Memoized feature item component
const FeatureItem = memo(({ icon, text }: { icon: React.ReactNode; text: string }) => (
  <div className="flex items-center gap-2">
    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
      {icon}
    </div>
    <span className="text-sm font-medium text-black dark:text-white">{text}</span>
  </div>
));

FeatureItem.displayName = 'FeatureItem';

const Hero = () => {
  const [email, setEmail] = useState("");

  // Memoize cities array to prevent unnecessary re-renders
  const cities = useMemo(() => [
    "Hyderabad",
    "Bangalore", 
    "Mumbai",
    "Ranchi",
    "Bhopal",
    "Delhi",
    "Lucknow",
    "Jaipur",
    "Raipur",
    "Pune"
  ], []);

  // Memoize icons to prevent re-creation
  const icons = useMemo(() => ({
    check: (
      <svg className="h-4 w-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    location: (
      <svg className="h-4 w-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    support: (
      <svg className="h-4 w-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064" />
      </svg>
    )
  }), []);

  const handleEmailChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
  }, []);

  return (
    <section className="overflow-hidden pb-20 pt-35 md:pt-40 xl:pb-25 xl:pt-46">
      <div className="mx-auto max-w-c-1390 px-4 md:px-8 2xl:px-0">
        <div className="flex lg:items-center lg:gap-8 xl:gap-32.5">
          {/* ========== CONTENT SECTION ========== */}
          <div className="md:w-1/2">
            <h1 className="mb-5 pr-16 text-3xl font-bold text-black dark:text-white xl:text-hero">
              Expert Tax Consultation Services in{" "}
              <TypingAnimation cities={cities} />
            </h1>
            
            <p className="mb-7.5 text-lg leading-relaxed text-black dark:text-white">
              Zentax simplifies finance with expert Income Tax filing, GST compliance, and Startup Advisory. 
              Trusted by 200+ businesses across India for comprehensive tax and business solutions.
            </p>

            {/* CTA Buttons */}
            <div className="mb-7.5 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/contact"
                className="flex items-center justify-center rounded-full bg-primary px-7.5 py-2.5 text-white duration-300 ease-in-out hover:bg-primaryho"
              >
                Get Free Consultation
              </Link>
              <Link
                href="/services"
                className="flex rounded-full border border-stroke px-7.5 py-2.5 text-black duration-300 ease-in-out hover:border-primary hover:text-primary dark:border-strokedark dark:text-white dark:hover:border-primary dark:hover:text-primary"
              >
                Our Services
              </Link>
            </div>

            <p className="mt-5 text-sm text-gray-600 dark:text-gray-400">
              ✓ Expert-led tax consultation services tailored for Income Tax filing, GST compliance, and sustainable business growth across India.
            </p>

            {/* Key Features */}
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <FeatureItem icon={icons.check} text="200+ Businesses Served" />
              <FeatureItem icon={icons.location} text="Pan-India Services" />
              <FeatureItem icon={icons.support} text="24/7 Support" />
            </div>
          </div>

          {/* ========== IMAGE SECTION ========== */}
          <div className="animate_right hidden md:w-1/2 lg:block">
            <div className="relative 2xl:-mr-7.5">
              {/* Optimized Decorative Shapes - using CSS instead of images where possible */}
              <div 
                className="absolute -left-11.5 top-0 h-[246px] w-[46px] bg-gradient-to-b from-primary/20 to-transparent rounded-full"
                aria-hidden="true"
              />
              
              {/* Keep only essential decorative SVGs */}
              <Image
                src="/images/shape/shape-02.svg"
                alt=""
                width={37}
                height={37}
                className="absolute bottom-0 right-0 z-10"
                aria-hidden="true"
                loading="lazy"
              />

              {/* Main Hero Image - Optimized */}
              <div className="relative aspect-[700/444] w-full">
                <Image
                  className="shadow-solid-l dark:hidden object-contain"
                  src="/images/new/Woman Calculating Tax on Laptop.svg"
                  alt="Zentax Business Consultants team providing expert tax consultation services across India"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 40vw"
                  quality={90}
                  placeholder="blur"
                  blurDataURL="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNzAwIiBoZWlnaHQ9IjQ0NCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjNmNGY2Ii8+PC9zdmc+"
                />
                <Image
                  className="hidden shadow-solid-l dark:block object-contain"
                  src="/images/new/people-filling-tax-forms-and-calculating-taxes.svg"
                  alt="Zentax Business Consultants team providing expert tax consultation services across India"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 40vw"
                  quality={90}
                  placeholder="blur"
                  blurDataURL="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNzAwIiBoZWlnaHQ9IjQ0NCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjNmNGY2Ii8+PC9zdmc+"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default memo(Hero);
