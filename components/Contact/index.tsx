"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import React, { useState, useCallback } from "react";

const Contact = () => {
  /**
   * Source: https://www.joshwcomeau.com/react/the-perils-of-rehydration/
   * Reason: To fix rehydration error
   */
  const [hasMounted, setHasMounted] = React.useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  React.useEffect(() => {
    setHasMounted(true);
  }, []);

  const handleSubmit = useCallback(async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const formData = new FormData(e.currentTarget);
      const data = {
        fullName: formData.get('fullName'),
        email: formData.get('email'),
        service: formData.get('service'),
        phone: formData.get('phone'),
        message: formData.get('message'),
        privacy: formData.get('privacy'),
      };

      // TODO: Replace with actual API endpoint
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        // Reset form
        e.currentTarget.reset();
        // Show success message (you can add toast notification here)
        console.log('Form submitted successfully');
      } else {
        throw new Error('Failed to submit form');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      // Show error message (you can add toast notification here)
    } finally {
      setIsSubmitting(false);
    }
  }, []);

  if (!hasMounted) {
    return null;
  }

  return (
    <>
      {/* <!-- ===== Contact Start ===== --> */}
      <section id="contact" className="px-4 md:px-8 2xl:px-0">
        <div className="relative mx-auto max-w-c-1390 px-4 pt-10 sm:px-7.5 lg:px-15 lg:pt-15 xl:px-20 xl:pt-20">
          <div className="absolute left-0 top-0 -z-1 h-2/3 w-full rounded-lg bg-gradient-to-t from-transparent to-[#dee7ff47] dark:bg-gradient-to-t dark:to-[#252A42]"></div>
          <div className="absolute bottom-[-255px] left-0 -z-1 h-full w-full">
            <Image
              src="/images/shape/shape-dotted-light.svg"
              alt=""
              className="dark:hidden"
              fill
              loading="lazy"
              quality={75}
            />
            <Image
              src="/images/shape/shape-dotted-dark.svg"
              alt=""
              className="hidden dark:block"
              fill
              loading="lazy"
              quality={75}
            />
          </div>

          {/* Header Section */}
          <div className="text-center mb-10 lg:mb-15">
            <motion.h1
              variants={{
                hidden: {
                  opacity: 0,
                  y: -20,
                },
                visible: {
                  opacity: 1,
                  y: 0,
                },
              }}
              initial="hidden"
              whileInView="visible"
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="mb-4 text-2xl font-bold text-black dark:text-white sm:text-3xl md:text-4xl lg:text-4xl xl:text-[45px]"
            >
              Get Expert Tax Consultation
            </motion.h1>
            <motion.p
              variants={{
                hidden: {
                  opacity: 0,
                  y: -20,
                },
                visible: {
                  opacity: 1,
                  y: 0,
                },
              }}
              initial="hidden"
              whileInView="visible"
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="mx-auto max-w-[600px] text-sm sm:text-base text-titlebgdark dark:text-waterloo"
            >
              Ready to simplify your tax compliance? Contact Zentax Business Consultants today for expert guidance on Income Tax, GST, and business advisory services.
            </motion.p>
          </div>

          <div className="flex flex-col gap-8 lg:flex-row lg:gap-12 xl:gap-20">
            <motion.div
              variants={{
                hidden: {
                  opacity: 0,
                  y: -20,
                },
                visible: {
                  opacity: 1,
                  y: 0,
                },
              }}
              initial="hidden"
              whileInView="visible"
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="w-full rounded-lg bg-white p-6 shadow-solid-8 dark:border dark:border-strokedark dark:bg-black lg:w-3/5 xl:p-15"
            >
              <h2 className="mb-8 text-2xl font-semibold text-black dark:text-white lg:mb-15 xl:text-sectiontitle2">
                Send us a message
              </h2>

              <form onSubmit={handleSubmit}>
                <div className="mb-6 flex flex-col gap-6 lg:flex-row lg:gap-8">
                  <input
                    type="text"
                    name="fullName"
                    placeholder="Full name"
                    required
                    className="w-full border-b border-stroke bg-transparent pb-3.5 text-sm focus:border-waterloo focus:placeholder:text-black focus-visible:outline-none dark:border-strokedark dark:focus:border-manatee dark:focus:placeholder:text-white lg:w-1/2"
                  />

                  <input
                    type="email"
                    name="email"
                    placeholder="Email address"
                    required
                    className="w-full border-b border-stroke bg-transparent pb-3.5 text-sm focus:border-waterloo focus:placeholder:text-black focus-visible:outline-none dark:border-strokedark dark:focus:border-manatee dark:focus:placeholder:text-white lg:w-1/2"
                  />
                </div>

                <div className="mb-8 flex flex-col gap-6 lg:flex-row lg:gap-8">
                  <select
                    name="service"
                    required
                    className="w-full border-b border-stroke bg-transparent pb-3.5 text-sm focus:border-waterloo focus:placeholder:text-black focus-visible:outline-none dark:border-strokedark dark:focus:border-manatee dark:focus:placeholder:text-white lg:w-1/2"
                  >
                    <option value="">Select Service</option>
                    <option value="income-tax">Income Tax Services</option>
                    <option value="gst">GST Services</option>
                    <option value="startup-advisory">Startup Advisory</option>
                    <option value="business-setup">Business Setup</option>
                    <option value="roc-compliance">ROC Compliance</option>
                    <option value="accounting">Accounting & Bookkeeping</option>
                    <option value="other">Other</option>
                  </select>

                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone number"
                    required
                    className="w-full border-b border-stroke bg-transparent pb-3.5 text-sm focus:border-waterloo focus:placeholder:text-black focus-visible:outline-none dark:border-strokedark dark:focus:border-manatee dark:focus:placeholder:text-white lg:w-1/2"
                  />
                </div>

                <div className="mb-8 flex">
                  <textarea
                    name="message"
                    placeholder="Tell us about your requirements..."
                    rows={4}
                    required
                    className="w-full border-b border-stroke bg-transparent text-sm focus:border-waterloo focus:placeholder:text-black focus-visible:outline-none dark:border-strokedark dark:focus:border-manatee dark:focus:placeholder:text-white"
                  ></textarea>
                </div>

                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex">
                    <input
                      id="privacy-checkbox"
                      name="privacy"
                      type="checkbox"
                      required
                      className="peer sr-only"
                    />
                    <span className="group mt-2 flex h-5 min-w-[20px] items-center justify-center rounded-sm border border-gray-300 bg-gray-100 text-blue-600 peer-checked:bg-primary dark:border-gray-600 dark:bg-gray-700">
                      <svg
                        className="opacity-0 peer-checked:opacity-100"
                        width="10"
                        height="8"
                        viewBox="0 0 10 8"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          fillRule="evenodd"
                          clipRule="evenodd"
                          d="M9.70704 0.792787C9.89451 0.980314 9.99983 1.23462 9.99983 1.49979C9.99983 1.76495 9.89451 2.01926 9.70704 2.20679L4.70704 7.20679C4.51951 7.39426 4.26521 7.49957 4.00004 7.49957C3.73488 7.49957 3.48057 7.39426 3.29304 7.20679L0.293041 4.20679C0.110883 4.01818 0.0100885 3.76558 0.0123669 3.50339C0.0146453 3.24119 0.119814 2.99038 0.305222 2.80497C0.490631 2.61956 0.741443 2.51439 1.00364 2.51211C1.26584 2.50983 1.51844 2.61063 1.70704 2.79279L4.00004 5.08579L8.29304 0.792787C8.48057 0.605316 8.73488 0.5 9.00004 0.5C9.26521 0.5 9.51951 0.605316 9.70704 0.792787Z"
                          fill="white"
                        />
                      </svg>
                    </span>
                    <label
                      htmlFor="privacy-checkbox"
                      className="flex max-w-[425px] cursor-pointer select-none pl-5 text-sm"
                    >
                      I agree to Zentax Business Consultants' privacy policy and consent to being contacted regarding my inquiry.
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    aria-label="send message"
                    className="inline-flex min-h-[44px] items-center gap-2.5 rounded-full bg-black px-6 py-3 font-medium text-white duration-300 ease-in-out hover:bg-blackho disabled:opacity-50 dark:bg-btndark dark:hover:bg-primary"
                  >
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                    <svg
                      className="fill-white"
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M10.4767 6.16664L6.00668 1.69664L7.18501 0.518311L13.6667 6.99998L7.18501 13.4816L6.00668 12.3033L10.4767 7.83331H0.333344V6.16664H10.4767Z"
                        fill=""
                      />
                    </svg>
                  </button>
                </div>
              </form>
            </motion.div>

            <motion.div
              variants={{
                hidden: {
                  opacity: 0,
                  y: -20,
                },
                visible: {
                  opacity: 1,
                  y: 0,
                },
              }}
              initial="hidden"
              whileInView="visible"
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="w-full lg:w-2/5 lg:pt-15"
            >
              <h2 className="mb-8 text-2xl font-semibold text-black dark:text-white lg:mb-12.5 xl:text-sectiontitle2">
                Contact Information
              </h2>

              <div className="space-y-6 lg:space-y-7.5">
                <div>
                  <h3 className="mb-3 text-lg font-medium text-black dark:text-white">
                    Our Location
                  </h3>
                  <p className="text-sm text-titlebgdark dark:text-waterloo">
                    Hyderabad, Telangana, India<br />
                    <span className="text-xs">Serving clients across India</span>
                  </p>
                </div>

                <div>
                  <h3 className="mb-3 text-lg font-medium text-black dark:text-white">
                    Email Address
                  </h3>
                  <p className="text-sm text-titlebgdark dark:text-waterloo">
                    <a 
                      href="mailto:info@zentaxconsultants.com" 
                      className="hover:text-primary transition-colors duration-300"
                    >
                      info@zentaxconsultants.com
                    </a>
                  </p>
                </div>

                <div>
                  <h3 className="mb-3 text-lg font-medium text-black dark:text-white">
                    Phone Number
                  </h3>
                  <p className="text-sm text-titlebgdark dark:text-waterloo">
                    <a 
                      href="tel:+919876543210" 
                      className="hover:text-primary transition-colors duration-300"
                    >
                      +91 98765 43210
                    </a>
                  </p>
                </div>

                <div>
                  <h3 className="mb-3 text-lg font-medium text-black dark:text-white">
                    Business Hours
                  </h3>
                  <p className="text-xs text-titlebgdark dark:text-waterloo">
                    Monday - Friday: 9:00 AM - 6:00 PM<br />
                    Saturday: 9:00 AM - 2:00 PM<br />
                    Sunday: Closed
                  </p>
                </div>

                <div>
                  <h3 className="mb-3 text-lg font-medium text-black dark:text-white">
                    Quick Response
                  </h3>
                  <p className="text-xs text-titlebgdark dark:text-waterloo">
                    We typically respond to inquiries within 2-4 business hours during working days.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Services Section */}
          <motion.div
            variants={{
              hidden: {
                opacity: 0,
                y: -20,
              },
              visible: {
                opacity: 1,
                y: 0,
              },
            }}
            initial="hidden"
            whileInView="visible"
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="mt-15 rounded-lg bg-white p-6 shadow-solid-8 dark:border dark:border-strokedark dark:bg-black lg:mt-20 xl:p-15"
          >
            <h2 className="mb-8 text-center text-2xl font-semibold text-black dark:text-white lg:mb-10 xl:text-sectiontitle2">
              Our Expert Services
            </h2>
            
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <div className="text-center">
                <h3 className="mb-3 text-base font-semibold text-black dark:text-white lg:text-lg">
                  Income Tax Services
                </h3>
                <p className="text-xs text-titlebgdark dark:text-waterloo lg:text-sm">
                  ITR filing, TDS returns, tax planning, and notice management
                </p>
              </div>
              
              <div className="text-center">
                <h3 className="mb-3 text-base font-semibold text-black dark:text-white lg:text-lg">
                  GST Services
                </h3>
                <p className="text-xs text-titlebgdark dark:text-waterloo lg:text-sm">
                  Registration, return filing, appeals, and compliance reviews
                </p>
              </div>
              
              <div className="text-center">
                <h3 className="mb-3 text-base font-semibold text-black dark:text-white lg:text-lg">
                  Startup Advisory
                </h3>
                <p className="text-xs text-titlebgdark dark:text-waterloo lg:text-sm">
                  Company registration, DPIIT recognition, and fundraising advisory
                </p>
              </div>
              
              <div className="text-center">
                <h3 className="mb-3 text-base font-semibold text-black dark:text-white lg:text-lg">
                  Business Setup
                </h3>
                <p className="text-xs text-titlebgdark dark:text-waterloo lg:text-sm">
                  Incorporation, regulatory compliance, and operational support
                </p>
              </div>
              
              <div className="text-center">
                <h3 className="mb-3 text-base font-semibold text-black dark:text-white lg:text-lg">
                  ROC Compliance
                </h3>
                <p className="text-xs text-titlebgdark dark:text-waterloo lg:text-sm">
                  Expert-managed filings, secretarial services, and documentation
                </p>
              </div>
              
              <div className="text-center">
                <h3 className="mb-3 text-base font-semibold text-black dark:text-white lg:text-lg">
                  Accounting & Bookkeeping
                </h3>
                <p className="text-xs text-titlebgdark dark:text-waterloo lg:text-sm">
                  Professional accounting, bookkeeping, and payroll services
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
      {/* <!-- ===== Contact End ===== --> */}
    </>
  );
};

export default Contact;
