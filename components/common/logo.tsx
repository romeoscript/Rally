"use client";

import Image from "next/image";
import { useState } from "react";

interface LogoProps {
  width?: number;
  height?: number;
  className?: string;
  alt?: string;
  priority?: boolean;
}

export function Logo({ 
  width = 36, 
  height = 36, 
  className = "", 
  alt = "RallyPoint Logo",
  priority = false 
}: LogoProps) {
  const [imageError, setImageError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const handleError = () => {
    setImageError(true);
    setIsLoading(false);
  };

  const handleLoad = () => {
    setIsLoading(false);
  };

  if (imageError) {
    // Fallback: Show text logo if image fails to load
    return (
      <div 
        className={`flex items-center justify-center bg-gradient-to-r from-orange-400 to-orange-600 rounded-full text-white font-bold ${className}`}
        style={{ width: `${width}px`, height: `${height}px` }}
      >
        <span className="text-xs font-bold">RP</span>
      </div>
    );
  }

  return (
    <div className="relative logo-container">
      {isLoading && (
        <div 
          className={`absolute inset-0 bg-gray-300 animate-pulse rounded-full ${className}`}
          style={{ width: `${width}px`, height: `${height}px` }}
        />
      )}
      <Image
        src="/rt-logo.svg"
        alt={alt}
        width={width}
        height={height}
        className={`${className} ${isLoading ? 'opacity-0' : 'opacity-100'} transition-opacity duration-300`}
        priority={priority}
        unoptimized
        style={{ 
          width: `${width}px`, 
          height: `${height}px`,
          display: 'block',
          maxWidth: '100%'
        }}
        onError={handleError}
        onLoad={handleLoad}
      />
    </div>
  );
}
