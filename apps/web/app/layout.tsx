import type { Metadata } from "next";
import { Nunito, Fredoka } from "next/font/google";
import { NavWrapper } from "./_components/NavWrapper";
import "./globals.css";

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-nunito",
});

const fredoka = Fredoka({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-fredoka",
});

export const metadata: Metadata = {
  title: "JackyPooWoo",
  description:
    "JackyPooWoo — Twitch streamer hub. Schedule, shoutouts, merch, and ways to support the stream.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${nunito.variable} ${fredoka.variable}`}>
      <body>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:bg-cardboard-paper focus:text-inkDark focus:px-4 focus:py-2 focus:rounded-lg focus:border-2 focus:border-inkDark focus:shadow-md focus:font-bold"
        >
          Skip to content
        </a>
        <NavWrapper />
        <main id="main-content" className="md:pl-24 pb-20 md:pb-0 min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}
