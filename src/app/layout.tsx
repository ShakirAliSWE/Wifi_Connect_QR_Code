import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "WiFi Connect QR",
  description: "Easily generate a QR code to connect to your WiFi network.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`h-full dark ${inter.variable}`}>
      <body className="font-sans antialiased h-full bg-background">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
