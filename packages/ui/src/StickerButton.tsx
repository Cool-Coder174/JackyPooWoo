"use client";

import React, { useState } from 'react';
import { COLORS } from './tokens';

export interface StickerButtonProps {
  asset?: string;
  label: string;
  href: string;
  active?: boolean;
}

const ROTATIONS = [-3, 2, -1.5, 3, -2];

function SvgPlaceholder({ label, active }: { label: string; active?: boolean }) {
  return (
    <svg
      width={80}
      height={80}
      viewBox="0 0 80 80"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={label}
    >
      <rect
        x={4}
        y={4}
        width={72}
        height={72}
        rx={12}
        ry={12}
        fill={COLORS.grass.DEFAULT}
        stroke={COLORS.inkDark}
        strokeWidth={active ? 4 : 3}
      />
      <text
        x={40}
        y={44}
        textAnchor="middle"
        dominantBaseline="middle"
        fill={COLORS.ink}
        fontSize={13}
        fontWeight={700}
        fontFamily="sans-serif"
      >
        {label}
      </text>
    </svg>
  );
}

export function StickerButton({ asset, label, href, active }: StickerButtonProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const index = label.charCodeAt(0) % ROTATIONS.length;
  const rotation = ROTATIONS[index];

  return (
    <a
      href={href}
      aria-label={label}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        textDecoration: 'none',
        transform: `rotate(${rotation}deg)${active ? ' scale(1.08)' : ''}`,
        filter: 'drop-shadow(2px 3px 2px rgba(26, 18, 8, 0.35))',
        transition: 'transform 0.2s ease',
      }}
    >
      {asset && !imgFailed ? (
        <img
          src={asset}
          alt={label}
          onError={() => setImgFailed(true)}
          style={{
            width: 80,
            height: 80,
            objectFit: 'contain',
          }}
        />
      ) : (
        <SvgPlaceholder label={label} active={active} />
      )}
    </a>
  );
}
