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
    <section data-testid="pillars-section" className="px-6 py-36">
      <div className="mx-auto max-w-4xl">
        <p className="text-center text-[11px] font-medium tracking-[.15em] text-neutral-500 uppercase">
          Transformation Framework
        </p>
        <h2 className="mt-4 text-center text-3xl font-bold tracking-tight sm:text-[2.5rem]">
          Build. Apply. Deliver. Position.
        </h2>

        <div className="mt-16 grid gap-5 sm:grid-cols-2">
          {pillars.map((p, i) => (
            <div
              key={i}
              data-testid={`pillar-card-${p.title.toLowerCase()}`}
              className="surface p-7 transition-all duration-200 hover:border-indigo-500/12 hover:scale-[1.01]"
            >
              <span className={`inline-flex h-9 w-9 items-center justify-center rounded-lg text-xs font-bold ${p.accent}`}>
                {p.step}
              </span>
              <h3 className="mt-5 text-lg font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-400">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
