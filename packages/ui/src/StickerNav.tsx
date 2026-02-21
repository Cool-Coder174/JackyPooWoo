import React from 'react';
import { NAV_PAGES } from './tokens';
import { StickerButton } from './StickerButton';

export interface StickerNavProps {
  active: string;
}

export function StickerNav({ active }: StickerNavProps) {
  return (
    <>
      {/* Desktop: fixed left column */}
      <nav
        role="navigation"
        aria-label="Main navigation"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: 96,
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 12,
          zIndex: 50,
          backgroundColor: 'rgba(212, 184, 150, 0.7)',
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
          borderRight: '2px solid rgba(26, 18, 8, 0.1)',
        }}
        className="hidden md:flex"
      >
        {NAV_PAGES.map((page) => (
          <StickerButton
            key={page}
            label={page}
            href={`/${page}`}
            asset={`/nav/${page}.png`}
            active={active === page}
          />
        ))}
      </nav>

      {/* Mobile: fixed bottom bar */}
      <nav
        role="navigation"
        aria-label="Mobile navigation"
        style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          width: '100%',
          height: 80,
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-around',
          zIndex: 50,
          backgroundColor: 'rgba(212, 184, 150, 0.85)',
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
          borderTop: '2px solid rgba(26, 18, 8, 0.1)',
        }}
        className="flex md:hidden"
      >
        {NAV_PAGES.map((page) => (
          <StickerButton
            key={page}
            label={page}
            href={`/${page}`}
            asset={`/nav/${page}.png`}
            active={active === page}
          />
        ))}
      </nav>
    </>
  );
}
