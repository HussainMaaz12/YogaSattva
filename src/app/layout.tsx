import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope, Inter } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import "../styles/globals.css";

export const metadata: Metadata = {
  title: "YogaSattva | The Art of Ma",
  description: "A luxury yoga studio offering curated wellness journeys.",
};

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${manrope.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground font-body">
        {children}
        <Footer />
      </body>
    </html>
  );
}
