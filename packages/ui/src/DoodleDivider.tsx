import React from 'react';
import { COLORS } from './tokens';

export interface DoodleDividerProps {
  variant?: 'arrow' | 'sparkle' | 'wave';
  color?: string;
}

function WavePath({ color }: { color: string }) {
  return (
    <svg
      width="100%"
      height={32}
      viewBox="0 0 400 32"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ overflow: 'visible', display: 'block' }}
    >
      <path
        d="M0 16 C30 4, 60 28, 100 16 S170 4, 200 16 S270 28, 300 16 S370 4, 400 16"
        fill="none"
        stroke={color}
        strokeWidth={2.5}
        strokeLinecap="round"
      />
    </svg>
  );
}

function ArrowPath({ color }: { color: string }) {
  return (
    <svg
      width="100%"
      height={32}
      viewBox="0 0 400 32"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ overflow: 'visible', display: 'block' }}
    >
      <path
        d="M10 20 Q200 6, 370 16"
        fill="none"
        stroke={color}
        strokeWidth={2.5}
        strokeLinecap="round"
      />
      <path
        d="M358 8 L374 16 L356 22"
        fill="none"
        stroke={color}
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SparklePath({ color }: { color: string }) {
  const star = (cx: number, cy: number, r: number) => {
    const ir = r * 0.35;
    return `M${cx} ${cy - r} L${cx + ir} ${cy - ir} L${cx + r} ${cy} L${cx + ir} ${cy + ir} L${cx} ${cy + r} L${cx - ir} ${cy + ir} L${cx - r} ${cy} L${cx - ir} ${cy - ir} Z`;
  };

  return (
    <svg
      width="100%"
      height={32}
      viewBox="0 0 400 32"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ overflow: 'visible', display: 'block' }}
    >
      <path d={star(100, 16, 10)} fill={color} />
      <path d={star(200, 14, 7)} fill={color} />
      <path d={star(300, 18, 10)} fill={color} />
    </svg>
  );
}

export function DoodleDivider({ variant = 'wave', color = COLORS.sage }: DoodleDividerProps) {
  return (
    <div role="separator" style={{ width: '100%', lineHeight: 0 }}>
      {variant === 'wave' && <WavePath color={color} />}
      {variant === 'arrow' && <ArrowPath color={color} />}
      {variant === 'sparkle' && <SparklePath color={color} />}
    </div>
  );
}
