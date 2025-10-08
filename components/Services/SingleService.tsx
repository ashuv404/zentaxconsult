import React from "react";
import { Service } from "@/types/service";
import Link from "next/link";
import { motion } from "framer-motion";
import AnimatedIcon from "../Common/AnimatedIcon";

const SingleService = ({ service }: { service: Service }) => {
  const { icon, title, description, slug } = service;

  return (
    <>
      <motion.div
        variants={{
          hidden: {
            opacity: 0,
            y: -10,
          },

          visible: {
            opacity: 1,
            y: 0,
          },
        }}
        initial="hidden"
        whileInView="visible"
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="animate_top z-40 rounded-lg border border-white bg-white p-7.5 shadow-solid-3 transition-all hover:shadow-solid-4 dark:border-strokedark dark:bg-blacksection dark:hover:bg-hoverdark xl:p-12.5 flex flex-col h-full group"
      >
        <motion.div 
          className="relative flex h-16 w-16 items-center justify-center rounded-[4px] bg-primary overflow-hidden"
          whileHover={{ 
            background: "linear-gradient(135deg, #3B82F6, #8B5CF6)",
            boxShadow: "0 10px 25px rgba(59, 130, 246, 0.3)"
          }}
          transition={{ duration: 0.3 }}
        >
          {icon ? (
            <AnimatedIcon src={icon} alt={title} width={36} height={36} />
          ) : (
            <motion.div 
              className="h-9 w-9 bg-gray-300 dark:bg-gray-600 rounded"
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            />
          )}
        </motion.div>
        
        <motion.h3 
          className="mb-5 mt-7.5 text-xl font-semibold text-black dark:text-white xl:text-itemtitle group-hover:text-primary transition-colors duration-300"
          whileHover={{ scale: 1.02 }}
        >
          {title}
        </motion.h3>
        
        <p className="mb-6 flex-grow text-gray-600 dark:text-gray-300">{description}</p>
        
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Link 
            href={`/services/${slug}`}
            className="inline-flex items-center gap-2.5 rounded-full bg-black px-6 py-3 font-medium text-white duration-300 ease-in-out hover:bg-primary dark:bg-btndark hover:shadow-lg text-sm mt-auto group/btn"
          >
            <span className="group-hover/btn:translate-x-1 transition-transform duration-300">
              Learn More
            </span>
            <motion.svg
              className="fill-white"
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              animate={{ x: [0, 3, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <path
                d="M10.4767 6.16664L6.00668 1.69664L7.18501 0.518311L13.6667 6.99998L7.18501 13.4816L6.00668 12.3033L10.4767 7.83331H0.333344V6.16664H10.4767Z"
                fill=""
              />
            </motion.svg>
          </Link>
        </motion.div>
      </motion.div>
    </>
  );
};

export default SingleService;