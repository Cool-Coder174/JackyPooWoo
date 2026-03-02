export const COLORS = {
  grass: {
    DEFAULT: '#2C4A1E',
    light: '#3D6B2A',
    dark: '#1A2E12',
  },
  cardboard: {
    DEFAULT: '#8B6914',
    light: '#C4A265',
    paper: '#D4B896',
  },
  ink: '#F5EDD8',
  inkDark: '#1A1208',
  sage: '#6B8C5A',
  clay: '#6B3A1F',
  moss: '#4A6741',
  lavender: {
    DEFAULT: '#C4B5FD',
    light: '#DDD6FE',
    dark: '#A78BFA',
  },
  mintGreen: '#86EFAC',
} as const;

export const glass = {
  background: 'rgba(255, 255, 255, 0.12)',
  border: 'rgba(255, 255, 255, 0.18)',
  shadow: '0 8px 32px rgba(0, 0, 0, 0.12)',
} as const;

export const spacing = {
  '1x': '8px',
  '2x': '16px',
  '3x': '24px',
  '4x': '32px',
  '5x': '40px',
  '6x': '48px',
  '7x': '56px',
  '8x': '64px',
} as const;

export const NAV_PAGES = ['about', 'support', 'schedule', 'shoutout', 'shop'] as const;
