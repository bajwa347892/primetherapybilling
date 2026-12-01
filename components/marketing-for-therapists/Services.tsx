import type { ReactNode } from "react";
import CtaBanner from "@/components/group-practices/CtaBanner";
import { CallCtaActions } from "@/components/services/occupational-therapy/ui";
import HoverRevealCards from "@/components/services/HoverRevealCards";
import { CONSULT_ANCHOR, Eyebrow, ExtLink, H2, Section, TextLink } from "./shared";

const SERVICES: { title: string; button: string; body: ReactNode }[] = [
  {
    title: "Web Design and Development",
    button: "Plan My Website",
    body: <>Your website is where a referral or a search turns into a phone call. We design and develop mobile-first sites with a page for each service, a list of plans you accept, secure contact forms, and online booking.</>,
  },
  {
    title: "SEO for Therapists",
    button: "Grow My Search Traffic",
    body: (
      <>
        SEO puts your practice in front of people searching for care, like &ldquo;pediatric OT near me&rdquo; or &ldquo;therapist who takes Aetna.&rdquo; Pages target the conditions you treat, the ages you see, the areas you serve, and the plans you accept. Local SEO for therapists also depends on matching name, address, and phone details on every listing.
      </>
    ),
  },
  {
    title: "Google Business Profile",
    button: "Fix My Google Profile",
    body: (
      <>
        Google Maps shows your Business Profile when someone nearby searches for therapy, so it needs to be complete and accurate. Our team sets the categories, services, hours, and photos, then keeps them current. Where your ethics code allows review requests, they follow{" "}
        <ExtLink href="https://support.google.com/contributionpolicy/answer/7400114">Google&apos;s policy</ExtLink>: no payment or discounts for reviews, and no asking only happy patients.
      </>
    ),
  },
  {
    title: "Insurance Directory Listings",
    button: "Update My Listings",
    body: (
      <>
        For insured patients, a health plan&apos;s provider directory is often the first stop. Under the{" "}
        <ExtLink href="https://www.law.cornell.edu/uscode/text/42/300gg-115">No Surprises Act</ExtLink>, commercial plans must verify those listings at least every 90 days, and providers must report changes. We keep your directory and Psychology Today listings matched to your{" "}
        <TextLink href="/insurance-credentialing-for-therapists">credentialing records</TextLink>.
      </>
    ),
  },
  {
    title: "Content and Social",
    button: "Plan My Content",
    body: <>Blog posts, organic social media, and email newsletters keep your practice visible between the first search and the booked visit. Posts never show identifiable patients, and HIPAA-compliant email marketing runs only through platforms that sign a BAA.</>,
  },
  {
    title: "Google Ads",
    button: "Start My Google Ads",
    body: (
      <>
        Google Ads can place your practice above the regular search results for high-intent searches. Health is a sensitive category in{" "}
        <ExtLink href="https://support.google.com/adspolicy/answer/143465">Google&apos;s ad policy</ExtLink>, so therapy ads can&apos;t use remarketing or your own patient lists. Campaigns target what people search, such as &ldquo;speech therapy that takes Medicaid.&rdquo;
      </>
    ),
  },
  {
    title: "Meta Ads",
    button: "Start My Meta Ads",
    body: <>Meta ads on Facebook and Instagram reach people before they start searching. They suit parent-facing services like ABA and pediatric speech, and they help with recruiting clinicians. We set up conversion tracking so no patient health information is sent to Meta.</>,
  },
  {
    title: "AI Search (AEO and GEO)",
    button: "Get Found in AI Search",
    body: <>Answer engine optimization (AEO) and generative engine optimization (GEO) aim to get your practice named in AI answers from Google, ChatGPT, and Bing Copilot. Our team writes pages that answer patient questions directly and keeps your practice details identical across every listing those tools read.</>,
  },
];

// SECTION 2: SERVICES, then its CTA banner
export default function Services() {
  return (
    <Section id="services" tint>
      <div className="mb-3 sm:mb-4">
        <Eyebrow>What&apos;s Included</Eyebrow>
      </div>
      <H2 className="text-center max-w-[1000px]">
        <span className="text-[#d95959]">Insurance-Aware</span> Marketing Services for Therapy Practices
      </H2>
      <div className="max-w-[1100px] mt-[15px] mb-[30px] space-y-3 text-center text-gray-700 text-[16px] md:text-[18px] leading-[1.6]">
        <p>
          When a parent searches for a speech therapist, or a physician looks for a PT to refer to, your marketing decides whether they find you. Our marketing for therapists covers every step from that first search to a booked first visit.
        </p>
        <p>
          Prime Therapy Billing is a therapy-only billing and credentialing company serving PT, OT, SLP, ABA, and mental health practices nationwide. Every campaign starts with your payer list, so keywords and listings match the plans you&apos;re in network with.
        </p>
      </div>

      {/* Same image cards as the billing service pages: title over the photo, details and button on hover */}
      <div className="w-full">
        {/* equalRows: both rows the same height, so all eight cards are the same size */}
        <HoverRevealCards
          equalRows
          label="Marketing services for therapy practices"
          cards={SERVICES.map((service) => ({
            key: service.title,
            title: service.title,
            label: service.title,
            description: service.body,
            href: CONSULT_ANCHOR,
            buttonLabel: service.button,
            // Card image: public/cards imgs/marketing/services/<card title>.webp
            image: `/cards%20imgs/marketing/services/${encodeURIComponent(service.title)}.webp`,
          }))}
        />
      </div>

      <CtaBanner
        className="mt-10"
        eyebrow="Free Consultation"
        aside={<CallCtaActions button="Help Me Choose a Service" href={CONSULT_ANCHOR} />}
      >
        Not sure which service to start with? Tell us your discipline and payer mix, and a specialist will point you to{" "}
        <span className="text-[#d95959]">the one that fits</span> your practice first.
      </CtaBanner>
    </Section>
  );
}
