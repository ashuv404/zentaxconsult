"use client";
import React, { memo, useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

interface AnimatedIconProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
}

// Memoized component for better performance
const AnimatedIcon: React.FC<AnimatedIconProps> = memo(({ 
  src, 
  alt, 
  width = 36, 
  height = 36, 
  className = "" 
}) => {
  const [hasError, setHasError] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  // Check if it's a .glb file and provide optimized fallback
  const isGlbFile = src.endsWith('.glb');
  
  // Optimized icon content with reduced animations for better performance
  const getIconContent = () => {
    if (isGlbFile || hasError) {
      const iconName = src.split('/').pop()?.replace('.glb', '');
      
      // Simplified animations for better performance
      const commonProps = {
        width,
        height,
        viewBox: "0 0 36 36",
        fill: "none",
        className: `text-white ${className}`,
        style: { filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))' }
      };
      
      switch (iconName) {
        case 'tax calculation':
          return (
            <svg {...commonProps}>
              <motion.rect
                x="6" y="8" width="24" height="20" rx="2"
                fill="currentColor" opacity="0.2"
                animate={{ opacity: [0.2, 0.3, 0.2] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              />
              <path d="M12 14h12M12 18h8M12 22h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
              <motion.circle cx="28" cy="12" r="2" fill="currentColor" opacity="0.6"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </svg>
          );
          
        case 'Calculator':
        case 'app calculator':
          return (
            <svg {...commonProps}>
              <rect x="8" y="6" width="20" height="24" rx="3" fill="currentColor" opacity="0.2" />
              <rect x="12" y="10" width="12" height="3" rx="1" fill="currentColor" opacity="0.5" />
              <motion.g animate={{ y: [0, -1, 0] }} transition={{ duration: 2, repeat: Infinity }}>
                <circle cx="13" cy="17" r="1.5" fill="currentColor" opacity="0.7" />
                <circle cx="18" cy="17" r="1.5" fill="currentColor" opacity="0.7" />
                <circle cx="23" cy="17" r="1.5" fill="currentColor" opacity="0.7" />
                <circle cx="13" cy="21" r="1.5" fill="currentColor" opacity="0.7" />
                <circle cx="18" cy="21" r="1.5" fill="currentColor" opacity="0.7" />
                <circle cx="23" cy="21" r="1.5" fill="currentColor" opacity="0.7" />
              </motion.g>
            </svg>
          );
          
        case 'application':
          return (
            <svg {...commonProps}>
              <motion.rect
                x="10" y="8" width="16" height="20" rx="2"
                fill="currentColor" opacity="0.2"
                animate={{ opacity: [0.2, 0.3, 0.2] }}
                transition={{ duration: 4, repeat: Infinity }}
              />
              <path d="M14 14h8M14 18h6M14 22h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
            </svg>
          );
          
        case 'bank':
        case 'online bangking':
          return (
            <svg {...commonProps}>
              <path d="M6 14l12-6 12 6v14H6V14z" fill="currentColor" opacity="0.2" />
              <motion.g animate={{ y: [0, -0.5, 0] }} transition={{ duration: 3, repeat: Infinity }}>
                <rect x="12" y="18" width="2" height="8" fill="currentColor" opacity="0.7" />
                <rect x="17" y="18" width="2" height="8" fill="currentColor" opacity="0.7" />
                <rect x="22" y="18" width="2" height="8" fill="currentColor" opacity="0.7" />
              </motion.g>
              <path d="M6 14h24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
            </svg>
          );
          
        case 'folder':
          return (
            <svg {...commonProps}>
              <motion.path
                d="M8 10l2-2h16l2 2v16H8V10z"
                fill="currentColor" opacity="0.2"
                animate={{ opacity: [0.2, 0.3, 0.2] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
              <path d="M8 12h20M8 16h16M8 20h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
            </svg>
          );
          
        case 'clipboard':
          return (
            <svg {...commonProps}>
              <rect x="10" y="6" width="16" height="22" rx="2" fill="currentColor" opacity="0.2" />
              <rect x="14" y="4" width="8" height="4" rx="1" fill="currentColor" opacity="0.4" />
              <motion.g animate={{ x: [0, 1, 0] }} transition={{ duration: 2, repeat: Infinity }}>
                <path d="M14 14h8M14 18h6M14 22h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
              </motion.g>
            </svg>
          );
          
        case 'accounting':
          return (
            <svg {...commonProps}>
              <motion.circle
                cx="18" cy="18" r="10"
                fill="currentColor" opacity="0.2"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
              <path d="M14 14l8 8M22 14l-8 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
              <circle cx="18" cy="18" r="6" stroke="currentColor" strokeWidth="1.5" fill="none" opacity="0.5" />
            </svg>
          );
          
        case 'Bar chart':
          return (
            <svg {...commonProps}>
              <motion.g animate={{ y: [0, -2, 0] }} transition={{ duration: 2, repeat: Infinity, staggerChildren: 0.2 }}>
                <motion.rect x="8" y="20" width="4" height="8" fill="currentColor" opacity="0.7" />
                <motion.rect x="14" y="16" width="4" height="12" fill="currentColor" opacity="0.7" />
                <motion.rect x="20" y="12" width="4" height="16" fill="currentColor" opacity="0.7" />
                <motion.rect x="26" y="8" width="4" height="20" fill="currentColor" opacity="0.7" />
              </motion.g>
            </svg>
          );
          
        case 'Budget':
          return (
            <svg {...commonProps}>
              <circle cx="18" cy="18" r="12" fill="currentColor" opacity="0.2" />
              <motion.path
                d="M18 8v10l6 6"
                stroke="currentColor" strokeWidth="2" strokeLinecap="round"
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                style={{ transformOrigin: "18px 18px" }}
              />
              <circle cx="18" cy="18" r="2" fill="currentColor" opacity="0.8" />
            </svg>
          );
          
        case 'Calender':
          return (
            <svg {...commonProps}>
              <rect x="8" y="10" width="20" height="18" rx="2" fill="currentColor" opacity="0.2" />
              <rect x="8" y="6" width="20" height="6" rx="2" fill="currentColor" opacity="0.3" />
              <motion.g animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 2, repeat: Infinity }}>
                <circle cx="14" cy="16" r="1" fill="currentColor" opacity="0.6" />
                <circle cx="18" cy="16" r="1" fill="currentColor" opacity="0.6" />
                <circle cx="22" cy="16" r="1" fill="currentColor" opacity="0.6" />
                <circle cx="14" cy="20" r="1" fill="currentColor" opacity="0.6" />
                <circle cx="18" cy="20" r="1" fill="currentColor" opacity="0.6" />
                <circle cx="22" cy="20" r="1" fill="currentColor" opacity="0.6" />
              </motion.g>
            </svg>
          );
          
        case 'Safe_box':
          return (
            <svg {...commonProps}>
              <rect x="8" y="12" width="20" height="16" rx="2" fill="currentColor" opacity="0.2" />
              <motion.circle
                cx="18" cy="20" r="3"
                fill="currentColor" opacity="0.4"
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              />
              <circle cx="18" cy="20" r="1" fill="currentColor" opacity="0.8" />
            </svg>
          );
          
        case 'Wallet':
          return (
            <svg {...commonProps}>
              <motion.rect
                x="8" y="12" width="20" height="12" rx="2"
                fill="currentColor" opacity="0.2"
                animate={{ scale: [1, 1.02, 1] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
              <rect x="12" y="16" width="12" height="2" fill="currentColor" opacity="0.5" />
              <rect x="12" y="19" width="8" height="2" fill="currentColor" opacity="0.5" />
              <circle cx="24" cy="18" r="1.5" fill="currentColor" opacity="0.7" />
            </svg>
          );
          
        case 'standards':
          return (
            <svg {...commonProps}>
              <motion.polygon
                points="18,8 22,14 18,20 14,14"
                fill="currentColor" opacity="0.2"
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                style={{ transformOrigin: "18px 14px" }}
              />
              <circle cx="18" cy="14" r="3" stroke="currentColor" strokeWidth="1.5" fill="none" opacity="0.6" />
            </svg>
          );
          
        case 'margin':
          return (
            <svg {...commonProps}>
              <rect x="8" y="8" width="20" height="20" rx="2" fill="currentColor" opacity="0.2" />
              <motion.rect
                x="12" y="12" width="12" height="12" rx="1"
                fill="currentColor" opacity="0.3"
                animate={{ scale: [1, 0.95, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <rect x="16" y="16" width="4" height="4" fill="currentColor" opacity="0.6" />
            </svg>
          );
          
        case 'principle':
          return (
            <svg {...commonProps}>
              <motion.circle
                cx="18" cy="18" r="10"
                stroke="currentColor" strokeWidth="2" fill="none" opacity="0.4"
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              />
              <circle cx="18" cy="18" r="4" fill="currentColor" opacity="0.6" />
              <motion.circle cx="18" cy="18" r="2" fill="currentColor" opacity="0.8"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </svg>
          );
          
        case 'deprecation':
          return (
            <svg {...commonProps}>
              <motion.path
                d="M8 28L18 8L28 28H8Z"
                fill="currentColor" opacity="0.2"
                animate={{ y: [0, -1, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
              <path d="M18 16v6M18 24h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
            </svg>
          );
          
        default:
          // Default animated square for unknown icons
          return (
            <motion.div
              className="h-full w-full rounded bg-white/20 flex items-center justify-center"
              animate={{ 
                scale: [1, 1.1, 1],
                rotate: [0, 5, -5, 0]
              }}
              transition={{ 
                duration: 2, 
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <div className="h-4 w-4 rounded-sm bg-white/60" />
            </motion.div>
          );
      }
    }
    
    // For regular images (SVG, PNG, etc.)
    if (!isClient) {
      return (
        <div className={`h-full w-full rounded bg-white/20 flex items-center justify-center ${className}`}>
          <div className="h-4 w-4 rounded-sm bg-white/60" />
        </div>
      );
    }
    
    return (
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        className={`object-contain ${className}`}
        loading="lazy"
        quality={75}
        onError={() => setHasError(true)}
        style={{
          maxWidth: '100%',
          height: 'auto',
        }}
      />
    );
  };

  return (
    <div className="flex items-center justify-center h-full w-full">
      {getIconContent()}
    </div>
  );
});

AnimatedIcon.displayName = 'AnimatedIcon';

export default AnimatedIcon;