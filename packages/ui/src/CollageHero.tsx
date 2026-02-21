"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { COLORS } from './tokens';

export interface CollageHeroProps {
  src?: string;
  alt?: string;
  className?: string;
}

const NOISE_SVG =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.08'/%3E%3C/svg%3E";

export function CollageHero({
  src = '/hero/collage.png',
  alt = 'Collage hero',
  className,
}: CollageHeroProps) {
  const [failed, setFailed] = useState(false);

  return (
    <motion.div
      className={className}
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
}
