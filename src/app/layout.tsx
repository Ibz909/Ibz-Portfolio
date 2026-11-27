import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import { BackgroundGeometry } from "@/components/layout/BackgroundGeometry";
import { Footer } from "@/components/layout/Footer";
import { Dock } from "@/components/navigation/Dock";
import { Overlays } from "@/components/overlays/Overlays";
import { site } from "@/config/site";
import { OverlayProvider } from "@/providers/OverlayProvider";
import { ThemeProvider } from "@/providers/ThemeProvider";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s · ${site.name}` },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name }],
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_GB",
    title: site.title,
    description: site.description,
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0b1322" },
    { media: "(prefers-color-scheme: light)", color: "#f5f7fa" },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en-GB"
      // Lets Next.js turn smooth scrolling off during route changes.
      data-scroll-behavior="smooth"
      className={`dark ${geistSans.variable} ${geistMono.variable} antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-dvh">
        <ThemeProvider>
          <OverlayProvider>
            <a
              href="#main"
              className="sr-only z-50 rounded-md bg-button px-4 py-2 text-on-button focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
            >
              Skip to content
            </a>
            <BackgroundGeometry />
            <Dock />
            <main id="main" tabIndex={-1} className="outline-none">
              {children}
            </main>
            <Footer />
            <Overlays />
          </OverlayProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
