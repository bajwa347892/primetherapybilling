import Hero from "@/components/group-practices/Hero";
import Scorecard from "@/components/group-practices/Scorecard";
import WhatsIncluded from "@/components/group-practices/WhatsIncluded";
import JoinsExits from "@/components/group-practices/JoinsExits";
import MultiLocation from "@/components/group-practices/MultiLocation";
import Switching from "@/components/group-practices/Switching";
import FAQ from "@/components/group-practices/FAQ";
import ClosingCTA from "@/components/group-practices/ClosingCTA";
import { PageSchema, pageMetadata, serviceSchema } from "@/libs/seo";
import { BILLING_RATE_MIN, formatPct } from "@/config/pricing";

const PAGE = {
  title: "Group Practice Billing Services for Therapy Groups | Prime",
  description:
    `Group practice billing and credentialing for PT, OT, SLP, ABA, and mental health groups. 98.7% clean claims, one rate for every office, from ${formatPct(BILLING_RATE_MIN)}.`,
  path: "/group-practices",
};

export const metadata = pageMetadata(PAGE);

export default function GroupPracticesPage() {
  return (
    <div className="therapy-fonts">
      <PageSchema
        {...PAGE}
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Group Practices", path: PAGE.path },
        ]}
        extra={[
          serviceSchema({
            name: "Group Practice Billing Services",
            description: PAGE.description,
            path: PAGE.path,
            serviceType: "Group practice billing and credentialing",
          }),
        ]}
      />
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,700&family=Google+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&display=swap" precedence="default" />
      <style>{`
        /* Same families as the home page: Google Sans for body text, Montserrat for headings */
        .therapy-fonts,
        .font-body {
          font-family: 'Google Sans', 'Product Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
        }
        .font-heading {
          font-family: 'Montserrat', sans-serif;
        }
        html { scroll-behavior: smooth; }
      `}</style>

      {/* SECTION 1: HERO + REQUEST A QUOTE FORM + STATS (one layout; the form lives inside Hero) */}
      <Hero />

      {/* SECTION 2: BUYER'S SCORECARD (#how-to-choose) */}
      <Scorecard />

      {/* SECTION 3: WHAT'S INCLUDED */}
      <WhatsIncluded />

      {/* SECTION 4: JOINS AND EXITS (#group-problems) */}
      <JoinsExits />

      {/* SECTION 5: MULTI-LOCATION (#multi-location) */}
      <MultiLocation />

      {/* SECTION 6: HOW SWITCHING WORKS (#switching) */}
      <Switching />

      {/* SECTION 7: FAQ (FAQPage schema) */}
      <FAQ />

      {/* SECTION 8: CLOSING CTA BAND */}
      <ClosingCTA />
    </div>
  );
}
