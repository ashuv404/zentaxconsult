"use client";

import { Autoplay, Pagination } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";

import { motion } from "framer-motion";
import SingleTestimonial from "./SingleTestimonial";
import { testimonialData } from "./testimonialData";

import SectionHeader from "../Common/SectionHeader";

import "swiper/css";
import "swiper/css/pagination";

const Testimonial = () => {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="py-20 md:py-28"
    >
      <div className="mx-auto max-w-c-1315 px-4 md:px-8 xl:px-0">
        {/* Section Title */}
        <div className="animate_top text-center">
          <SectionHeader
            headerInfo={{
              title: `TESTIMONIALS`,
              subtitle: `What Our Clients Say`,
              description: `Real feedback from individuals and businesses we've supported with tax, GST, and compliance matters.`,
            }}
          />
        </div>
      </div>

      <motion.div
        variants={{
          hidden: { opacity: 0, y: -20 },
          visible: { opacity: 1, y: 0 },
        }}
        initial="hidden"
        whileInView="visible"
        transition={{ duration: 1, delay: 0.1 }}
        viewport={{ once: true }}
        className="animate_top mx-auto mt-16 max-w-c-1235 px-4 md:px-8 xl:px-0"
      >
        <div className="swiper testimonial-01 pb-10">
          <Swiper
            spaceBetween={30}
            slidesPerView={2}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
            }}
            pagination={{ clickable: true }}
            modules={[Autoplay, Pagination]}
            aria-label="Client testimonials carousel"
            breakpoints={{
              0: {
                slidesPerView: 1,
              },
              768: {
                slidesPerView: 2,
              },
            }}
          >
            {testimonialData.map((review) => (
              <SwiperSlide key={review.id}>
                <SingleTestimonial review={review} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </motion.div>
    </section>
  );
};

export default Testimonial;
