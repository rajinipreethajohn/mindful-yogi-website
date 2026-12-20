import type { Metadata } from "next";
import Footer from "@/components/Footer";
import "./globals.css";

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
    <html lang="en">
      <head>
        <link
          rel="preconnect"
          href="https://fonts.googleapis.com"
          crossOrigin="anonymous"
        />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&display=swap"
          rel="stylesheet"
        />
      </head>

      <body>
        {children}
        <Footer />
      </body>
    </html>
  );
}
