const problems = [
  {
    title: 'Learning without employability',
    desc: 'Courses pile up, but hiring managers see no proof of delivery capability.',
  },
  {
    title: 'Zero real-world experience',
    desc: 'Tutorials and toy projects don\u2019t translate to production-grade work.',
  },
  {
    title: 'Poor professional visibility',
    desc: 'No portfolio, no positioning\u2014invisible to the market that matters.',
  },
  {
    title: 'Interview confidence gap',
    desc: 'Theory without execution leaves candidates unable to articulate value.',
  },
];

export default function ProblemSolution() {
  return (
    <section data-testid="problem-solution-section" className="px-5 py-24">
      <div className="mx-auto max-w-5xl">

        {/* Problem */}
        <div data-testid="problem-block">
          <p className="text-xs font-medium tracking-widest text-red-400/80 uppercase">
            The Problem
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Skills alone don&rsquo;t get you hired.
          </h2>

          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {problems.map((p, i) => (
              <div
                key={i}
                data-testid={`problem-card-${i}`}
                className="rounded-xl border border-white/[.06] bg-white/[.02] p-6"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-500/10 text-sm font-semibold text-red-400">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-4 text-sm font-semibold">{p.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-neutral-500">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="my-20 flex items-center gap-4">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-emerald-500/25 to-transparent" />
          <span className="text-xs font-medium tracking-widest text-emerald-400/60 uppercase">
            The shift
          </span>
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-emerald-500/25 to-transparent" />
        </div>

        {/* Solution */}
        <div data-testid="solution-block" className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium tracking-widest text-emerald-400 uppercase">
            The Solution
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            The AI Talent Pipeline
          </h2>
          <p className="mt-5 text-base leading-relaxed text-neutral-500 sm:text-lg">
            A transformation system that moves you from learning to delivering.
            Build real AI workflows, ship production-grade output, and position
            yourself as a professional the industry actually wants to hire.
          </p>
          <a
            href="/program"
            data-testid="solution-cta"
            className="mt-8 inline-flex h-11 items-center rounded-lg border border-emerald-500/20 bg-emerald-500/5 px-6 text-sm font-semibold text-emerald-400 transition-all hover:bg-emerald-500/10"
          >
            Explore the Program &rarr;
          </a>
        </div>
      </div>
    </section>
  );
}
