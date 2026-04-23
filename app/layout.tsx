import type { Metadata } from "next";
import { Cormorant_Garamond, Noto_Serif_JP, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const notoJP = Noto_Serif_JP({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700", "900"],
  variable: "--font-noto-jp",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Batmagnai Munkhnasan · Developer Portfolio",
  description:
    "Batmagnai Munkhnasan — developer & interface designer drawing restrained software the way a brush draws breath.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${notoJP.variable} ${jetbrains.variable}`}>
      <body className="loading">{children}</body>
    </html>
  );
}
