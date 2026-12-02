import type { Metadata } from "next";
import { Barlow, Barlow_Condensed, IBM_Plex_Mono } from "next/font/google";
import { PurchaseFab } from "@/components/kit/purchase-fab";
import { Providers } from "@/components/providers";
import { SHOW_PURCHASE_BUTTON } from "@/lib/kit";
import "./globals.css";

const sans = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans-face",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
});

const display = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: {
    default: "AI Creator Studio",
    template: "%s · AI Creator Studio",
  },
  description: "The foundation of AI Creator Studio: a Next.js 16 starter with a design system, accounts, a database and an app frame.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${mono.variable} ${display.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full bg-background text-foreground">
        <Providers>{children}</Providers>
        {SHOW_PURCHASE_BUTTON ? <PurchaseFab /> : null}
      </body>
    </html>
  );
}
