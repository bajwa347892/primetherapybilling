type Problem = { title: string; text: string };

// One card: a white frame with a thin purple outline. Inside it, a white card with a soft shadow holding the centred heading and the
// description, sitting on a purple block that shows as a thick edge down both sides and along the bottom of its lower part.
function ProblemCard({ problem }: { problem: Problem }) {
  return (
    <li className="h-full w-full rounded-[18px] border-[2.5px] border-[#591e60] bg-white p-3 pb-4">
      <div className="relative h-full">
        {/* Purple block behind the lower part of the inner card */}
        <div aria-hidden="true" className="absolute -inset-x-[5px] top-[30%] -bottom-[6px] rounded-[16px] bg-[#591e60]" />

        <div className="relative h-full rounded-[14px] bg-white px-5 shadow-[0_4px_12px_rgba(89,30,96,0.15)] pb-6 pt-5">
          <h3 className="font-heading text-center text-[22px] font-extrabold leading-[1.25] tracking-tight text-[#591e60] text-balance">
            {problem.title}
          </h3>
          <p className="mt-3 text-[15px] leading-[1.55] text-gray-800">{problem.text}</p>
        </div>
      </div>
    </li>
  );
}

// SECTION 3 cards: the six problem cards in a grid, three per row on desktop, two on tablets, one on phones.
// Every card shows its heading and fix at once (no hover reveal or animation).
export default function ProblemCards({ problems }: { problems: Problem[] }) {
  return (
    <ul className="mx-auto grid w-full max-w-[1320px] grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {problems.map((problem) => (
        <ProblemCard key={problem.title} problem={problem} />
      ))}
    </ul>
  );
}
