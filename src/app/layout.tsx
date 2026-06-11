import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SnackSprint — Smart Vending Machines in Rwanda",
  description:
    "Rwanda's smartest vending network. Pay with MTN MoMo or Airtel Money, get your snacks instantly. Real-time monitoring, auto-refunds, and 24/7 availability.",
  keywords: ["vending machine", "Rwanda", "mobile money", "MTN MoMo", "Airtel Money", "smart vending"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geist.variable} scroll-smooth`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
