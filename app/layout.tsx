import type { Metadata, Viewport } from "next";
import { Sora, Inter, Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";

// Bold, rounded, geometric display face — matches the reference portfolio's headline style
const display = Sora({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["600", "700", "800"],
});

// Expressive accent face for the hero name, stat numbers & badge headlines
const accent = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-accent",
  weight: ["500", "600", "700"],
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"],
});

// Used for eyebrows, badges, labels & stat captions — clean tracked sans (not monospace),
// matching the reference portfolio's small uppercase labels
const mono = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sunitha-kadakal-portfolio.vercel.app"),
  title: "Sunitha Kadakal — AI/ML Engineer, Computer Vision & GenAI",
  description:
    "Sunitha Kadakal — AI/ML Engineer specializing in computer vision, image segmentation, drift detection, and production ML systems on Azure. Building deep learning pipelines at GSK GCC.",
  keywords: [
    "Sunitha Kadakal",
    "AI Engineer",
    "Machine Learning Engineer",
    "Computer Vision Engineer",
    "Image Segmentation",
    "PyTorch",
    "GenAI",
    "LLM",
    "Azure ML",
    "MLOps",
  ],
  authors: [{ name: "Sunitha Kadakal" }],
  openGraph: {
    title: "Sunitha Kadakal — AI/ML Engineer",
    description:
      "Computer Vision · LLM & GenAI Systems · MLOps. Building production deep learning pipelines for pharmaceutical imaging at GSK GCC.",
    url: "https://sunitha-kadakal-portfolio.vercel.app",
    siteName: "Sunitha Kadakal Portfolio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sunitha Kadakal — AI/ML Engineer",
    description: "Computer Vision · LLM & GenAI Systems · MLOps",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#050912",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable} ${accent.variable}`}>
      <body className="bg-ink text-paper antialiased grain">{children}</body>
    </html>
  );
}
