const outcomes = [
  'Real-world execution capability',
  'Ability to build AI workflows',
  'Strong LinkedIn and professional presence',
  'Confidence in interviews',
  'Industry-ready mindset',
];

export default function Outcomes() {
  return (
    <section data-testid="outcomes-section" className="px-6 py-36">
      <div className="mx-auto max-w-2xl">
        <p className="text-center text-[11px] font-medium tracking-[.15em] text-violet-400 uppercase">
          Outcomes
        </p>
        <h2 className="mt-4 text-center text-3xl font-bold tracking-tight sm:text-[2.5rem]">
          What Changes After This?
        </h2>

        <ul className="mt-16 space-y-4">
          {outcomes.map((item, i) => (
            <li
              key={i}
              data-testid={`outcome-item-${i}`}
              className="surface flex items-center gap-5 px-6 py-5 transition-all duration-200 hover:scale-[1.01]"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-indigo-500/10">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-violet-400"><polyline points="20 6 9 17 4 12"/></svg>
              </span>
              <span className="text-[15px] font-medium">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
