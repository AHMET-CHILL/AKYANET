import type { Metadata, Viewport } from "next";
import { Geologica } from "next/font/google";
import { JsonLd } from "@/components/json-ld";
import { graph, organization, website } from "@/lib/schema";
import { SITE_URL, site } from "@/lib/site";
import "./globals.css";

const geologica = Geologica({
  variable: "--font-geologica",
  subsets: ["latin", "latin-ext"],
});

const TITLE = "AKYA Group | Kritik tesis altyapıları";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: site.description,
  applicationName: site.name,
  publisher: site.legalName,
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  openGraph: {
    title: TITLE,
    description: site.description,
    url: "/",
    siteName: site.name,
    locale: site.locale,
    type: "website",
    images: [{ url: site.ogImage, width: 1200, height: 630, alt: site.name }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: site.description, images: [site.ogImage] },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="tr" className={geologica.variable}>
      <body>
        <JsonLd data={graph(organization, website)} />
        {children}
      </body>
    </html>
  );
}
