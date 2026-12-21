import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Hanken_Grotesk,
  Tiro_Devanagari_Sanskrit,
} from "next/font/google";
import Footer from "@/components/Footer";
import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const body = Hanken_Grotesk({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

const sanskrit = Tiro_Devanagari_Sanskrit({
  subsets: ["devanagari", "latin", "latin-ext"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-sanskrit",
  display: "swap",
});

const socialDescription =
  "Rooted in ancient wisdom. Informed by modern science. Lived mindfully.";

const socialImage = {
  url: "https://mindful-yogi.netlify.app/og-image.png",
  width: 1200,
  height: 630,
  alt: "Mindful Yogi’s Yoga, beyond the mat artwork with a line drawing of a person in tree pose.",
};

export const metadata: Metadata = {
  title: "Mindful Yogi",
  description:
    "Yoga for steadiness, strength, breath, and everyday inner balance.",
  openGraph: {
    type: "website",
    title: "Mindful Yogi",
    description: socialDescription,
    images: [socialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mindful Yogi",
    description: socialDescription,
    images: [socialImage],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${sanskrit.variable}`}
    >
      <body>
        {children}
        <Footer />
      </body>
    </html>
  );
}
