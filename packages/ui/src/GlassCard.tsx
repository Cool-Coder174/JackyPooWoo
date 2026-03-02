"use client";

import React, { type ReactNode } from 'react';
import { motion } from 'framer-motion';

export interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hoverLift?: boolean;
}

export function GlassCard({ children, className, hoverLift }: GlassCardProps) {
  return (
    <motion.div
      className={`rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-bg)] backdrop-blur-glass ${className ?? ''}`}
      style={{ boxShadow: 'var(--glass-shadow)' }}
      {...(hoverLift && {
        whileHover: { y: -4, scale: 1.01 },
        transition: { duration: 0.15, ease: 'easeOut' },
      })}
    >
      {children}
    </motion.div>
  );
}
