import type { Metadata } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import type { ReactNode } from "react";
import { Header } from "@/components/header";
import { Logo } from "@/components/logo";
import { company, getNav } from "@/content";
import { getSiteUrl, isIndexable } from "@/lib/site-mode";
import "./globals.css";

const font = localFont({ src: "../assets/archivo.woff2", weight: "400 800", variable: "--font", declarations: [{ prop: "font-stretch", value: "100% 125%" }] });
const description = "Construction and engineering in Liberia: building construction, civil works, renovation, planning and site supervision.";

export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  title: { default: `${company.name} | Construction and engineering in Liberia`, template: `%s | ${company.name}` },
  description,
  openGraph: { siteName: company.name, type: "website", locale: "en", images: [{ url: "/share.png", width: 1200, height: 630, alt: "You dream it. We build it. Echo Group of Companies" }] },
  twitter: { card: "summary_large_image" },
  verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
  robots: isIndexable() ? undefined : { index: false, follow: false },
};

const organization = {
  "@context": "https://schema.org", "@type": "Organization", name: company.name, url: getSiteUrl().toString(), sameAs: [company.facebook],
  address: { "@type": "PostalAddress", streetAddress: company.address[0], addressLocality: "Monrovia", addressCountry: "LR" },
  ...(company.phone && { telephone: company.phone }), ...(company.email && { email: company.email }),
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const nav = getNav();
  return (
    <html lang="en" className={font.variable}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header nav={nav} />
        <main id="main" tabIndex={-1} style={{ outline: "none" }}>{children}</main>
        <footer className="band foot" style={{ paddingBottom: 32 }}>
          <div className="g">
            <div className="st"><Link className="logo" href="/"><Logo light /></Link><p>{company.motto}</p></div>
            <div><h2 className="fh">Explore</h2>{nav.map(({ href, label }) => <div key={href}><Link href={href}>{label}</Link></div>)}</div>
            <div>
              <h2 className="fh">Office in Monrovia</h2>
              <p>{company.address[0]}<br />{company.address[1]}</p>
              {company.phone && <p><a href={`tel:${company.phone.replace(/[^+\d]/g, "")}`}>{company.phone}</a></p>}
              {company.email && <p><a href={`mailto:${company.email}`}>{company.email}</a></p>}
              <p style={{ marginTop: 12 }}><Link href="/contact">Request a quote</Link>{company.profile && <><br /><a href={company.profile} download>Company profile (PDF)</a></>}<br /><a href={company.facebook}>Facebook</a>{company.staffPortal && <><br /><a href={company.staffPortal}>Staff login</a></>}</p>
            </div>
          </div>
          <div className="end"><span>© 2026 {company.name}. All rights reserved.</span><span>Photographs and drawings are illustrative and do not show Echo projects.</span></div>
        </footer>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}
