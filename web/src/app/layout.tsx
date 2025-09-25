import type { Metadata } from "next";
import { Playfair_Display, Lato } from "next/font/google";
import { MantineProvider, createTheme } from "@mantine/core";
import "@mantine/core/styles.css";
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

// Mantine v7 theme configuration
const theme = createTheme({
  primaryColor: 'blue',
  fontFamily: 'var(--font-body), system-ui, sans-serif',
  headings: {
    fontFamily: 'var(--font-heading), serif',
  },
});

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
        <MantineProvider theme={theme}>
          {children}
        </MantineProvider>
      </body>
    </html>
  );
}
