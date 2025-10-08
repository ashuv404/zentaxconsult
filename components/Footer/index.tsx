"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { useState, useEffect } from "react";

const Footer = () => {
  const [currentYear, setCurrentYear] = useState(2024); // Default fallback

  useEffect(() => {
    // Set the current year on client side only
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <>
      <footer className="border-t border-stroke bg-white dark:border-strokedark dark:bg-blacksection">
        <div className="mx-auto max-w-c-1390 px-4 md:px-8 2xl:px-0">
          {/* <!-- Footer Top --> */}
          <div className="py-20 lg:py-25">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-12">
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: -20 },
                  visible: { opacity: 1, y: 0 },
                }}
                initial="hidden"
                whileInView="visible"
                transition={{ duration: 1, delay: 0.5 }}
                viewport={{ once: true }}
                className="animate_top"
              >
                <a href="index.html" className="relative">
                  <Image
                    width={110}
                    height={80}
                    src="/images/logo/logo-light.svg"
                    alt="Logo"
                    className="dark:hidden"
                  />
                  <Image
                    width={110}
                    height={80}
                    src="/images/logo/logo-dark.svg"
                    alt="Logo"
                    className="hidden dark:block"
                  />
                </a>

                <p className="mb-10 mt-5">
                  Your trusted partner for comprehensive business consulting, tax advisory, and compliance solutions.
                </p>

                <div className="flex items-center gap-5">
                  <a
                    href="#"
                    className="hover:text-primary"
                    aria-label="social icon"
                  >
                    <svg
                      className="fill-[#D1D8E0] hover:fill-primary"
                      width="20"
                      height="20"
                      viewBox="0 0 20 20"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <g clipPath="url(#clip0_48_1499)">
                        <path
                          d="M20 10.0391C20 4.47656 15.5234 0 10.0391 0C4.47656 0 0 4.47656 0 10.0391C0 15.0469 3.63281 19.1797 8.39844 19.9688V12.9297H5.85938V10.0391H8.39844V7.82812C8.39844 5.33594 9.84375 3.98438 12.1484 3.98438C13.2578 3.98438 14.4141 4.17969 14.4141 4.17969V6.64062H13.1406C11.8906 6.64062 11.5234 7.40625 11.5234 8.19531V10.0391H14.2969L13.8828 12.9297H11.5234V19.9688C16.2891 19.1797 20 15.0469 20 10.0391Z"
                          fill=""
                        />
                      </g>
                      <defs>
                        <clipPath id="clip0_48_1499">
                          <rect width="20" height="20" fill="white" />
                        </clipPath>
                      </defs>
                    </svg>
                  </a>

                  <a
                    href="#"
                    className="hover:text-primary"
                    aria-label="social icon"
                  >
                    <svg
                      className="fill-[#D1D8E0] hover:fill-primary"
                      width="20"
                      height="20"
                      viewBox="0 0 20 20"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <g clipPath="url(#clip0_48_1505)">
                        <path
                          d="M6.2918 18.1251C13.8371 18.1251 17.9652 11.8724 17.9652 6.45167C17.9652 6.27589 17.9613 6.0962 17.9535 5.92042C18.7566 5.33967 19.4496 4.62033 20 3.79605C19.2521 4.12846 18.458 4.34608 17.6449 4.44342C18.5011 3.92829 19.1421 3.12187 19.4492 2.17159C18.6438 2.64892 17.763 2.98635 16.8445 3.16718C16.2257 2.50296 15.4075 2.07357 14.5164 1.9285C13.6253 1.78344 12.711 1.93718 11.9148 2.36979C11.1186 2.8024 10.4848 3.49477 10.1115 4.32617C9.73825 5.15757 9.64619 6.08675 9.84847 6.97605C8.21874 6.89013 6.62328 6.48213 5.16665 5.78024C3.71002 5.07834 2.42474 4.09227 1.39414 2.88245C0.870333 3.75608 0.710047 4.78848 0.945859 5.76948C1.18167 6.75047 1.79589 7.60568 2.66367 8.16308C2.01219 8.14358 1.37498 7.96958 0.804688 7.65605V7.70605C0.804104 8.66939 1.13175 9.60348 1.73192 10.3657C2.3321 11.1279 3.16777 11.6681 4.10586 11.8993C3.50414 12.0999 2.86384 12.1224 2.25234 11.9651C2.50991 12.7863 3.02529 13.5056 3.72918 14.0157C4.43307 14.5258 5.27762 14.8031 6.14805 14.8118C4.78349 15.8761 3.06716 16.4456 1.30469 16.4429C1.00234 16.4429 0.700781 16.4249 0.402344 16.3889C2.18784 17.5142 4.23582 18.1263 6.2918 18.1251Z"
                          fill=""
                        />
                      </g>
                      <defs>
                        <clipPath id="clip0_48_1505">
                          <rect width="20" height="20" fill="white" />
                        </clipPath>
                      </defs>
                    </svg>
                  </a>

                  <a
                    href="#"
                    className="hover:text-primary"
                    aria-label="social icon"
                  >
                    <svg
                      className="fill-[#D1D8E0] hover:fill-primary"
                      width="20"
                      height="20"
                      viewBox="0 0 20 20"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <g clipPath="url(#clip0_48_1511)">
                        <path
                          d="M18.5195 0H1.47656C0.660156 0 0 0.645312 0 1.44531V18.5547C0 19.3398 0.660156 20 1.47656 20H18.5195C19.3359 20 20 19.3398 20 18.5547V1.44531C20 0.645312 19.3359 0 18.5195 0ZM5.93359 17.043H2.96484V7.49609H5.93359V17.043ZM4.44922 6.19531C3.49609 6.19531 2.72656 5.42578 2.72656 4.47656C2.72656 3.52734 3.49609 2.75781 4.44922 2.75781C5.39844 2.75781 6.16797 3.52734 6.16797 4.47656C6.16797 5.42578 5.39844 6.19531 4.44922 6.19531ZM17.043 17.043H14.0781V12.4023C14.0781 11.2969 14.0586 9.87109 12.5352 9.87109C10.9922 9.87109 10.7578 11.0781 10.7578 12.3203V17.043H7.79297V7.49609H10.6406V8.80078H10.6797C11.0742 8.05078 12.043 7.25781 13.4844 7.25781C16.4883 7.25781 17.043 9.23438 17.043 11.8047V17.043Z"
                          fill=""
                        />
                      </g>
                      <defs>
                        <clipPath id="clip0_48_1511">
                          <rect width="20" height="20" fill="white" />
                        </clipPath>
                      </defs>
                    </svg>
                  </a>
                </div>
              </motion.div>

              {/* Services → Our Services */}
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: -20 },
                  visible: { opacity: 1, y: 0 },
                }}
                initial="hidden"
                whileInView="visible"
                transition={{ duration: 1, delay: 0.1 }}
                viewport={{ once: true }}
                className="animate_top"
              >
                <h4 className="mb-9 text-itemtitle2 font-medium text-black dark:text-white">
                  Our Services
                </h4>

                <ul>
                  <li>
                    <a href="#" className="mb-3 inline-block hover:text-primary">Tax Planning & Advisory</a>
                  </li>
                  <li>
                    <a href="#" className="mb-3 inline-block hover:text-primary">GST Registration & Filing</a>
                  </li>
                  <li>
                    <a href="#" className="mb-3 inline-block hover:text-primary">Company Registration</a>
                  </li>
                  <li>
                    <a href="#" className="mb-3 inline-block hover:text-primary">Annual Compliance</a>
                  </li>
                  <li>
                    <a href="#" className="mb-3 inline-block hover:text-primary">ROC Compliance</a>
                  </li>
                </ul>
              </motion.div>

              {/* Support → Useful Links */}
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: -20 },
                  visible: { opacity: 1, y: 0 },
                }}
                initial="hidden"
                whileInView="visible"
                transition={{ duration: 1, delay: 0.1 }}
                viewport={{ once: true }}
                className="animate_top"
              >
                <h4 className="mb-9 text-itemtitle2 font-medium text-black dark:text-white">
                  Useful Links
                </h4>

                <ul>
                  <li>
                    <a href="#" className="mb-3 inline-block hover:text-primary">MCA Portal</a>
                  </li>
                  <li>
                    <a href="#" className="mb-3 inline-block hover:text-primary">Income Tax</a>
                  </li>
                  <li>
                    <a href="#" className="mb-3 inline-block hover:text-primary">GST Portal</a>
                  </li>
                  <li>
                    <a href="#" className="mb-3 inline-block hover:text-primary">TRACES</a>
                  </li>
                </ul>
              </motion.div>

              {/* Newsletter → Contact Info */}
              <motion.div 
                variants={{
                  hidden: { opacity: 0, y: -20 },
                  visible: { opacity: 1, y: 0 },
                }}
                initial="hidden"
                whileInView="visible"
                transition={{ duration: 1, delay: 0.1 }}
                viewport={{ once: true }}
                className="animate_top"
              >
                <h4 className="mb-9 text-itemtitle2 font-medium text-black dark:text-white">
                  Get in Touch
                </h4>
                <p className="mb-4">
                  401, Tanuja Alteeza, Ameenpur, Beerumguda, Hyderabad 502032
                </p>

                <p className="mb-1">
                  <strong>Phone:</strong> <a href="tel:+917995510999" className="hover:text-primary">+91 79955 10999</a>
                </p>
                <p>
                  <strong>Email:</strong> <a href="mailto:ask@zentax.in" className="hover:text-primary">ask@zentax.in</a>
                </p>
              </motion.div>
            </div>
          </div>
          {/* <!-- Footer Top --> */}

          {/* <!-- Footer Bottom --> */}
          <div className="flex flex-col flex-wrap items-center justify-center gap-5 border-t border-stroke py-7 dark:border-strokedark lg:flex-row lg:justify-between lg:gap-10">
            <motion.div
              variants={{
                hidden: { opacity: 0, y: -20 },
                visible: { opacity: 1, y: 0 },
              }}
              initial="hidden"
              whileInView="visible"
              transition={{ duration: 1, delay: 0.1 }}
              viewport={{ once: true }}
              className="animate_top"
            >
              <p suppressHydrationWarning>
                &copy; {currentYear} Zentax Business Consultants LLP. All rights reserved.
              </p>
            </motion.div>

            <motion.div
              variants={{
                hidden: { opacity: 0, y: -20 },
                visible: { opacity: 1, y: 0 },
              }}
              initial="hidden"
              whileInView="visible"
              transition={{ duration: 1, delay: 0.1 }}
              viewport={{ once: true }}
              className="animate_top"
            >
              <ul className="flex items-center gap-8">
                <li>
                  <a href="#" className="hover:text-primary">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary">
                    Terms of Service
                  </a>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
