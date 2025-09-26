import type { Metadata } from "next";
import { Playfair_Display, Lato } from "next/font/google";
import { NextUIProvider } from "@nextui-org/react";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["300", "400", "700", "900"],
  display: "swap",
});

// NextUI theme configuration
const nextUITheme = {
  colors: {
    primary: {
      50: '#f0f4ff',
      100: '#e0e7ff',
      200: '#c7d2fe',
      300: '#a5b4fc',
      400: '#818cf8',
      500: '#4362FF',
      600: '#6366f1',
      700: '#4f46e5',
      800: '#4338ca',
      900: '#3730a3',
      DEFAULT: '#4362FF',
      foreground: '#ffffff',
    },
    secondary: {
      50: '#faf5ff',
      100: '#f3e8ff',
      200: '#e9d5ff',
      300: '#d8b4fe',
      400: '#c084fc',
      500: '#7530FF',
      600: '#9333ea',
      700: '#7c3aed',
      800: '#6b21a8',
      900: '#581c87',
      DEFAULT: '#7530FF',
      foreground: '#ffffff',
    },
    accent: {
      50: '#ecfdf5',
      100: '#d1fae5',
      200: '#a7f3d0',
      300: '#6ee7b7',
      400: '#34d399',
      500: '#039855',
      600: '#059669',
      700: '#047857',
      800: '#065f46',
      900: '#064e3b',
      DEFAULT: '#039855',
      foreground: '#ffffff',
    },
  },
};

export const metadata: Metadata = {
  title: {
    default: "Expajo - Luxury Travel Experiences",
    template: "%s · Expajo",
  },
  description: "Discover curated luxury travel experiences worldwide. Premium packages, secure bookings, and unforgettable journeys.",
  keywords: ["luxury travel", "travel packages", "premium experiences", "travel booking"],
  authors: [{ name: "Expajo Team" }],
  creator: "Expajo",
  publisher: "Expajo",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    title: "Expajo - Luxury Travel Experiences",
    description: "Discover curated luxury travel experiences worldwide. Premium packages, secure bookings, and unforgettable journeys.",
    siteName: "Expajo",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Expajo - Luxury Travel Experiences",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Expajo - Luxury Travel Experiences",
    description: "Discover curated luxury travel experiences worldwide. Premium packages, secure bookings, and unforgettable journeys.",
    images: ["/og-image.jpg"],
    creator: "@expajo",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  manifest: "/manifest.webmanifest",
  icons: [
    { rel: "icon", url: "/icons/icon-192.png" },
    { rel: "apple-touch-icon", url: "/icons/icon-192.png" },
    { rel: "icon", url: "/icons/maskable-icon-192.png", sizes: "192x192" },
  ],
};

export const viewport = {
  themeColor: "#4362FF",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${lato.variable}`}>
      <body className="antialiased bg-bg-1 text-gray-900 min-h-screen font-body">
        <NextUIProvider>
          {children}
        </NextUIProvider>
      </body>
    </html>
  );
}
