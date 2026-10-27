import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "West Caldwell Dental Arts | Family & Cosmetic Dentistry",
  description: "Local comparison route for the verified WCDA reference.",
  icons: {
    icon: [
      { url: "/brand/wcda-favicon.ico?v=20261026-2", type: "image/x-icon", sizes: "16x16 32x32 48x48" },
      { url: "/brand/wcda-favicon-16.png?v=20261026-2", type: "image/png", sizes: "16x16" },
      { url: "/brand/wcda-favicon-32.png?v=20261026-2", type: "image/png", sizes: "32x32" },
      { url: "/brand/wcda-favicon-48.png?v=20261026-2", type: "image/png", sizes: "48x48" },
      { url: "/brand/wcda-favicon-192.png?v=20261026-2", type: "image/png", sizes: "192x192" },
    ],
    apple: "/brand/wcda-apple-touch-icon.png?v=20261026-2",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <base href="/" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font -- Preserved from the original document head. */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap"
        />
        {/* eslint-disable-next-line @next/next/no-css-tags -- Raw original CSS must bypass Next CSS transforms. */}
        <link rel="stylesheet" href="/wcda-assets/css/plugins.css" />
        {/* eslint-disable-next-line @next/next/no-css-tags -- Original stylesheet order is part of the reference. */}
        <link rel="stylesheet" href="/wcda-assets/css/style.css" />
        {/* eslint-disable-next-line @next/next/no-css-tags -- Approved identity layer after immutable original. */}
        <link rel="stylesheet" href="/brand/theme.css" />
      </head>
      <body>{children}</body>
    </html>
  );
}
