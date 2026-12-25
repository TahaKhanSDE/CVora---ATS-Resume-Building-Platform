import type { Metadata } from "next";
import type { ReactNode } from "react";

import { StudioShell } from "@/components/StudioShell";

import "./globals.css";

export const metadata: Metadata = {
  title: "TRUTH//PRINT — Honest ATS resumes",
  description: "Build ATS-ready resumes without fabricating experience.",
  manifest: "/manifest.json"
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en-IN">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <StudioShell>{children}</StudioShell>
      </body>
    </html>
  );
}
