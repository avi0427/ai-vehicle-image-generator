import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ConfigProvider } from "@/context/ConfigContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ForgeAI - AI Vehicle Image Generator",
  description:
    "Configure your dream vehicle and generate stunning photorealistic images with AI. Forge Your Dream Vehicle with AI.",
  keywords: [
    "AI vehicle generator",
    "car configurator",
    "AI image generation",
    "vehicle visualization",
    "automotive AI",
  ],
  openGraph: {
    title: "ForgeAI - AI Vehicle Image Generator",
    description:
      "Configure your dream vehicle and generate stunning photorealistic images with AI.",
    type: "website",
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
  data-scroll-behavior="smooth"
  className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
>
      <body className="min-h-full flex flex-col bg-black text-white">
        <ConfigProvider>{children}</ConfigProvider>
      </body>
    </html>
  );
}
