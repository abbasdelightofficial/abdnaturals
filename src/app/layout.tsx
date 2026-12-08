import type { Metadata } from "next";
import PendantNavbar from "@/components/PendantNavbar";
import { CartProvider } from "@/components/CartContext";
import ShoppingBagDrawer from "@/components/ShoppingBagDrawer";
import HairHelper from "@/components/HairHelper";
import "./globals.css";

export const metadata: Metadata = {
  title: "ABD Naturals | Natural Hair Care",
  description:
    "Simple, natural hair care made to keep your curls soft, healthy, and strong every day.",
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
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col antialiased bg-[#FAF7F0] text-[#1E2922] selection:bg-[#d8e8dc] selection:text-[#173a28]">
        <CartProvider>
          <PendantNavbar />
          {children}
          <ShoppingBagDrawer />
          <HairHelper />
        </CartProvider>
      </body>
    </html>
  );
}
