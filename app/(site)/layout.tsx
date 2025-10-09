"use client";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Lines from "@/components/Lines";
import ScrollToTop from "@/components/ScrollToTop";
import { ThemeProvider } from "next-themes";
import { Inter } from "next/font/google";
import "../globals.css";
import { Suspense, memo } from "react";

// Optimize font loading with better performance settings
const inter = Inter({ 
  subsets: ["latin"],
  display: "swap",
  preload: true,
  variable: "--font-inter",
  fallback: ['system-ui', 'arial'],
  adjustFontFallback: false, // Prevent layout shift
});

import ToasterContext from "../context/ToastContext";

// Optimized loading component
const LoadingFallback = memo(() => (
  <div className="flex items-center justify-center min-h-screen" role="status" aria-label="Loading">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
    <span className="sr-only">Loading...</span>
  </div>
));

LoadingFallback.displayName = 'LoadingFallback';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Critical meta tags first */}
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, shrink-to-fit=no" />
        <meta name="theme-color" content="#3C50E0" />
        <meta name="msapplication-TileColor" content="#3C50E0" />
        <meta name="color-scheme" content="light dark" />
        
        {/* Performance critical preconnects */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://cdn.sanity.io" />
        
        {/* DNS prefetch for external resources */}
        <link rel="dns-prefetch" href="https://www.google-analytics.com" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        
        {/* Optimized favicon setup */}
        <link rel="icon" href="/favicon.ico" sizes="32x32" />
        <link rel="icon" type="image/png" sizes="32x32" href="/images/favicon/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/images/favicon/favicon-16x16.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/images/favicon/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
        
        {/* Critical resource preloads */}
        <link rel="preload" href="/images/logo/logo-light.svg" as="image" type="image/svg+xml" />
        <link rel="preload" href="/images/logo/logo-dark.svg" as="image" type="image/svg+xml" />
        
        {/* Performance and security optimizations */}
        <meta httpEquiv="x-dns-prefetch-control" content="on" />
        <meta name="format-detection" content="telephone=no" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        
        {/* Prevent FOUC (Flash of Unstyled Content) */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme') || 'light';
                  document.documentElement.classList.add(theme);
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className={`dark:bg-black ${inter.className} ${inter.variable} antialiased`}>
        <ThemeProvider
          enableSystem={false}
          attribute="class"
          defaultTheme="light"
          disableTransitionOnChange
          storageKey="theme"
        >
          <div className="relative min-h-screen">
            <Lines />
            <Header />
            <ToasterContext />
            <Suspense fallback={<LoadingFallback />}>
              <main className="relative z-1" id="main-content">
                {children}
              </main>
            </Suspense>
            <Footer />
            <ScrollToTop />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
