export default function Hero() {
  return (
    <section
      data-testid="hero-section"
      className="relative flex min-h-[92vh] items-center justify-center overflow-hidden px-6 py-36"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_50%_35%,rgba(109,40,217,.05),transparent)]" />

      <div className="relative z-10 mx-auto max-w-2xl text-center">
        <p
          data-testid="hero-tag"
          className="mb-6 inline-block rounded-full border border-violet-500/15 bg-violet-500/[.04] px-5 py-2 text-[11px] font-medium tracking-[.15em] text-violet-400 uppercase"
        >
          AI Talent Pipeline
        </p>

        <h1
          data-testid="hero-headline"
          className="text-[2.5rem] font-bold leading-[1.08] tracking-tight sm:text-5xl md:text-[3.75rem]"
        >
          Build Industry-Ready AI Talent.{' '}
          <span className="text-neutral-500">Not Just Skills.</span>
        </h1>

        <p
          data-testid="hero-subtext"
          className="mx-auto mt-7 max-w-lg text-[1.05rem] leading-relaxed text-neutral-400 sm:text-lg"
        >
          Transform into an AI-enabled professional through real-world execution, not just theory.
        </p>

        <div data-testid="hero-ctas" className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <a
            href="/apply"
            data-testid="hero-apply-btn"
            className="btn-primary h-[52px] w-full px-10 text-sm sm:w-auto"
          >
            Apply Now
          </a>
          <a
            href="https://wa.me/919840408480"
            target="_blank"
            rel="noopener noreferrer"
            data-testid="hero-call-btn"
            className="btn-secondary h-[52px] w-full px-10 text-sm sm:w-auto"
          >
            Book a Call
          </a>
        </div>
      </div>
    </section>
  );
}
