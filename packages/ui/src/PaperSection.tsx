import React, { type ReactNode } from 'react';
import { COLORS } from './tokens';

export interface PaperSectionProps {
  children: ReactNode;
  className?: string;
  torn?: boolean;
}

const NOISE_SVG =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.08'/%3E%3C/svg%3E";

const TORN_CLIP =
  'polygon(0% 4%, 3% 0%, 6% 3%, 10% 1%, 14% 4%, 18% 0%, 22% 3%, 27% 1%, 32% 4%, 37% 0%, 42% 3%, 48% 1%, 53% 4%, 58% 0%, 63% 3%, 68% 1%, 73% 4%, 78% 0%, 83% 3%, 88% 1%, 93% 4%, 97% 0%, 100% 3%, 100% 96%, 97% 100%, 93% 97%, 88% 100%, 83% 97%, 78% 100%, 73% 97%, 68% 100%, 63% 97%, 58% 100%, 53% 97%, 48% 100%, 42% 97%, 37% 100%, 32% 97%, 27% 100%, 22% 97%, 18% 100%, 14% 97%, 10% 100%, 6% 97%, 3% 100%, 0% 97%)';

export function PaperSection({ children, className, torn }: PaperSectionProps) {
  return (
    <section
      className={className}
      style={{
        position: 'relative',
        backgroundColor: COLORS.cardboard.paper,
        padding: torn ? '2.5rem 2rem' : '2rem',
        clipPath: torn ? TORN_CLIP : undefined,
        borderRadius: torn ? undefined : 12,
        border: torn ? undefined : `2px solid rgba(26, 18, 8, 0.08)`,
      }}
    >
      <div
        aria-hidden
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `url("${NOISE_SVG}")`,
          backgroundRepeat: 'repeat',
          opacity: 0.08,
          pointerEvents: 'none',
        }}
      />
      <div style={{ position: 'relative' }}>{children}</div>
    </section>
  );
}
