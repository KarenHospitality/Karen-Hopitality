import type { Metadata } from "next";
import { Cinzel, Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { site } from "@/data/site";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-display",
  display: "swap",
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["italic"],
  variable: "--font-accent",
  display: "swap",
});

const defaultTitle =
  "Karen Hospitality — Restaurant Staffing, Chefs from India & Opening Support";
const socialTitle =
  "Karen Hospitality — Your Partner At Every Stage Of Your Restaurant";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    template: "%s | Karen Hospitality",
    default: defaultTitle,
  },
  description: site.description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.url,
    siteName: site.name,
    title: socialTitle,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: socialTitle,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${cinzel.variable} ${cormorantGaramond.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-ivory text-ink font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
