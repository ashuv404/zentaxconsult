"use client";

import { memo } from 'react';

interface LoadingProps {
  size?: 'sm' | 'md' | 'lg';
  text?: string;
  fullScreen?: boolean;
}

const Loading = memo(({ 
  size = 'md', 
  text = 'Loading...', 
  fullScreen = false 
}: LoadingProps) => {
  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-8 w-8',
    lg: 'h-12 w-12'
  };

  const containerClasses = fullScreen 
    ? 'fixed inset-0 z-50 flex items-center justify-center bg-white/80 backdrop-blur-sm dark:bg-black/80'
    : 'flex items-center justify-center p-4';

  return (
    <div className={containerClasses} role="status" aria-label={text}>
      <div className="flex flex-col items-center gap-3">
        <div 
          className={`animate-spin rounded-full border-2 border-gray-200 border-t-primary ${sizeClasses[size]}`}
          aria-hidden="true"
        />
        <span className="text-sm text-gray-600 dark:text-gray-400 sr-only">
          {text}
        </span>
      </div>
    </div>
  );
});

Loading.displayName = 'Loading';

export default Loading;