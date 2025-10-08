"use client";
import React from "react";
import { motion } from "framer-motion";

interface Model3DProps {
  src: string;
  className?: string;
  autoRotate?: boolean;
  scale?: number;
}

// Lightweight replacement for 3D models using CSS animations and SVG
const Model3D: React.FC<Model3DProps> = ({ 
  src, 
  className = "w-16 h-16", 
  autoRotate = true 
}) => {
  // Extract icon name from src path
  const iconName = src.split('/').pop()?.replace('.glb', '') || 'default';
  
  // Create animated SVG icons based on the original 3D model names
  const getAnimatedIcon = () => {
    const baseClasses = "w-full h-full";
    
    switch (iconName) {
      case 'tax calculation':
        return (
          <motion.svg 
            className={baseClasses} 
            viewBox="0 0 64 64" 
            fill="none"
            animate={autoRotate ? { rotate: 360 } : {}}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          >
            <motion.rect
              x="12" y="16" width="40" height="32" rx="4"
              fill="currentColor" opacity="0.1"
              animate={{ opacity: [0.1, 0.3, 0.1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <motion.path
              d="M20 24h24M20 32h16M20 40h20"
              stroke="currentColor" strokeWidth="2" strokeLinecap="round"
              animate={{ pathLength: [0, 1, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
          </motion.svg>
        );
        
      case 'Calculator':
      case 'app calculator':
        return (
          <motion.svg 
            className={baseClasses} 
            viewBox="0 0 64 64" 
            fill="none"
            animate={autoRotate ? { rotateY: 360 } : {}}
            transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
          >
            <motion.rect
              x="16" y="8" width="32" height="48" rx="4"
              fill="currentColor" opacity="0.2"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <motion.rect x="20" y="12" width="24" height="8" rx="2" fill="currentColor" opacity="0.3" />
            {[0, 1, 2, 3].map((row) =>
              [0, 1, 2].map((col) => (
                <motion.rect
                  key={`${row}-${col}`}
                  x={20 + col * 8} y={24 + row * 6} width="6" height="4" rx="1"
                  fill="currentColor" opacity="0.4"
                  animate={{ opacity: [0.4, 0.8, 0.4] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: (row + col) * 0.1 }}
                />
              ))
            )}
          </motion.svg>
        );
        
      case 'Budget':
        return (
          <motion.svg 
            className={baseClasses} 
            viewBox="0 0 64 64" 
            fill="none"
            animate={autoRotate ? { rotate: 360 } : {}}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          >
            <motion.circle
              cx="32" cy="32" r="24"
              fill="none" stroke="currentColor" strokeWidth="2" opacity="0.3"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
            <motion.path
              d="M32 16 L40 32 L32 48 L24 32 Z"
              fill="currentColor" opacity="0.2"
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            />
          </motion.svg>
        );
        
      case 'Bar chart':
        return (
          <motion.svg 
            className={baseClasses} 
            viewBox="0 0 64 64" 
            fill="none"
          >
            {[16, 24, 32, 40].map((height, index) => (
              <motion.rect
                key={index}
                x={12 + index * 10} y={48 - height} width="8" height={height}
                fill="currentColor" opacity="0.6"
                animate={{ height: [height * 0.5, height, height * 0.5] }}
                transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
              />
            ))}
          </motion.svg>
        );
        
      case 'Wallet':
        return (
          <motion.svg 
            className={baseClasses} 
            viewBox="0 0 64 64" 
            fill="none"
            animate={autoRotate ? { rotateX: 360 } : {}}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          >
            <motion.rect
              x="12" y="20" width="40" height="24" rx="4"
              fill="currentColor" opacity="0.2"
              animate={{ opacity: [0.2, 0.4, 0.2] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <motion.circle
              cx="44" cy="32" r="4"
              fill="currentColor" opacity="0.5"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          </motion.svg>
        );
        
      default:
        return (
          <motion.svg 
            className={baseClasses} 
            viewBox="0 0 64 64" 
            fill="none"
            animate={autoRotate ? { rotate: 360 } : {}}
            transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
          >
            <motion.rect
              x="16" y="16" width="32" height="32" rx="8"
              fill="currentColor" opacity="0.2"
              animate={{ opacity: [0.2, 0.4, 0.2] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <motion.circle
              cx="32" cy="32" r="8"
              fill="currentColor" opacity="0.3"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          </motion.svg>
        );
    }
  };

  return (
    <div className={className}>
      <motion.div
        className="w-full h-full flex items-center justify-center text-primary"
        whileHover={{ scale: 1.05 }}
        transition={{ type: "spring", stiffness: 300 }}
      >
        {getAnimatedIcon()}
      </motion.div>
    </div>
  );
};

export default Model3D;