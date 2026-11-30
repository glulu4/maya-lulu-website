import type { Metadata } from "next";
import { Cormorant_Garamond, Homemade_Apple, Pinyon_Script, Playfair_Display, Special_Elite } from "next/font/google";
import { site } from "@/lib/content";
import "./globals.css";

const script = Pinyon_Script({ weight: "400", subsets: ["latin"], variable: "--font-script" });
const serif = Cormorant_Garamond({ weight: ["400", "600"], style: ["normal", "italic"], subsets: ["latin"], variable: "--font-serif" });
const type = Special_Elite({ weight: "400", subsets: ["latin"], variable: "--font-type" });
const hand = Homemade_Apple({ weight: "400", subsets: ["latin"], variable: "--font-hand" });
const display = Playfair_Display({ weight: ["400", "700", "900"], subsets: ["latin"], variable: "--font-display" });

export const metadata: Metadata = {
  // makes the generated opengraph-image URL absolute, which link previews require
  metadataBase: new URL(site.url),
  title: `${site.name} — ${site.tagline}`,
  description: `${site.name}'s marketing portfolio: editorial, fashion and social content.`,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={[script, serif, type, hand, display].map((f) => f.variable).join(" ")}>
      <body>{children}</body>
    </html>
  );
}
