import type { Metadata } from "next";
import { Geist_Mono, Instrument_Serif, Manrope } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Rentora — Find your perfect place to call home",
  description:
    "Explore a curated collection of verified rental homes, from city apartments to architectural villas. Transparent pricing, secure booking, and real people who care.",
  keywords: [
    "rental homes",
    "apartments for rent",
    "luxury villas",
    "house rentals",
    "Rentora",
  ],
  openGraph: {
    title: "Rentora — Find your perfect place to call home",
    description:
      "A calmer, more considered way to find a rental home. Browse verified properties, meet the owner, and book with confidence.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "h-full",
        manrope.variable,
        instrumentSerif.variable,
        geistMono.variable,
        "font-sans antialiased",
      )}
    >
      <body className="flex min-h-svh flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
