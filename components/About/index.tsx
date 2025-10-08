"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import SectionHeader from "../Common/SectionHeader";
import { useState, useEffect } from "react";

const About = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <>
      {/* Hero Section */}
      <section className="overflow-hidden pb-10 lg:pb-15 xl:pb-20">
        <div className="mx-auto max-w-c-1235 px-4 md:px-8 xl:px-0">
          <div className="flex items-center gap-8 lg:gap-20">
            <motion.div
              variants={{
                hidden: { opacity: 0, x: -20 },
                visible: { opacity: 1, x: 0 },
              }}
              initial="hidden"
              whileInView="visible"
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="animate_left relative mx-auto aspect-[588/526.5] w-full"
            >
              {/* Replace with professional office/consultation image */}
              <Image
                src="/images/about/modern-office-consultation.jpg"
                alt="Modern office environment at Zentax Consultants showcasing professional tax and business consultation services"
                className="dark:hidden object-cover rounded-lg"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
                quality={90}
              />
              <Image
                src="/images/about/modern-office-consultation-dark.jpg"
                alt="Modern office environment at Zentax Consultants showcasing professional tax and business consultation services"
                className="hidden dark:block object-cover rounded-lg"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
                quality={90}
              />
            </motion.div>

            <motion.div
              variants={{
                hidden: { opacity: 0, x: 20 },
                visible: { opacity: 1, x: 0 },
              }}
              initial="hidden"
              whileInView="visible"
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="animate_right md:w-1/2"
            >
              <span className="font-medium uppercase text-black dark:text-white">
                <span className="mb-4 mr-4 inline-flex rounded-full bg-meta px-4.5 py-1 text-metatitle uppercase text-white">
                  About Us
                </span>
              </span>
              <h2 className="relative mb-6 text-3xl font-bold text-black dark:text-white xl:text-hero">
                Your Trusted
                <span className="relative inline-block before:absolute before:bottom-2.5 before:left-0 before:-z-1 before:h-3 before:w-full before:bg-titlebg2 dark:before:bg-titlebgdark">
                  {" "}
                  Financial
                </span>
                Partner
              </h2>

              <p className="mb-5">
                At Zentax Business Consultants LLP, we've been simplifying complex financial 
                landscapes for businesses across India. With over 200 satisfied clients, 
                we specialize in comprehensive tax consultation, GST compliance, and strategic 
                business advisory services.
              </p>

              <p className="mb-8">
                Our team of certified professionals combines deep industry expertise with 
                cutting-edge technology to deliver personalized solutions that drive your 
                business forward.
              </p>

              <Link
                href="/about"
                className="group mt-7.5 inline-flex items-center gap-2.5 text-black hover:text-primary dark:text-white dark:hover:text-primary"
              >
                <span className="duration-300 group-hover:pr-2">Learn More About Us</span>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M10.4767 6.16664L6.00668 1.69664L7.18501 0.518311L13.6667 6.99998L7.18501 13.4816L6.00668 12.3033L10.4767 7.83331H0.333344V6.16664H10.4767Z"
                    fill="currentColor"
                  />
                </svg>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values Section */}
      <section className="py-20 lg:py-25 xl:py-30">
        <div className="mx-auto max-w-c-1315 px-4 md:px-8 xl:px-0">
          <SectionHeader
            headerInfo={{
              title: "OUR STORY",
              subtitle: "Building Trust Through Excellence",
              description: "Today, we continue to evolve, embracing new technologies and methodologies to serve our clients better nationwide.",
            }}
          />

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-12 lg:grid-cols-3 xl:gap-8">
            {/* Mission */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: -10 },
                visible: { opacity: 1, y: 0 },
              }}
              initial="hidden"
              whileInView="visible"
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="animate_top rounded-lg border border-white bg-white p-6 shadow-solid-3 transition-all hover:shadow-solid-4 dark:border-strokedark dark:bg-blacksection dark:hover:bg-hoverdark xl:p-8"
            >
              <div className="relative flex h-16 w-16 items-center justify-center rounded-[4px] bg-primary" aria-label="Mission icon">
                <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M18 2L22.09 13.26L34 13.26L24.95 20.24L29.04 31.5L18 24.52L6.96 31.5L11.05 20.24L2 13.26L13.91 13.26L18 2Z" fill="white"/>
                </svg>
              </div>
              <h3 className="mb-5 mt-7.5 text-xl font-semibold text-black dark:text-white xl:text-itemtitle">
                Our Mission
              </h3>
              <p>To empower businesses with expert financial guidance, ensuring compliance and fostering growth through innovative solutions.</p>
            </motion.div>

            {/* Vision */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: -10 },
                visible: { opacity: 1, y: 0 },
              }}
              initial="hidden"
              whileInView="visible"
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="animate_top rounded-lg border border-white bg-white p-6 shadow-solid-3 transition-all hover:shadow-solid-4 dark:border-strokedark dark:bg-blacksection dark:hover:bg-hoverdark xl:p-8"
            >
              <div className="relative flex h-16 w-16 items-center justify-center rounded-[4px] bg-primary" aria-label="Vision icon">
                <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M18 7C10.5 7 4.5 13 4.5 18S10.5 29 18 29 31.5 23 31.5 18 25.5 7 18 7ZM18 25C13.5 25 9.5 21 9.5 18S13.5 11 18 11 26.5 15 26.5 18 22.5 25 18 25ZM18 14C16 14 14.5 15.5 14.5 18S16 22 18 22 21.5 20.5 21.5 18 20 14 18 14Z" fill="white"/>
                </svg>
              </div>
              <h3 className="mb-5 mt-7.5 text-xl font-semibold text-black dark:text-white xl:text-itemtitle">
                Our Vision
              </h3>
              <p>To be India's most trusted financial consultancy, known for excellence, integrity, and transformative business solutions.</p>
            </motion.div>

            {/* Values */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: -10 },
                visible: { opacity: 1, y: 0 },
              }}
              initial="hidden"
              whileInView="visible"
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="animate_top rounded-lg border border-white bg-white p-6 shadow-solid-3 transition-all hover:shadow-solid-4 dark:border-strokedark dark:bg-blacksection dark:hover:bg-hoverdark xl:p-8"
            >
              <div className="relative flex h-16 w-16 items-center justify-center rounded-[4px] bg-primary" aria-label="Values icon">
                <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M18 2L6 8V18C6 26 12 32 18 34C24 32 30 26 30 18V8L18 2ZM16 24L10 18L12.5 15.5L16 19L23.5 11.5L26 14L16 24Z" fill="white"/>
                </svg>
              </div>
              <h3 className="mb-5 mt-7.5 text-xl font-semibold text-black dark:text-white xl:text-itemtitle">
                Our Values
              </h3>
              <p>Integrity, transparency, and client-centricity guide every decision we make, ensuring lasting partnerships built on trust.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Professional Team Section */}
      <section className="py-20 lg:py-25 xl:py-30">
        <div className="mx-auto max-w-c-1315 px-4 md:px-8 xl:px-0">
          <div className="flex items-center gap-8 lg:gap-32.5">
            <motion.div
              variants={{
                hidden: { opacity: 0, x: -20 },
                visible: { opacity: 1, x: 0 },
              }}
              initial="hidden"
              whileInView="visible"
              transition={{ duration: 1, delay: 0.1 }}
              viewport={{ once: true }}
              className="animate_left md:w-1/2"
            >
              <h2 className="relative mb-6 text-3xl font-bold text-black dark:text-white xl:text-hero">
                Expert Team
                <span className="relative inline-block before:absolute before:bottom-2.5 before:left-0 before:-z-1 before:h-3 before:w-full before:bg-titlebg2 dark:before:bg-titlebgdark">
                  {" "}
                  Delivering
                </span>
                Results
              </h2>
              <p className="mb-5">
                Our certified professionals bring years of experience in taxation, 
                compliance, and business strategy. We stay updated with the latest 
                regulatory changes to provide you with accurate, timely advice.
              </p>
              <p>
                From startups to established enterprises, we've helped businesses 
                navigate complex financial challenges and achieve sustainable growth.
              </p>
            </motion.div>

            <motion.div
              variants={{
                hidden: { opacity: 0, x: 20 },
                visible: { opacity: 1, x: 0 },
              }}
              initial="hidden"
              whileInView="visible"
              transition={{ duration: 1, delay: 0.1 }}
              viewport={{ once: true }}
              className="animate_right relative mx-auto aspect-[588/526.5] w-full md:w-1/2"
            >
              {/* Replace with professional team image */}
              <Image
                src="/images/about/professional-team-meeting.jpg"
                alt="Professional team at Zentax Consultants collaborating on client solutions and business strategies"
                className="dark:hidden object-cover rounded-lg"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                loading="lazy"
                quality={90}
              />
              <Image
                src="/images/about/professional-team-meeting-dark.jpg"
                alt="Professional team at Zentax Consultants collaborating on client solutions and business strategies"
                className="hidden dark:block object-cover rounded-lg"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                loading="lazy"
                quality={90}
              />
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
