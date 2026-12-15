import type { Metadata, Viewport } from "next";
import { Inter_Tight } from "next/font/google";
import { IconSprite } from "@/components/Icons";
import "./globals.css";

const font = Inter_Tight({ subsets: ["latin"], weight: ["300", "400", "500", "600"], variable: "--font-inter-tight", display: "swap" });

export const metadata: Metadata = {
  title: "About Vaayu Culture | Stays, Culture, Food, Adventure",
  description: "Vaayu Culture is a travel and experiences community built around local stays, culture, food and adventure. Join as a traveller or become a host.",
  openGraph: { title: "Vaayu Culture", description: "Stays · Culture · Food · Adventure", type: "website" },
};
export const viewport: Viewport = { themeColor: "#f1ebe4", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={font.variable}>
      <body>
        <IconSprite />
        {children}
      </body>
    </html>
  );
}
