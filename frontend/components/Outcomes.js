const outcomes = [
  'Real-world execution capability',
  'Ability to build AI workflows',
  'Strong LinkedIn and professional presence',
  'Confidence in interviews',
  'Industry-ready mindset',
];

export default function Outcomes() {
  return (
    <section data-testid="outcomes-section" className="px-5 py-24">
      <div className="mx-auto max-w-3xl">
        <p className="text-center text-xs font-medium tracking-widest text-emerald-400 uppercase">
          Outcomes
        </p>
        <h2 className="mt-3 text-center text-3xl font-bold tracking-tight sm:text-4xl">
          What Changes After This?
        </h2>

        <ul className="mt-14 space-y-4">
          {outcomes.map((item, i) => (
            <li
              key={i}
              data-testid={`outcome-item-${i}`}
              className="flex items-center gap-4 rounded-lg border border-white/[.06] bg-white/[.02] px-5 py-4"
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500/10">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-400"><polyline points="20 6 9 17 4 12"/></svg>
              </span>
              <span className="text-sm font-medium sm:text-base">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
