import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ABD Naturals | African Botanical Apothecary",
  description: "Thoughtfully developed botanical hair care designed to support your natural hair journey through artisanal efficacy.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen antialiased bg-[#FAF7F0] text-[#1E2922]">
        {children}
      </body>
    </html>
  );
}
