export default function FinalCTA() {
  return (
    <section
      data-testid="final-cta-section"
      className="relative overflow-hidden px-5 py-36"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_60%,rgba(109,40,217,.05),transparent)]" />

      <div className="relative z-10 mx-auto max-w-2xl text-center">
        <h2 data-testid="final-cta-heading" className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
          Ready to Become Industry-Ready?
        </h2>

        <p data-testid="final-cta-subtext" className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-neutral-400 sm:text-lg">
          Stop collecting certificates. Start building proof the market values.
        </p>

        <div data-testid="final-cta-buttons" className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <a
            href="/apply"
            data-testid="final-cta-apply-btn"
            className="inline-flex h-12 w-full items-center justify-center rounded-lg bg-gradient-to-r from-indigo-600 to-violet-600 px-8 text-sm font-semibold text-white transition-all hover:from-indigo-500 hover:to-violet-500 sm:w-auto"
          >
            Apply Now
          </a>
          <a
            href="https://wa.me/919840408480"
            target="_blank"
            rel="noopener noreferrer"
            data-testid="final-cta-call-btn"
            className="inline-flex h-12 w-full items-center justify-center rounded-lg border border-indigo-500/20 px-8 text-sm font-semibold text-neutral-300 transition-all hover:border-indigo-500/40 hover:text-white sm:w-auto"
          >
            Book a Call
          </a>
        </div>

        <p data-testid="final-cta-note" className="mt-6 text-xs text-neutral-500">
          Limited seats. Selective admission.
        </p>
      </div>
    </section>
  );
}
