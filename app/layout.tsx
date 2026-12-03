// app/layout.tsx
// Shared by every page: the redesigned site (app/(site)), the blog and the admin.
// Only site-wide pieces live here (header, footer, organization schema, lead attribution);
// the redesign's animations, cursor and form/button styling are added in app/(site)/layout.tsx
// so the blog and admin keep their own look.
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/header";
import Footer from "@/components/footer";
import ButtonHoverEffect from "@/components/ButtonHoverEffect";
import LeadAttribution from "@/components/LeadAttribution";
import ClearFormsOnBack from "@/components/ClearFormsOnBack";
import ChristmasPopup from "@/components/christmas-popup";
import GooglePreferredSource from "@/components/GooglePreferredSource";
import SelectMenu from "@/components/SelectMenu";
import MotionProvider from "@/components/motion/MotionProvider";
import { JsonLd, SITE, organizationSchema, websiteSchema } from "@/libs/seo";

const inter = Inter({ subsets: ["latin"] });

// Site-wide defaults; every redesigned page sets its own title, description and canonical URL (libs/seo.tsx)
export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: SITE.name,
  description: SITE.description,
  applicationName: SITE.name,
  publisher: SITE.name,
  formatDetection: { telephone: false, email: false, address: false },
  openGraph: { type: "website", siteName: SITE.name, locale: "en_US", url: SITE.url, title: SITE.name, description: SITE.description },
  twitter: { card: "summary_large_image", title: SITE.name, description: SITE.description },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  icons: {
    icon: "/prime nav.png",
  },
  verification: {
    google: "zHjdHSKtEvqSF2N1WK0PqpAkHvwc-qXkrNb8CGT5xS8",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-MSCWW9N4"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`,
          }}
        />
        {/* Clarity tracking code for https://primetherapybilling.com/ */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(c,l,a,r,i,t,y){
    c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
    t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i+"?ref=bwt";
    y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window, document, "clarity", "script", "znc1w5s1m2");`,
          }}
        />
      </head>
      <body className={inter.className}>
        {/* The organization and website, referenced by every page's own structured data */}
        <JsonLd data={{ "@context": "https://schema.org", "@graph": [organizationSchema(), websiteSchema()] }} />
        <MotionProvider>
          {/* .site-fx turns on the redesign's button and field styling (globals.css); display: contents keeps the fixed header and footer laid out as before */}
          <div className="site-fx contents">
            <Header />
          </div>
          <main>{children}</main>
          <div className="site-fx contents">
            <Footer />
          </div>
          <ButtonHoverEffect />
          <LeadAttribution />
          {/* Back from the thank-you page shows empty forms, not the details just sent */}
          <ClearFormsOnBack />
          {/* Christmas offer popup: on load, 15s after closing, then every 30s, until a form is sent */}
          <ChristmasPopup />
          {/* "Add as a preferred source on Google" badge on the right edge */}
          <GooglePreferredSource />
          {/* Form dropdown lists in the site orange with 12px corners (see components/SelectMenu.tsx) */}
          <SelectMenu />
        </MotionProvider>
      </body>
    </html>
  );
}
