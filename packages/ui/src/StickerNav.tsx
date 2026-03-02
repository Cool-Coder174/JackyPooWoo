import React from 'react';
import { NAV_PAGES } from './tokens';
import { StickerButton } from './StickerButton';

export interface StickerNavProps {
  active: string;
}

const focusClasses =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lavender-dark focus-visible:ring-offset-2 focus-visible:rounded-full';

export function StickerNav({ active }: StickerNavProps) {
  return (
    <>
      {/* Desktop: sticky top glass bar */}
      <nav
        role="navigation"
        aria-label="Main navigation"
        className="hidden md:flex fixed top-0 left-0 right-0 h-16 z-50 bg-[var(--glass-bg)] backdrop-blur-glass border-b border-[var(--glass-border)] items-center justify-between px-6"
        style={{ boxShadow: 'var(--glass-shadow)' }}
      >
        <a
          href="/about"
          className={`font-fredoka font-bold text-xl text-inkDark ${focusClasses}`}
        >
          JackyPooWoo
        </a>

        <div className="flex items-center gap-2">
          {NAV_PAGES.map((page) => (
            <a
              key={page}
              href={`/${page}`}
              className={`${
                active === page
                  ? 'bg-lavender/30 text-inkDark font-semibold'
                  : 'text-inkDark/70 hover:text-inkDark hover:bg-inkDark/5'
              } rounded-full px-4 py-1.5 transition-all duration-150 capitalize hover:-translate-y-0.5 ${focusClasses}`}
            >
              {page}
            </a>
          ))}

          <a
            href="https://twitch.tv/jackypooWoo"
            target="_blank"
            rel="noopener noreferrer"
            className={`flex items-center gap-1.5 bg-lavender-dark text-white rounded-full px-4 py-1.5 font-semibold hover:bg-lavender hover:-translate-y-0.5 transition-all duration-150 ml-2 ${focusClasses}`}
          >
            <span className="w-2 h-2 rounded-full bg-mintGreen animate-pulse" />
            Watch Live
          </a>
        </div>
      </nav>

      {/* Mobile: fixed bottom tab bar */}
      <nav
        role="navigation"
        aria-label="Mobile navigation"
        className="flex md:hidden fixed bottom-0 left-0 right-0 z-50 bg-[var(--glass-bg)] backdrop-blur-glass border-t border-[var(--glass-border)] flex-row items-center justify-around"
        style={{ height: 80, boxShadow: 'var(--glass-shadow)' }}
      >
        {NAV_PAGES.map((page) => (
          <a
            key={page}
            href={`/${page}`}
            className={`flex flex-col items-center gap-0.5 py-1.5 ${
              active === page
                ? 'text-inkDark font-semibold'
                : 'text-inkDark/60'
            } ${focusClasses}`}
          >
            <StickerButton
              label={page}
              href={`/${page}`}
              asset={`/nav/${page}.png`}
              active={active === page}
              size="small"
            />
            <span className="text-[10px] capitalize leading-tight">
              {page}
            </span>
          </a>
        ))}
      </nav>
    </>
  );
}
