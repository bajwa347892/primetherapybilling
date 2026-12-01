import Link from "next/link";
import { Eyebrow } from "@/components/services/occupational-therapy/ui";

const TEXT_COLOR = { color: "lab(27.1134 -0.956401 -12.3224)" };

// SECTION 1: HERO
// Centred text only, no CTA button: the specialty card grid that follows is the main action.
export default function Hero() {
  return (
    <section className="font-body w-full bg-white pt-[130px] pb-[60px] px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
      <div className="max-w-[1320px] mx-auto flex flex-col items-center text-center">
        <div className="mb-4 sm:mb-5">
          <Eyebrow>Therapy Specialties</Eyebrow>
        </div>

        <h1 className="font-heading max-w-[1000px] text-[clamp(36px,4vw,48px)] font-extrabold leading-[1.15] tracking-tight text-[#591e60] text-balance">
          Expert <span className="text-[#d95959]">Therapy Billing Services</span> by Specialty
        </h1>

        <p className="text-[18px] max-w-[900px] leading-[1.6] mt-[15px] font-normal" style={TEXT_COLOR}>
          Prime Therapy Billing provides specialized therapy billing services for seven specialties, from PT and speech to ABA,
          psychology, and psychiatric nurse practitioners. Each one runs on its own codes and payer rules, and your claims go to
          dedicated billers who work those rules daily. Pick yours below to see what&apos;s included.
        </p>

        <p className="text-[16px] md:text-[17px] mt-6 leading-[1.6] font-normal" style={TEXT_COLOR}>
          Billing for more than one specialty?{" "}
          <Link href="/group-practices" className="font-semibold text-[#591e60] underline underline-offset-2 hover:text-[#d95959]">
            See how group accounts work →
          </Link>
        </p>
      </div>
    </section>
  );
}
