import CardIcon from "@/components/about-us/CardIcon";

export type CredentialingDiscipline = {
  id: number;
  icon: string;
  title: string;
  description: string;
  linkText?: string;
  href?: string;
};

// Infographic-style card: a light, softly rounded card sitting on a purple tab that shows above and
// below it, with the icon, heading, description and link centered. Site colours: purple #591e60, coral #d95959.
export default function DisciplineCard({
  item,
}: {
  item: CredentialingDiscipline;
}) {
  return (
    <div className="group relative h-full w-full py-2.5 transition-transform duration-300 hover:-translate-y-1">
      {/* Purple tab behind the card, peeking out at the top and bottom */}
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-1/2 w-[58%] -translate-x-1/2 rounded-[14px] bg-[#591e60] transition-colors duration-300 group-hover:bg-[#d95959]"
      />

      <div className="relative z-10 flex h-full flex-col items-center rounded-[18px] bg-[#f7f4f8] px-6 pb-4 pt-5 text-center shadow-[0_10px_24px_-8px_rgba(89,30,96,0.28)]">
        <CardIcon src={item.icon} className="mb-4 h-16 w-16 drop-shadow-[0_4px_6px_rgba(89,30,96,0.38)]" />

        <h3 className="font-heading text-[22px] font-extrabold leading-[1.25] tracking-tight text-[#591e60]">
          {item.title}
        </h3>

        <p className="mt-3 text-[16px] font-normal leading-[1.6] text-[#333333]">
          {item.description}
        </p>

        {item.href && item.linkText && (
          <a
            href={item.href}
            className="mt-auto inline-block pt-3 text-[16px] font-bold leading-tight text-[#d95959] transition-colors hover:text-[#b54c4c]"
          >
            {item.linkText}
          </a>
        )}
      </div>
    </div>
  );
}
