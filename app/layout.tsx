import type React from "react";
import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { Suspense } from "react";
import { ThemeProvider } from "@/components/theme-provider";
import dynamic from "next/dynamic";

// Client components
import NavBar from "@/components/nav-bar";
const ModelViewerScripts = dynamic(() => import("@/components/ModelViewerScripts"), { ssr: false });

export const metadata: Metadata = {
  title: "TripGo",
  description: "Plan your trips easily with TripGo",
  generator: "v0.app",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} min-h-screen flex flex-col`}>
        <ModelViewerScripts />
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Suspense fallback={<div>Loading...</div>}>
            <NavBar />
            <main className="mx-auto w-full max-w-7xl px-4 py-6 flex-1">{children}</main>
          </Suspense>
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  );
}
