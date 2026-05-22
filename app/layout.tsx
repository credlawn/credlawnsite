import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Credlawn Group | Technology • Brands • Distribution • Financial Solutions",
  description: "Credlawn Group is a technology-first business group operating across software development, AI lead generation, consumer brands, electronics distribution, and financial services.",
  keywords: ["Credlawn Group", "Technology solutions", "ME Bike", "Oxeeo cosmetics", "Electronics distribution", "Financial services", "Credit card loan facilitation", "AI lead systems"],
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} scroll-smooth h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-brand-navy antialiased">
        {children}
      </body>
    </html>
  );
}
