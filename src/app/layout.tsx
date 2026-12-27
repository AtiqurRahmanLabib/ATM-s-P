import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Atikur Rahman — IT Support & Junior System Engineer",
    template: "%s | Atikur Rahman",
  },
  description:
    "Portfolio of Atikur Rahman, an IT Support & Junior System Engineer focused on Linux administration, networking, server setup, virtualization, and hands-on infrastructure labs.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Atikur Rahman",
    title: "Atikur Rahman — IT Support & Junior System Engineer",
    description:
      "Portfolio of Atikur Rahman, an IT Support & Junior System Engineer focused on Linux administration, networking, server setup, virtualization, and hands-on infrastructure labs.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Atikur Rahman — IT Support & Junior System Engineer",
    description:
      "Portfolio of Atikur Rahman, an IT Support & Junior System Engineer focused on Linux administration, networking, server setup, virtualization, and hands-on infrastructure labs.",
  },
};

export const viewport: Viewport = {
  themeColor: "#090E17",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-surface text-on-surface font-body antialiased selection:bg-primary selection:text-on-primary">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-[8px] focus:bg-primary focus:px-4 focus:py-2 focus:text-label-lg focus:text-on-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-surface"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content" tabIndex={-1} className="min-h-screen focus:outline-none">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
