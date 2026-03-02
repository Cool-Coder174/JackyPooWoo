"use client";

import React, { useState } from 'react';
import { COLORS } from './tokens';

export interface StickerButtonProps {
  asset?: string;
  label: string;
  href: string;
  active?: boolean;
  size?: 'default' | 'small';
}

const ROTATIONS = [-3, 2, -1.5, 3, -2];

function SvgPlaceholder({ label, active, dim }: { label: string; active?: boolean; dim: number }) {
  const pad = 4;
  const rx = dim < 80 ? 6 : 12;
  return (
    <svg
      width={dim}
      height={dim}
      viewBox={`0 0 ${dim} ${dim}`}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={label}
    >
      <rect
        x={pad}
        y={pad}
        width={dim - pad * 2}
        height={dim - pad * 2}
        rx={rx}
        ry={rx}
        fill={COLORS.grass.DEFAULT}
        stroke={COLORS.inkDark}
        strokeWidth={active ? 4 : 3}
      />
      <text
        x={dim / 2}
        y={dim / 2 + 2}
        textAnchor="middle"
        dominantBaseline="middle"
        fill={COLORS.ink}
        fontSize={dim < 80 ? 8 : 13}
        fontWeight={700}
        fontFamily="sans-serif"
      >
        {label}
      </text>
    </svg>
  );
}

export function StickerButton({ asset, label, href, active, size = 'default' }: StickerButtonProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const index = label.charCodeAt(0) % ROTATIONS.length;
  const rotation = ROTATIONS[index];

  const isSmall = size === 'small';
  const dim = isSmall ? 36 : 80;

  const style: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    textDecoration: 'none',
    transform: `rotate(${isSmall ? 0 : rotation}deg)${active ? ` scale(${isSmall ? 1.05 : 1.08})` : ''}`,
    filter: isSmall
      ? 'drop-shadow(1px 1.5px 1px rgba(26, 18, 8, 0.25))'
      : 'drop-shadow(2px 3px 2px rgba(26, 18, 8, 0.35))',
    transition: 'transform 0.2s ease',
  };

  const icon = asset && !imgFailed ? (
    <img
      src={asset}
      alt={label}
      onError={() => setImgFailed(true)}
      style={{ width: dim, height: dim, objectFit: 'contain' }}
    />
  ) : (
    <SvgPlaceholder label={label} active={active} dim={dim} />
  );

  if (isSmall) {
    return <span style={style}>{icon}</span>;
  }

  return (
    <a href={href} aria-label={label} style={style}>
      {icon}
    </a>
  );
}
