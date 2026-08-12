import type { Metadata } from "next";
import { Inter, Playfair_Display, Space_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/ui/SmoothScroll";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Naganandita Arumugam | Electronics & Communication Engineer",
  description: "Portfolio of Naganandita Arumugam. ECE undergraduate specializing in AI, Machine Learning, Computer Vision, Embedded Systems, and IoT.",
  keywords: ["Naganandita Arumugam", "Electronics and Communication Engineering", "AI", "Machine Learning", "Deep Learning", "Computer Vision", "Embedded Systems", "IoT", "Portfolio"],
  authors: [{ name: "Naganandita Arumugam" }],
  creator: "Naganandita Arumugam",
  metadataBase: new URL("https://naganandita.dev"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://naganandita.dev",
    title: "Naganandita Arumugam | Electronics & Communication Engineer",
    description: "Portfolio of Naganandita Arumugam. ECE undergraduate specializing in AI, Machine Learning, Computer Vision, Embedded Systems, and IoT.",
    siteName: "Naganandita Arumugam Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Naganandita Arumugam | Electronics & Communication Engineer",
    description: "Portfolio of Naganandita Arumugam. ECE undergraduate specializing in AI, Machine Learning, Computer Vision, Embedded Systems, and IoT.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} ${spaceMono.variable} antialiased`}>
      <body className="font-sans bg-[#FAF8F5] text-[#1E1E1E] relative min-h-screen">
        {/* Ambient background blueprint grid layer */}
        <div className="fixed inset-0 bg-editorial-grid bg-editorial-grid-size pointer-events-none z-0" />
        
        {/* Cinematic noise texture layer */}
        <div className="noise-overlay" />

        {/* Global providers and layouts */}
        <SmoothScroll>
          <div className="relative z-10 w-full">
            {children}
          </div>
        </SmoothScroll>
      </body>
    </html>
  );
}
