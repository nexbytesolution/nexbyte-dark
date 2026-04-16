export default function Hero() {
  return (
    <section
      data-testid="hero-section"
      className="relative flex min-h-[90vh] items-center justify-center overflow-hidden px-5 py-32"
    >
      {/* Subtle radial glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_40%,rgba(109,40,217,.06),transparent)]" />

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <p
          data-testid="hero-tag"
          className="mb-5 inline-block rounded-full border border-violet-500/20 bg-violet-500/5 px-4 py-1.5 text-xs font-medium tracking-widest text-violet-400 uppercase"
        >
          AI Talent Pipeline
        </p>

        <h1
          data-testid="hero-headline"
          className="text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl md:text-6xl"
        >
          Build Industry-Ready AI Talent.{' '}
          <span className="text-neutral-500 dark:text-neutral-500">Not Just Skills.</span>
        </h1>

        <p
          data-testid="hero-subtext"
          className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-neutral-500 dark:text-neutral-300 sm:text-lg"
        >
          Transform into an AI-enabled professional through real-world execution, not just theory.
        </p>

        <div data-testid="hero-ctas" className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <a
            href="/apply"
            data-testid="hero-apply-btn"
            className="inline-flex h-12 w-full items-center justify-center rounded-lg bg-gradient-to-r from-indigo-600 to-violet-600 px-8 text-sm font-semibold text-white transition-all hover:from-indigo-500 hover:to-violet-500 sm:w-auto"
          >
            Apply Now
          </a>
          <a
            href="https://wa.me/919840408480"
            target="_blank"
            rel="noopener noreferrer"
            data-testid="hero-call-btn"
            className="inline-flex h-12 w-full items-center justify-center rounded-lg border border-indigo-500/20 px-8 text-sm font-semibold text-neutral-300 transition-all hover:border-indigo-500/40 hover:text-white sm:w-auto"
          >
            Book a Call
          </a>
        </div>
      </div>
    </section>
  );
}
