import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Geist, Geist_Mono } from "next/font/google";

import { Providers } from "@/app/providers";
import { getSiteURL } from "@/lib/site-url";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteURL = getSiteURL();

export const metadata: Metadata = {
  title: {
    default: "ChamaCore | Chama management software",
    template: "%s | ChamaCore",
  },
  description:
    "Manage Chama membership, contributions, shares, loans and payouts with role-based workflows and an auditable financial ledger.",
  applicationName: "ChamaCore",
  keywords: [
    "Chama management software",
    "Chama ledger",
    "savings group management",
    "group contributions",
    "Chama membership and loans",
  ],
  metadataBase: siteURL ?? undefined,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}