"use client";

import React from 'react';

export interface SkeletonBlockProps {
  className?: string;
  height?: string | number;
  width?: string | number;
  rounded?: string;
}

export function SkeletonBlock({
  className,
  height,
  width,
  rounded = 'rounded-xl',
}: SkeletonBlockProps) {
  return (
    <div
      className={`relative overflow-hidden bg-inkDark/10 ${rounded} ${className ?? ''}`}
      style={{ height, width }}
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.3) 50%, transparent 100%)',
          backgroundSize: '200% 100%',
          animation: 'shimmer 1.5s ease-in-out infinite',
        }}
      />
    </div>
  );
}
