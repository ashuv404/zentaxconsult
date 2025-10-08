import React from "react";
import { Feature } from "@/types/feature";
import { motion } from "framer-motion";
import AnimatedIcon from "../Common/AnimatedIcon";

const SingleFeature = ({ feature }: { feature: Feature }) => {
  const { icon, title, description } = feature;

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
        className="animate_top z-40 rounded-lg border border-white bg-white p-7.5 shadow-solid-3 transition-all hover:shadow-solid-4 dark:border-strokedark dark:bg-blacksection dark:hover:bg-hoverdark xl:p-12.5 group"
      >
        <motion.div 
          className="relative flex h-16 w-16 items-center justify-center rounded-[4px] bg-primary overflow-hidden"
          whileHover={{ 
            background: "linear-gradient(135deg, #3B82F6, #8B5CF6)",
            boxShadow: "0 10px 25px rgba(59, 130, 246, 0.3)",
            scale: 1.05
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
        
        <p className="text-gray-600 dark:text-gray-300">{description}</p>
      </motion.div>
    </>
  );
};

export default SingleFeature;
