import type { Metadata, Viewport } from "next";
import { Source_Sans_3, Source_Serif_4, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const sourceSans = Source_Sans_3({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Orange Street",
    template: "%s | Orange Street",
  },
  description: "Weekly AI projects you can build yourself. Step-by-step tutorials from idea to working code.",
  keywords: ["AI", "coding", "projects", "tutorials", "Claude", "agents", "build"],
  authors: [
    { name: "Dan Plant" },
    { name: "Dave Hurley" },
  ],
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32-dark.png", sizes: "32x32", type: "image/png", media: "(prefers-color-scheme: dark)" },
      { url: "/favicon-16x16-dark.png", sizes: "16x16", type: "image/png", media: "(prefers-color-scheme: dark)" },
    ],
    shortcut: [
      { url: "/favicon.ico", type: "image/x-icon" },
      { url: "/favicon-dark.ico", type: "image/x-icon", media: "(prefers-color-scheme: dark)" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
      { url: "/apple-touch-icon-152x152.png", sizes: "152x152", type: "image/png" },
      { url: "/apple-touch-icon-120x120.png", sizes: "120x120", type: "image/png" },
      { url: "/apple-touch-icon-dark.png", sizes: "180x180", type: "image/png", media: "(prefers-color-scheme: dark)" },
      { url: "/apple-touch-icon-152x152-dark.png", sizes: "152x152", type: "image/png", media: "(prefers-color-scheme: dark)" },
      { url: "/apple-touch-icon-120x120-dark.png", sizes: "120x120", type: "image/png", media: "(prefers-color-scheme: dark)" },
    ],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://orange-street.com",
    siteName: "Orange Street",
    title: "Orange Street",
    description: "Weekly AI projects you can build yourself. Step-by-step tutorials from idea to working code.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Orange Street - Weekly AI projects you can build yourself",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Orange Street",
    description: "Weekly AI projects you can build yourself. Step-by-step tutorials from idea to working code.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  metadataBase: new URL("https://orange-street.com"),
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8f4ee" },
    { media: "(prefers-color-scheme: dark)", color: "#151310" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="manifest" href="/manifest-dark.json" media="(prefers-color-scheme: dark)" />
      </head>
      <body
        className={`${sourceSans.variable} ${sourceSerif.variable} ${jetbrainsMono.variable} antialiased min-h-screen flex flex-col`}
      >
        <Header />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
