import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import servicesData from "@/components/Services/servicesData";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = servicesData.find(s => s.slug === slug);
  
  if (!service) {
    return {
      title: "Service Not Found - Zentax Business Consultants"
    };
  }

  return {
    title: `${service.title} - Zentax Business Consultants`,
    description: service.description
  };
}

export async function generateStaticParams() {
  return servicesData.map((service) => ({
    slug: service.slug,
  }));
}

const ServiceDetailPage = async ({ params }: ServicePageProps) => {
  const { slug } = await params;
  const service = servicesData.find(s => s.slug === slug);

  if (!service) {
    notFound();
  }

  return (
    <div className="pb-20 pt-40">
      <section className="px-4 md:px-8 2xl:px-0">
        <div className="relative mx-auto max-w-c-1390 px-7.5 pt-10 lg:px-15 lg:pt-15 xl:px-20 xl:pt-20">
          <div className="absolute left-0 top-0 -z-1 h-2/3 w-full rounded-lg bg-linear-to-t from-transparent to-[#dee7ff47] dark:bg-linear-to-t dark:to-[#252A42]"></div>
          <div className="absolute bottom-[-255px] left-0 -z-1 h-full w-full">
            <Image
              src="/images/shape/shape-dotted-light.svg"
              alt="Dotted"
              className="dark:hidden"
              fill
            />
            <Image
              src="/images/shape/shape-dotted-dark.svg"
              alt="Dotted"
              className="hidden dark:block"
              fill
            />
          </div>

          {/* Breadcrumb */}
          <div className="mb-10">
            <nav className="flex" aria-label="Breadcrumb">
              <ol className="inline-flex items-center space-x-1 md:space-x-3">
                <li className="inline-flex items-center">
                  <Link href="/" className="inline-flex items-center text-sm font-medium text-gray-700 hover:text-primary dark:text-gray-400 dark:hover:text-white">
                    Home
                  </Link>
                </li>
                <li>
                  <div className="flex items-center">
                    <svg className="w-3 h-3 text-gray-400 mx-1" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 6 10">
                      <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 9 4-4-4-4"/>
                    </svg>
                    <Link href="/services" className="ml-1 text-sm font-medium text-gray-700 hover:text-primary dark:text-gray-400 dark:hover:text-white md:ml-2">
                      Services
                    </Link>
                  </div>
                </li>
                <li aria-current="page">
                  <div className="flex items-center">
                    <svg className="w-3 h-3 text-gray-400 mx-1" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 6 10">
                      <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 9 4-4-4-4"/>
                    </svg>
                    <span className="ml-1 text-sm font-medium text-gray-500 dark:text-gray-400 md:ml-2">{service.title}</span>
                  </div>
                </li>
              </ol>
            </nav>
          </div>

          <div className="flex flex-col lg:flex-row lg:gap-20">
            {/* Sidebar - Now on the left */}
            <div className="lg:w-1/3 order-2 lg:order-1 mt-10 lg:mt-0">
              <div className="rounded-md border border-stroke bg-white p-7.5 shadow-solid-13 dark:border-strokedark dark:bg-blacksection">
                <h3 className="mb-6 text-xl font-semibold text-black dark:text-white">
                  All Services
                </h3>
                <div className="space-y-4">
                  {servicesData.map((otherService) => (
                    <Link
                      key={otherService.id}
                      href={`/services/${otherService.slug}`}
                      className={`block rounded-lg border p-4 transition-all hover:border-primary hover:shadow-md dark:hover:border-primary ${
                        otherService.id === service.id 
                          ? 'border-primary bg-primary/5 dark:bg-primary/10' 
                          : 'border-stroke dark:border-strokedark'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded bg-primary/10">
                          {otherService.icon && (
                            <Image 
                              src={otherService.icon} 
                              width={20} 
                              height={20} 
                              alt={otherService.title} 
                            />
                          )}
                        </div>
                        <div>
                          <h4 className={`font-medium ${
                            otherService.id === service.id 
                              ? 'text-primary dark:text-primary' 
                              : 'text-black dark:text-white'
                          }`}>
                            {otherService.title}
                          </h4>
                          {otherService.id !== service.id && (
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              Learn more →
                            </p>
                          )}
                          {otherService.id === service.id && (
                            <p className="text-sm text-primary">
                              Currently viewing
                            </p>
                          )}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>

                {/* Contact Info */}
                <div className="mt-8 rounded-lg bg-primary/5 p-6 dark:bg-primary/10">
                  <h4 className="mb-4 font-semibold text-black dark:text-white">
                    Need Help?
                  </h4>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center gap-2">
                      <svg className="h-4 w-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                      <span className="text-titlebgdark dark:text-waterloo">+91-7995510999</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <svg className="h-4 w-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      <span className="text-titlebgdark dark:text-waterloo">info@zentaxconsultants.com</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <svg className="h-4 w-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <span className="text-titlebgdark dark:text-waterloo">Hyderabad, India</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Main Content - Now on the right */}
            <div className="lg:w-2/3 order-1 lg:order-2">
              <div className="rounded-md border border-stroke bg-white p-7.5 shadow-solid-13 dark:border-strokedark dark:bg-blacksection md:p-10">
                {/* Service Icon and Title */}
                <div className="mb-8 flex items-center gap-6">
                  <div className="relative flex h-20 w-20 items-center justify-center rounded-[4px] bg-primary">
                    {service.icon && (
                      <Image src={service.icon} width={48} height={48} alt={service.title} />
                    )}
                  </div>
                  <div>
                    <h1 className="mb-2 text-3xl font-bold text-black dark:text-white sm:text-4xl">
                      {service.title}
                    </h1>
                    <p className="text-base text-titlebgdark dark:text-waterloo">
                      Expert services in Hyderabad, serving clients across India
                    </p>
                  </div>
                </div>

                {/* Service Description */}
                <div className="mb-8">
                  <h2 className="mb-4 text-2xl font-semibold text-black dark:text-white">
                    Overview
                  </h2>
                  <p className="mb-4 text-base leading-relaxed text-titlebgdark dark:text-waterloo">
                    {service.description}
                  </p>
                  <p className="text-base leading-relaxed text-titlebgdark dark:text-waterloo">
                    {service.detailedDescription}
                  </p>
                </div>

                {/* Services Included */}
                <div className="mb-8">
                  <h2 className="mb-6 text-2xl font-semibold text-black dark:text-white">
                    Services Included
                  </h2>
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {service.features.map((feature, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary">
                          <svg
                            className="h-3 w-3 text-white"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                        </div>
                        <span className="text-base text-titlebgdark dark:text-waterloo">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA Section */}
                <div className="rounded-lg bg-gray-50 p-6 dark:bg-gray-800">
                  <h3 className="mb-4 text-xl font-semibold text-black dark:text-white">
                    Ready to Get Started?
                  </h3>
                  <p className="mb-6 text-base text-titlebgdark dark:text-waterloo">
                    Contact our expert team for personalized consultation and professional service delivery.
                  </p>
                  <div className="flex flex-col gap-4 sm:flex-row">
                    <Link
                      href="/support"
                      className="inline-flex items-center justify-center gap-2.5 rounded-full bg-black px-6 py-3 font-medium text-white duration-300 ease-in-out hover:bg-blackho dark:bg-btndark hover:bg-primary"
                    >
                      Get Free Consultation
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
                    </Link>
                    <Link
                      href="tel:+917995510999"
                      className="inline-flex items-center justify-center gap-2.5 rounded-full border border-stroke px-6 py-3 font-medium text-black duration-300 ease-in-out hover:border-primary hover:text-primary dark:border-strokedark dark:text-white dark:hover:border-primary dark:hover:text-primary"
                    >
                      Call Now: +91-7995510999
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServiceDetailPage;