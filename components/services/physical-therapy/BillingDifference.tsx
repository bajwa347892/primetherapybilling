import DarkSectionBg from "@/components/DarkSectionBg";
// SECTION 6: THE PT BILLING DIFFERENCE (8-MINUTE RULE & MEDICARE MODIFIERS)
export default function BillingDifference() {
  // --- [DATA: SECTION 6 - 8-MINUTE RULE DATA] ---
  const eightMinuteRuleData = [
    { minutes: "0 to 7", units: "0" },
    { minutes: "8 to 22", units: "1" },
    { minutes: "23 to 37", units: "2" },
    { minutes: "38 to 52", units: "3" },
    { minutes: "53 to 67", units: "4" },
  ];

  return (
    <section className="font-body w-full bg-[#591e60] py-[60px] px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 text-white relative overflow-hidden isolate">
      {/* Dark section background art (rings and wave), shared with the other dark sections */}
      <DarkSectionBg />
      <div className="max-w-[1320px] mx-auto flex flex-col items-center">
        <div className="mb-4 sm:mb-5">
          <span className="font-heading bg-white text-[#591e60] border border-[#591e60] px-[14px] py-[5px] text-[13px] font-semibold tracking-wide rounded-full inline-block shadow-sm">
            PT Billing Rules
          </span>
        </div>

        {/* OT shares the 8-minute rule and KX (with CO in place of CQ), so this section avoids any "only PT" claim */}
        <h2 className="font-heading text-[clamp(30px,3vw,42px)] font-extrabold leading-[1.15] text-center tracking-tight text-white max-w-[1000px]">
          Compliant <span className="text-[#d95959]">Physical Therapy Billing</span> for the 8&#8209;Minute Rule and
          Medicare&apos;s KX and CQ&nbsp;Modifiers
        </h2>

        <p className="leading-[1.6] text-center max-w-[850px] font-normal text-[18px] text-white mt-[15px]">
          Medicare pays physical therapy by the unit and checks two modifiers on many PT claims. Prime Therapy Billing&apos;s
          specialists apply both rules from the documented minutes, so each claim matches the care your therapists&nbsp;delivered.
        </p>

        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-x-10 gap-y-4 lg:gap-x-14 lg:gap-y-4 xl:gap-x-20 xl:gap-y-5 items-center mt-12 sm:mt-16 lg:mt-20">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <h3 className="font-heading text-[22px] font-extrabold leading-[1.25] text-white tracking-tight mb-5">
              The 8&#8209;Minute Rule Sets the Unit Count on Every Timed&nbsp;Code
            </h3>
            <p className="text-[16px] leading-[1.6] text-white/90 font-normal mb-4">
              Under Medicare&apos;s 8&#8209;minute rule, a timed code needs at least 8 minutes to bill one unit. Units come from the
              total timed minutes in the session, added across every timed code the therapist&nbsp;documented.
            </p>
            <p className="text-[16px] leading-[1.6] text-white/90 font-normal">
              A 45&#8209;minute visit split between 97110 and 97140 bills 3 units in total, and the minutes decide how those units
              divide between the codes. Some commercial plans count each code separately under the AMA&apos;s substantial&#8209;portion
              method, so the counting method gets confirmed for each payer before the claim goes&nbsp;out.
            </p>
          </div>

          <div className="lg:col-span-6 flex justify-center w-full">
            {/* Same table design as the Occupational Therapy page tables (components/services/occupational-therapy/ui.tsx DataTable):
                purple header row, bold purple first column, light lilac on every other row */}
            <div className="w-full max-w-[480px] overflow-hidden rounded-[12px] bg-white shadow-[0_16px_40px_rgba(0,0,0,0.3)]">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr>
                    <th scope="col" className="font-heading w-1/2 bg-[#591e60] px-5 py-3 text-[17px] font-bold text-white">
                      Total timed minutes
                    </th>
                    <th scope="col" className="font-heading w-1/2 bg-[#d95959] px-5 py-3 text-[17px] font-bold text-white">
                      Billable units
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {eightMinuteRuleData.map((row, idx) => (
                    <tr key={idx} className="bg-white group relative transition-[transform,box-shadow,background-color] duration-300 ease-out hover:z-10 hover:-translate-y-0.5 hover:scale-[1.012] hover:bg-white hover:shadow-[0_14px_30px_-10px_rgba(89,30,96,0.35)]">
                      <td className="font-heading w-1/2 px-5 py-4 text-[15px] leading-[1.5] font-extrabold text-[#591e60] whitespace-nowrap transition-colors duration-300 group-hover:text-[#d95959]">
                        {row.minutes}
                      </td>
                      <td className="w-1/2 px-5 py-4 text-[15px] leading-[1.5] font-bold text-[#591e60]">
                        {row.units}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="lg:col-span-6 hidden lg:flex justify-center items-center py-4">
            <div className="w-full max-w-[420px] sm:max-w-[540px] drop-shadow-sm">
              <img
                src="/imgs/physical-therapy-page/pt%20billing%20difference.webp"
                alt="Physical therapist reviewing KX and CQ Medicare modifiers"
                loading="lazy"
                decoding="async"
                className="w-full h-auto object-contain"
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center">
            <h3 className="font-heading text-[22px] font-extrabold leading-[1.25] text-white tracking-tight mb-5">
              How KX and CQ Change What Medicare Pays on PT&nbsp;Claims
            </h3>

            {/* CQ facts: applies when a PTA furnishes more than 10% of a service (de minimis standard), paid at 85% */}
            <div className="text-[16px] leading-[1.6] space-y-4 text-white/90 font-normal">
              <p>
                KX tells Medicare that a patient&apos;s therapy has passed the annual threshold and that documentation supports
                medical necessity. Claims past that point without KX get&nbsp;denied.
              </p>
              <p>
                CQ applies when a PTA furnishes more than 10% of a service, and Medicare then pays that line at 85% of the fee
                schedule. A missed CQ creates an overpayment that a later audit can take&nbsp;back.
              </p>
              <p>
                Prime Therapy Billing tracks each Medicare patient&apos;s threshold balance and checks PTA minutes on every claim
                line, so both modifiers go only where they&nbsp;belong.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
