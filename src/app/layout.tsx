import type { Metadata } from "next";
import { Playfair_Display, Manrope } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-heading",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "Yaana Sutra | Artisanal Handbags",
  description:
    "Discover Yaana Sutra’s artisanal handbags, crafted in small batches for collectors who love timeless design.",
  keywords: [
    "Yaana Sutra",
    "handbags",
    "luxury handbags",
    "artisanal bags",
    "handcrafted leather bags",
    "designer clutches",
  ],
  openGraph: {
    title: "Yaana Sutra | Artisanal Handbags",
    description:
      "Celebrate craftsmanship with Yaana Sutra's signature totes, clutches, and mini bags—made to elevate your every day.",
    url: "https://yaanasutra.com",
    siteName: "Yaana Sutra",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yaana Sutra | Artisanal Handbags",
    description:
      "Indulge in luxury handbags handcrafted for modern collectors. Explore the Yaana Sutra signature collections.",
  },
  icons: {
    icon: "/images/logo.png",
    shortcut: "/images/logo.png",
    apple: "/images/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${manrope.variable}`}>
      <body>{children}</body>
    </html>
  );
}