import type { Metadata } from "next";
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
      <body>{children}</body>
    </html>
  );
}
