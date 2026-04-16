const pillars = [
  {
    step: '01',
    title: 'Build',
    desc: 'AI tools, workflows, and foundational capability.',
    accent: 'text-violet-400 bg-violet-500/10',
  },
  {
    step: '02',
    title: 'Apply',
    desc: 'Real use cases and hands-on projects.',
    accent: 'text-indigo-400 bg-indigo-500/10',
  },
  {
    step: '03',
    title: 'Deliver',
    desc: 'Agile execution and real-world simulation.',
    accent: 'text-purple-400 bg-purple-500/10',
  },
  {
    step: '04',
    title: 'Position',
    desc: 'Resume, LinkedIn, and career visibility.',
    accent: 'text-fuchsia-400 bg-fuchsia-500/10',
  },
];

export default function Pillars() {
  return (
    <section data-testid="pillars-section" className="px-5 py-32">
      <div className="mx-auto max-w-5xl">
        <p className="text-center text-xs font-medium tracking-widest text-neutral-500 uppercase">
          Transformation Framework
        </p>
        <h2 className="mt-3 text-center text-3xl font-bold tracking-tight sm:text-4xl">
          Build. Apply. Deliver. Position.
        </h2>

        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          {pillars.map((p, i) => (
            <div
              key={i}
              data-testid={`pillar-card-${p.title.toLowerCase()}`}
              className="group rounded-xl border border-white/[.06] bg-white/[.02] p-6 transition-colors hover:border-indigo-500/15"
            >
              <span className={`inline-flex h-8 w-8 items-center justify-center rounded-lg text-xs font-bold ${p.accent}`}>
                {p.step}
              </span>
              <h3 className="mt-4 text-lg font-semibold">{p.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-neutral-400">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
