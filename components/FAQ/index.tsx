"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState, useEffect } from "react";
import FAQItem from "./FAQItem";
import faqData from "./faqData";
import Head from "next/head";

const FAQ = () => {
  const [activeFaq, setActiveFaq] = useState(1);

  const handleFaqToggle = (id: number) => {
    setActiveFaq((prev) => (prev === id ? 0 : id));
  };

  // Generate FAQ structured data (JSON-LD)
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqData.map((faq) => ({
      "@type": "Question",
      "name": faq.quest,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.ans,
      },
    })),
  };

  return (
    <>
      <Head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      </Head>

      <section
        id="faqs"
        aria-labelledby="faq-heading"
        className="overflow-hidden pb-20 lg:pb-25 xl:pb-30"
      >
        <div className="relative mx-auto max-w-c-1235 px-4 md:px-8 xl:px-0">
          {/* Dotted Shape Background */}
          <div className="absolute -bottom-16 -z-1 h-full w-full pointer-events-none">
            <Image
              fill
              src="/images/shape/shape-dotted-light.svg"
              alt=""
              className="dark:hidden"
            />
            <Image
              fill
              src="/images/shape/shape-dotted-light.svg"
              alt=""
              className="hidden dark:block"
            />
          </div>

          <div className="flex flex-wrap gap-8 md:flex-nowrap md:items-center xl:gap-32.5">
            {/* Text Column */}
            <motion.div
              variants={{
                hidden: { opacity: 0, x: -20 },
                visible: { opacity: 1, x: 0 },
              }}
              initial="hidden"
              whileInView="visible"
              transition={{ duration: 1, delay: 0.1 }}
              viewport={{ once: true }}
              className="animate_left md:w-2/5 lg:w-1/2"
            >
              <span className="font-medium uppercase text-black dark:text-white">
                Our FAQs
              </span>

              <h2
                id="faq-heading"
                className="relative mb-6 text-3xl font-bold text-black dark:text-white xl:text-hero"
              >
                Frequently Asked{" "}
                <span className="relative inline-block before:absolute before:bottom-2.5 before:left-0 before:-z-1 before:h-3 before:w-full before:bg-titlebg2 dark:before:bg-titlebgdark">
                  Questions
                </span>
              </h2>

              <a
                href="#contact"
                className="group mt-7.5 inline-flex items-center gap-2.5 text-black hover:text-primary dark:text-white dark:hover:text-primary"
              >
                <span className="duration-300 group-hover:pr-2">
                  Need more help?
                </span>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M10.4767 6.16701L6.00668 1.69701L7.18501 0.518677L13.6667 7.00034L7.18501 13.482L6.00668 12.3037L10.4767 7.83368H0.333344V6.16701H10.4767Z"
                    fill="currentColor"
                  />
                </svg>
              </a>
            </motion.div>

            {/* FAQ Accordion Column */}
            <motion.div
              variants={{
                hidden: { opacity: 0, x: 20 },
                visible: { opacity: 1, x: 0 },
              }}
              initial="hidden"
              whileInView="visible"
              transition={{ duration: 1, delay: 0.1 }}
              viewport={{ once: true }}
              className="animate_right md:w-3/5 lg:w-1/2"
            >
              <div
                className="rounded-lg bg-white shadow-solid-8 dark:border dark:border-strokedark dark:bg-blacksection"
                role="list"
                aria-labelledby="faq-heading"
              >
                {faqData.map((faq, key) => (
                  <FAQItem
                    key={key}
                    faqData={{
                      ...faq,
                      activeFaq,
                      handleFaqToggle,
                    }}
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};

export default FAQ;
