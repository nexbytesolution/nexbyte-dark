export default function FinalCTA() {
  return (
    <section
      data-testid="final-cta-section"
      className="relative overflow-hidden px-6 py-40"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_55%,rgba(109,40,217,.04),transparent)]" />

      <div className="relative z-10 mx-auto max-w-2xl text-center">
        <h2 data-testid="final-cta-heading" className="text-3xl font-bold tracking-tight sm:text-[2.5rem] md:text-5xl">
          Ready to Become Industry-Ready?
        </h2>

        <p data-testid="final-cta-subtext" className="mx-auto mt-6 max-w-md text-base leading-relaxed text-neutral-400 sm:text-[1.1rem]">
          Stop collecting certificates. Start building proof the market values.
        </p>

        <div data-testid="final-cta-buttons" className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <a
            href="/apply"
            data-testid="final-cta-apply-btn"
            className="btn-primary h-[52px] w-full px-10 text-sm sm:w-auto"
          >
            Apply Now
          </a>
          <a
            href="https://wa.me/919840408480"
            target="_blank"
            rel="noopener noreferrer"
            data-testid="final-cta-call-btn"
            className="btn-secondary h-[52px] w-full px-10 text-sm sm:w-auto"
          >
            Book a Call
          </a>
        </div>

        <p data-testid="final-cta-note" className="mt-7 text-xs tracking-wide text-neutral-500">
          Limited seats. Selective admission.
        </p>
      </div>
    </section>
  );
}
