import CardIcon from "@/components/about-us/CardIcon";
import { SECTION_PADDING, SectionHeader, Accent } from "@/components/services/occupational-therapy/ui";

// Paste each card's icon image link into `icon`; until then a dashed slot holds its place
const SIGNS = [
  { icon: "/cards%20imgs/Speech%20Therapy%20Billing/Why%20Prime/Therapy-Only%20Team.webp", title: "Therapy-Only Team", text: "We bill therapy claims and nothing else, so SLP payer rules are routine work for us." },
  { icon: "/cards%20imgs/Speech%20Therapy%20Billing/Why%20Prime/Published%20Pricing.webp", title: "Published Pricing", text: "Your rate is public before you call. No setup, per-verification, or platform fees." },
  { icon: "/cards%20imgs/Speech%20Therapy%20Billing/Why%20Prime/No%20Long-Term%20Contract.webp", title: "No Long-Term Contract", text: "Cancel with 30 days' notice and no termination fee. You stay because the results hold up." },
  { icon: "/cards%20imgs/Speech%20Therapy%20Billing/Why%20Prime/One%20Team%20From%20Approval%20to%20Payment.webp", title: "One Team From Approval to Payment", text: "The team that gets your new SLP approved bills their first claim the same day." },
  { icon: "/cards%20imgs/Speech%20Therapy%20Billing/Why%20Prime/Dedicated%20SLP%20Billing%20Specialist.webp", title: "Dedicated SLP Billing Specialist", text: "Your named specialist replies within one business day and reviews your numbers with you on a monthly call." },
  { icon: "/cards%20imgs/Speech%20Therapy%20Billing/Why%20Prime/Ahead%20of%20Rule%20Changes.webp", title: "Ahead of Rule Changes", text: "We update codes and payer setups before CMS changes take effect, starting with January 2027." },
];

// SECTION 10: WHY CHOOSE US
// Six "signs" as a checklist of cards (3 x 2 on desktop). Each card has a large faint number behind it and an icon
// (image placeholder until its link is added); on hover the card fills purple.
export default function WhyChooseUs() {
  return (
    <section className={`font-body w-full bg-[#fbf6fa] ${SECTION_PADDING} overflow-hidden`}>
      <div className="max-w-[1320px] mx-auto">
        <SectionHeader
          onWhite={false}
          eyebrow="Why Prime"
          heading={
            <>
              Six Signs of the <Accent>Best Speech Therapy Billing Company</Accent>, and Proof Prime Meets Them
            </>
          }
          // One line on desktop (1280px and up), centred even though it is wider than the intro box; it wraps normally on smaller screens
          intro={
            <span className="xl:relative xl:left-1/2 xl:inline-block xl:-translate-x-1/2 xl:whitespace-nowrap">
              The best speech therapy billing company can prove six things before you sign. Prime Therapy Billing meets each one.
            </span>
          }
        />

        <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SIGNS.map((sign, index) => (
            <li
              key={sign.title}
              className="group relative overflow-hidden rounded-[12px] bg-white px-7 py-5 sm:px-8 sm:py-6 shadow-[0_4px_16px_rgba(89,30,96,0.07)] transition-colors duration-500 ease-out hover:bg-[#591e60]"
            >
              <span
                aria-hidden="true"
                className="font-heading pointer-events-none absolute -right-2 -top-6 text-[120px] font-black leading-none text-[#591e60]/[0.06] transition-colors duration-500 group-hover:text-white/10"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <CardIcon src={sign.icon} alt={sign.title} className="relative -my-4 h-24 w-24" />
              <h3 className="font-heading relative mt-2 text-[22px] font-extrabold leading-[1.25] tracking-tight text-[#591e60] transition-colors duration-500 group-hover:text-white">
                {sign.title}
              </h3>
              <p className="relative mt-3 text-[16px] leading-[1.6] text-[#333333] transition-colors duration-500 group-hover:text-white/95">{sign.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
