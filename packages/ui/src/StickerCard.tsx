"use client";

import React, { type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { COLORS } from './tokens';

export interface StickerCardProps {
  children: ReactNode;
  rotate?: number;
  className?: string;
  glass?: boolean;
}

export function StickerCard({ children, rotate = 0, className, glass }: StickerCardProps) {
  const glassStyles = {
    backgroundColor: 'var(--glass-bg)',
    border: '1px solid var(--glass-border)',
    boxShadow: 'var(--glass-shadow)',
    borderRadius: 16,
    padding: '1rem',
  };

  const defaultStyles = {
    border: `3px solid ${COLORS.inkDark}`,
    boxShadow: `4px 4px 0px ${COLORS.inkDark}`,
    backgroundColor: COLORS.cardboard.paper,
    borderRadius: 8,
    padding: '1rem',
  };

  return (
    <motion.div
      className={className}
      style={glass ? glassStyles : defaultStyles}
      initial={{ opacity: 0, y: 24, rotate: rotate - 5 }}
      animate={{ opacity: 1, y: 0, rotate }}
      transition={{ type: 'spring', stiffness: 220, damping: 22 }}
      whileHover={{ scale: 1.04, rotate: 0 }}
    >
      {children}
    </motion.div>
  );
}
