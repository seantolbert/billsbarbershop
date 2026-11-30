import type { CSSProperties } from "react";
import type { Metadata, Viewport } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import theme from "@/config/theme.json";
import business from "@/config/business.json";
import { SmoothScroll } from "@/components/smooth-scroll";
import { PreviewBanner } from "@/components/preview-banner";

// Font families must be static imports for next/font; keep these in sync with theme.json `fonts`.
const heading = Source_Serif_4({ variable: "--font-heading", subsets: ["latin"], display: "swap" });
const body = Inter({ variable: "--font-body", subsets: ["latin"], display: "swap" });

const isProduction = process.env.VERCEL_ENV === "production";

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: business.seo.title,
  description: business.seo.description,
  robots: isProduction ? undefined : { index: false, follow: false },
  openGraph: {
    title: business.seo.title,
    description: business.seo.description,
    type: "website",
    images: [{ url: business.images.hero.src, alt: business.images.hero.alt }],
  },
};

export const viewport: Viewport = {
  themeColor: theme.colors.background,
};

function themeVars(): CSSProperties {
  const vars: Record<string, string> = {};
  for (const [key, value] of Object.entries(theme.colors)) vars[`--theme-${key}`] = value;
  for (const [key, value] of Object.entries(theme.radii)) vars[`--theme-radius-${key}`] = value;
  return vars as CSSProperties;
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" style={themeVars()} className={`${heading.variable} ${body.variable} antialiased`}>
      <body className="min-h-full">
        {!isProduction && <PreviewBanner name={business.name} />}
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
