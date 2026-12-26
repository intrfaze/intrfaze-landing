import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { JsonLd } from "@/components/ui/json-ld";
import { site } from "@/content/site";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Conversion-first design & dev`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
};

export const viewport: Viewport = { themeColor: "#04190e" };

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  url: site.url,
  description: site.description,
  telephone: site.phone.label,
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "124 City Road",
    addressLocality: "London",
    postalCode: "EC1V 2NX",
    addressCountry: "GB",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className={`${geist.variable} antialiased`}>
      <body>
        <a
          href="#main"
          className="absolute top-2 left-2 z-50 -translate-y-20 bg-white px-4 py-2 text-body text-ink focus:translate-y-0"
        >
          Skip to content
        </a>
        <SmoothScroll />
        <SiteHeader />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <SiteFooter />
        <MobileMenu />
        <JsonLd data={organizationSchema} />
      </body>
    </html>
  );
}
