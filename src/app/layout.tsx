import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import BodyEvents from "./components/BodyEvents";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ClipPath Studio – Advanced CSS Clip-Path Editor",
  description:
    "Create and customize CSS clip-path shapes with rounded corners, draggable points, and live preview. Supports triangle, polygon, circle, and more.",
  keywords: [
    "CSS clip-path",
    "clip-path editor",
    "CSS shape generator",
    "rounded polygon CSS",
    "interactive clip-path tool",
    "online CSS clip-path",
    "polygon editor",
    "CSS clip-path preview",
    "custom clip-path generator",
    "responsive clip-path tool"
  ],
  authors: [{ name: "Ritik Singh" }],
  creator: "Ritik Singh",
  openGraph: {
    title: "ClipPath Studio – Advanced CSS Clip-Path Editor",
    description: "Design and preview custom CSS clip-path shapes with rounded corners.",
    url: "https://roundclip.vercel.app",
    siteName: "ClipPath Studio",
    images: [
      {
        url: "https://roundclip.vercel.app/og-image.png",
        width: 1200,
        height: 630,
        alt: "ClipPath Studio Editor Preview",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
       <head>
        <link rel="canonical" href="https://roundclip.vercel.app" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#5b4de0" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebApplication",
              name: "ClipPath Studio",
              description:
                "Create and customize CSS clip-path shapes with rounded corners, draggable points, and live preview.",
              url: "https://roundclip.vercel.app",
              applicationCategory: "DeveloperApplication",
              operatingSystem: "All",
              creator: {
                "@type": "Person",
                name: "Ritik Singh",
              },
            }),
          }}
        />
      </head>
      <body
      
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <BodyEvents />
        {children}
      </body>
    </html>
  );
}
