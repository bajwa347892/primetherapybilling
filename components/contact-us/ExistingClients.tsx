import { BUSINESS_PHONE } from "@/config/contact";
import CtaBanner from "@/components/group-practices/CtaBanner";

// SECTION 6: EXISTING CLIENTS (ALREADY BILLING WITH PRIME)
// The site's mid-page CTA banner (components/group-practices/CtaBanner.tsx): purple box with two soft white arcs in
// the corners, the eyebrow pill, a white heading with its last words in coral, and the description with the phone link.
// No button: the phone number in the text is the action.
export default function ExistingClients() {
  return (
    <section className="bg-white px-4 pt-0 pb-[clamp(48px,7vw,60px)] sm:px-6 lg:px-8">
      <CtaBanner
        className="font-body"
        eyebrow="Existing Clients"
        highlight="Billing With Prime"
        description={
          <>
            Your account manager is your direct line. If you don&apos;t have that number handy, call{" "}
            <a
              href={BUSINESS_PHONE.href}
              className="font-semibold text-[#ff8a7a] underline underline-offset-4 whitespace-nowrap"
            >
              {BUSINESS_PHONE.display}
            </a>{" "}
            and we&apos;ll route you before you finish explaining.
          </>
        }
      >
        Already Billing With Prime?
      </CtaBanner>
    </section>
  );
}
