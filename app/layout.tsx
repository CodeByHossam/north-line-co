import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { companyDetails } from "@/lib/content";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const siteDescription = `${companyDetails.description} Static demonstration site; verified contact details and project records are available on request.`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | Construction for the people who use the space`,
    template: `%s | ${SITE_NAME}`,
  },
  description: siteDescription,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: SITE_NAME,
    description: companyDetails.description,
    url: "/",
    images: [
      {
        url: "/img/hero-site.jpg",
        width: 1600,
        height: 1067,
        alt: "Steel framing and scaffolding on an active construction site",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description: siteDescription,
    images: ["/img/hero-site.jpg"],
  },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b2545",
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
