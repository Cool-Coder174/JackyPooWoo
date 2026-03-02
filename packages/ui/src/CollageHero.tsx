"use client";

import React, { useState, useRef, useCallback } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { COLORS } from './tokens';
import { GlassCard } from './GlassCard';

export interface CollageHeroProps {
  src?: string;
  alt?: string;
  className?: string;
  framed?: boolean;
}

const NOISE_SVG =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.08'/%3E%3C/svg%3E";

export function CollageHero({
  src = '/hero/collage.png',
  alt = 'Collage hero',
  className,
  framed,
}: CollageHeroProps) {
  const [failed, setFailed] = useState(false);

  const inner = (
    <motion.div
      animate={{ y: [0, -14, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
    >
      {!failed ? (
        <img
          src={src}
          alt={alt}
          width={672}
          height={280}
          onError={() => setFailed(true)}
          style={{ width: '100%', height: 'auto', objectFit: 'contain', display: 'block' }}
        />
      ) : (
        <div
          style={{
            width: '100%',
            minHeight: 220,
            backgroundImage: `url("${NOISE_SVG}")`,
            backgroundRepeat: 'repeat',
            backgroundColor: COLORS.cardboard.light,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            borderRadius: 16,
            border: `3px solid ${COLORS.inkDark}`,
            boxShadow: `4px 4px 0px ${COLORS.inkDark}`,
          }}
        >
          <svg
            width={48}
            height={48}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
              fill={COLORS.ink}
              opacity={0.6}
            />
          </svg>
          <span
            style={{
              color: COLORS.ink,
              fontSize: 14,
              fontWeight: 600,
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
              opacity: 0.7,
            }}
          >
            JackyPooWoo
          </span>
        </div>
      )}
    </motion.div>
  );

  const containerRef = useRef<HTMLDivElement>(null);

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const translateX = useMotionValue(0);
  const translateY = useMotionValue(0);

  const springConfig = { stiffness: 200, damping: 25 };
  const sRotateX = useSpring(rotateX, springConfig);
  const sRotateY = useSpring(rotateY, springConfig);
  const sTranslateX = useSpring(translateX, springConfig);
  const sTranslateY = useSpring(translateY, springConfig);

  const MAX_ROTATE = 4;   // degrees
  const MAX_SHIFT = 6;    // pixels

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = (e.clientX - rect.left) / rect.width - 0.5;   // -0.5 … 0.5
      const cy = (e.clientY - rect.top) / rect.height - 0.5;

      rotateY.set(cx * MAX_ROTATE);
      rotateX.set(-cy * MAX_ROTATE);
      translateX.set(cx * MAX_SHIFT);
      translateY.set(cy * MAX_SHIFT);
    },
    [rotateX, rotateY, translateX, translateY],
  );

  const handlePointerLeave = useCallback(() => {
    rotateX.set(0);
    rotateY.set(0);
    translateX.set(0);
    translateY.set(0);
  }, [rotateX, rotateY, translateX, translateY]);

  if (framed) {
    return (
      <div
        ref={containerRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{ perspective: 800 }}
        className={className}
      >
        <motion.div
          style={{
            rotateX: sRotateX,
            rotateY: sRotateY,
            x: sTranslateX,
            y: sTranslateY,
          }}
        >
          <GlassCard hoverLift className="p-4 sm:p-6 drop-shadow-xl">
            {inner}
          </GlassCard>
        </motion.div>
      </div>
    );
  }

  return <div className={className}>{inner}</div>;
}
