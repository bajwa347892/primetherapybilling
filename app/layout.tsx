// app/layout.tsx
// Shared by every page: the redesigned site (app/(site)), the blog and the admin.
// Only site-wide pieces live here (header, footer, organization schema, lead attribution);
// the redesign's animations, cursor and form/button styling are added in app/(site)/layout.tsx
// so the blog and admin keep their own look.
import type { Metadata } from "next";
import Script from "next/script";
import { Google_Sans, Inter, Montserrat } from "next/font/google";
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
// The redesign's fonts, served by the site itself instead of a render-blocking Google Fonts stylesheet.
// Pages use them through these CSS variables: Montserrat for headings, Google Sans for body text.
const montserrat = Montserrat({ subsets: ["latin"], style: ["normal", "italic"], display: "swap", variable: "--font-montserrat" });
const googleSans = Google_Sans({ subsets: ["latin"], style: ["normal", "italic"], display: "swap", variable: "--font-google-sans" });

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
  // Favicon: app/favicon.ico and app/icon.png (the Prime "P"), added to every page by Next.js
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
    <html lang="en" className={`${montserrat.variable} ${googleSans.variable}`} suppressHydrationWarning>
      <head>
        {/* Google Tag Manager data layer: set up straight away so nothing pushed before the tag loads is lost */}
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`,
          }}
        />
      </head>
      <body className={inter.className}>
        {/* The organization and website, referenced by every page's own structured data */}
        <JsonLd data={{ "@context": "https://schema.org", "@graph": [organizationSchema(), websiteSchema()] }} />
        {/* Tracking loads once the page has finished loading, so it never delays what visitors see */}
        <Script id="gtm" src="https://www.googletagmanager.com/gtm.js?id=GTM-MSCWW9N4" strategy="lazyOnload" />
        {/* Clarity tracking code for https://primetherapybilling.com/ */}
        <Script id="clarity" strategy="lazyOnload">
          {`(function(c,l,a,r,i,t,y){
    c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
    t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i+"?ref=bwt";
    y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window, document, "clarity", "script", "znc1w5s1m2");`}
        </Script>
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
          {/* Christmas offer popup: on the first scroll/tap/mouse move, 15s after closing, then every 30s, until a form is sent */}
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
