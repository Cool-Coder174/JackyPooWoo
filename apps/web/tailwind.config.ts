import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "../../packages/ui/src/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        nunito: ['var(--font-nunito)', 'sans-serif'],
        fredoka: ['var(--font-fredoka)', 'sans-serif'],
      },
      colors: {
        grass: {
          DEFAULT: "#2C4A1E",
          light: "#3D6B2A",
          dark: "#1A2E12",
        },
        cardboard: {
          DEFAULT: "#8B6914",
          light: "#C4A265",
          paper: "#D4B896",
        },
        ink: "#F5EDD8",
        inkDark: "#1A1208",
        sage: "#6B8C5A",
        clay: "#6B3A1F",
        moss: "#4A6741",
        lavender: {
          DEFAULT: "#C4B5FD",
          light: "#DDD6FE",
          dark: "#A78BFA",
        },
        mintGreen: "#86EFAC",
        glass: {
          bg: "var(--glass-bg)",
          border: "var(--glass-border)",
          shadow: "var(--glass-shadow)",
        },
      },
      backdropBlur: {
        xs: "2px",
        sm: "4px",
        md: "8px",
        lg: "12px",
        xl: "16px",
        "2xl": "24px",
        glass: "16px",
      },
      borderRadius: {
        "xl-plus": "12px",
        "2xl-plus": "16px",
        "3xl-plus": "20px",
      },
    },
  },
  plugins: [],
};

export default config;
