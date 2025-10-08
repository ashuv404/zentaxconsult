"use client";
import Image from "next/image";
import SectionHeader from "../Common/SectionHeader";

const Pricing = () => {
  return (
    <>
      {/* <!-- ===== Pricing Table Start ===== --> */}
      <section className="overflow-hidden pb-20 pt-15 lg:pb-25 xl:pb-30">
        <div className="mx-auto max-w-c-1315 px-4 md:px-8 xl:px-0">
          {/* <!-- Section Title Start --> */}
          <div className="animate_top mx-auto text-center">
            <SectionHeader
              headerInfo={{
                title: `Simple and Affordable Pricing`,
                subtitle: `Pricing Plans`,
                description: `Choose the perfect plan for your business needs. Our transparent pricing ensures you get the best value for expert tax consultation services.`,
              }}
            />
          </div>
          {/* <!-- Section Title End --> */}
        </div>

        <div className="relative mx-auto mt-15 max-w-[1207px] px-4 md:px-8 xl:mt-20 xl:px-0">
          <div className="absolute -bottom-15 -z-1 h-full w-full">
            <Image
              fill
              src="/images/shape/shape-dotted-light.svg"
              alt="Dotted"
              className="dark:hidden"
              loading="lazy"
              quality={75}
            />
          </div>
          <div className="flex flex-wrap justify-center gap-7.5 lg:flex-nowrap xl:gap-12.5">
            {/* <!-- Basic Plan --> */}
            <div className="animate_top group relative rounded-lg border border-stroke bg-white p-7.5 shadow-solid-10 dark:border-strokedark dark:bg-blacksection dark:shadow-none md:w-[45%] lg:w-1/3 xl:p-12.5">
              <h3 className="mb-7.5 text-3xl font-bold text-black dark:text-white xl:text-sectiontitle3">
                ₹2,999{" "}
                <span className="text-regular text-waterloo dark:text-manatee">
                  /year
                </span>
              </h3>
              <h4 className="mb-2.5 text-para2 font-medium text-black dark:text-white">
                Basic Plan
              </h4>
              <p>Perfect for individuals and small businesses</p>

              <div className="mt-9 border-t border-stroke pb-12.5 pt-7.5 dark:border-strokedark">
                <ul>
                  <li className="mb-4 text-black last:mb-0 dark:text-manatee">
                    ITR Filing (1 return)
                  </li>
                  <li className="mb-4 text-black last:mb-0 dark:text-manatee">
                    Basic Tax Planning
                  </li>
                  <li className="mb-4 text-black last:mb-0 dark:text-manatee">
                    Email Support
                  </li>
                  <li className="mb-4 text-black opacity-40 last:mb-0 dark:text-manatee">
                    GST Registration
                  </li>
                  <li className="mb-4 text-black opacity-40 last:mb-0 dark:text-manatee">
                    Business Advisory
                  </li>
                </ul>
              </div>

              <button
                aria-label="Get the Plan button"
                className="group/btn inline-flex items-center gap-2.5 rounded-full bg-black px-6 py-3 font-medium text-white transition-all duration-300 ease-in-out hover:bg-blackho dark:bg-btndark dark:hover:bg-blackho"
              >
                Get the Plan
                <svg
                  className="fill-white transition-all duration-300 group-hover/btn:rotate-45"
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M10.4767 6.16664L6.00668 1.69664L7.18501 0.518311L13.6667 6.99998L7.18501 13.4816L6.00668 12.3033L10.4767 7.83331H0.333344V6.16664H10.4767Z" />
                </svg>
              </button>
            </div>

            {/* <!-- Standard Plan --> */}
            <div className="animate_top group relative rounded-lg border border-stroke bg-white p-7.5 shadow-solid-10 dark:border-strokedark dark:bg-blacksection dark:shadow-none md:w-[45%] lg:w-1/3 xl:p-12.5">
              <div className="absolute -right-3.5 top-7.5 -rotate-90 rounded-bl-full rounded-tl-full bg-primary px-4.5 py-1.5 text-metatitle font-medium uppercase text-white">
                popular
              </div>

              <h3 className="mb-7.5 text-3xl font-bold text-black dark:text-white xl:text-sectiontitle3">
                ₹9,999{" "}
                <span className="text-regular text-waterloo dark:text-manatee">
                  /year
                </span>
              </h3>
              <h4 className="mb-2.5 text-para2 font-medium text-black dark:text-white">
                Standard Plan
              </h4>
              <p>Ideal for growing businesses and startups</p>

              <div className="mt-9 border-t border-stroke pb-12.5 pt-7.5 dark:border-strokedark">
                <ul>
                  <li className="mb-4 text-black last:mb-0 dark:text-manatee">
                    ITR Filing (3 returns)
                  </li>
                  <li className="mb-4 text-black last:mb-0 dark:text-manatee">
                    GST Registration & Filing
                  </li>
                  <li className="mb-4 text-black last:mb-0 dark:text-manatee">
                    Tax Planning & Advisory
                  </li>
                  <li className="mb-4 text-black last:mb-0 dark:text-manatee">
                    Phone & Email Support
                  </li>
                  <li className="mb-4 text-black opacity-40 last:mb-0 dark:text-manatee">
                    Business Setup Assistance
                  </li>
                </ul>
              </div>

              <button
                aria-label="Get the Plan button"
                className="group/btn inline-flex items-center gap-2.5 rounded-full bg-black px-6 py-3 font-medium text-white transition-all duration-300 ease-in-out hover:bg-blackho dark:bg-btndark dark:hover:bg-blackho"
              >
                Get the Plan
                <svg
                  className="fill-white transition-all duration-300 group-hover/btn:rotate-45"
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M10.4767 6.16664L6.00668 1.69664L7.18501 0.518311L13.6667 6.99998L7.18501 13.4816L6.00668 12.3033L10.4767 7.83331H0.333344V6.16664H10.4767Z" />
                </svg>
              </button>
            </div>

            {/* <!-- Extended Plan --> */}
            <div className="animate_top group relative rounded-lg border border-stroke bg-white p-7.5 shadow-solid-10 dark:border-strokedark dark:bg-blacksection dark:shadow-none md:w-[45%] lg:w-1/3 xl:p-12.5">
              <h3 className="mb-7.5 text-3xl font-bold text-black dark:text-white xl:text-sectiontitle3">
                ₹24,999{" "}
                <span className="text-regular text-waterloo dark:text-manatee">
                  /year
                </span>
              </h3>
              <h4 className="mb-2.5 text-para2 font-medium text-black dark:text-white">
                Premium Plan
              </h4>
              <p>Complete solution for established businesses</p>

              <div className="mt-9 border-t border-stroke pb-12.5 pt-7.5 dark:border-strokedark">
                <ul>
                  <li className="mb-4 text-black last:mb-0 dark:text-manatee">
                    Unlimited ITR Filing
                  </li>
                  <li className="mb-4 text-black last:mb-0 dark:text-manatee">
                    Complete GST Management
                  </li>
                  <li className="mb-4 text-black last:mb-0 dark:text-manatee">
                    Business Setup & ROC Compliance
                  </li>
                  <li className="mb-4 text-black last:mb-0 dark:text-manatee">
                    Dedicated Account Manager
                  </li>
                  <li className="mb-4 text-black last:mb-0 dark:text-manatee">
                    24/7 Priority Support
                  </li>
                </ul>
              </div>

              <button
                aria-label="Get the Plan button"
                className="group/btn inline-flex items-center gap-2.5 rounded-full bg-black px-6 py-3 font-medium text-white transition-all duration-300 ease-in-out hover:bg-blackho dark:bg-btndark dark:hover:bg-blackho"
              >
                Get the Plan
                <svg
                  className="fill-white transition-all duration-300 group-hover/btn:rotate-45"
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M10.4767 6.16664L6.00668 1.69664L7.18501 0.518311L13.6667 6.99998L7.18501 13.4816L6.00668 12.3033L10.4767 7.83331H0.333344V6.16664H10.4767Z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>
      {/* <!-- ===== Pricing Table End ===== --> */}
    </>
  );
};

export default Pricing;
