'use client';

import { useEffect, useRef } from 'react';

const problems = [
  {
    title: 'Learning without employability',
    desc: 'Courses don\u2019t prove you can deliver.',
  },
  {
    title: 'Zero real-world experience',
    desc: 'Practice isn\u2019t the same as production.',
  },
  {
    title: 'Poor professional visibility',
    desc: 'No positioning means no opportunities.',
  },
  {
    title: 'Interview confidence gap',
    desc: 'Without execution, confidence breaks.',
  },
];

function useFadeIn() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { el.classList.add('animate-in'); obs.unobserve(el); } },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

function FadeIn({ children, className = '', delay = 0 }) {
  const ref = useFadeIn();
  return (
    <div
      ref={ref}
      className={`fade-target ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export default function ProblemSolution() {
  return (
    <section data-testid="problem-solution-section" className="px-5 py-24">
      {/* Inline animation styles */}
      <style>{`
        .fade-target {
          opacity: 0;
          transform: translateY(24px);
          transition: opacity 0.6s ease-out, transform 0.6s ease-out;
        }
        .fade-target.animate-in {
          opacity: 1;
          transform: translateY(0);
        }
        .problem-card {
          transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
        }
        .problem-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 32px rgba(239,68,68,.06);
          border-color: rgba(239,68,68,.12);
        }
      `}</style>

      <div className="mx-auto max-w-5xl">

        {/* Problem */}
        <FadeIn>
          <div data-testid="problem-block">
            <p className="text-xs font-medium tracking-widest text-red-400/80 uppercase">
              The Problem
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Skills alone don&rsquo;t get you hired.
            </h2>

            <div className="mt-12 grid gap-6 sm:grid-cols-2">
              {problems.map((p, i) => (
                <FadeIn key={i} delay={i * 100}>
                  <div
                    data-testid={`problem-card-${i}`}
                    className="problem-card rounded-xl border border-white/[.06] bg-white/[.02] p-6"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-500/10 text-sm font-semibold text-red-400">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <h3 className="mt-4 text-sm font-semibold">{p.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-neutral-500">
                      {p.desc}
                    </p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </FadeIn>

        {/* Shift Divider */}
        <FadeIn>
          <div data-testid="shift-divider" className="my-20 text-center">
            <div className="flex items-center gap-4">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-emerald-500/25 to-transparent" />
              <span className="text-xs font-medium tracking-widest text-emerald-400/60 uppercase">
                The shift
              </span>
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-emerald-500/25 to-transparent" />
            </div>
            <p className="mt-6 text-lg font-semibold tracking-tight sm:text-xl">
              The industry doesn&rsquo;t reward learning. It rewards proof.
            </p>
            <p className="mt-2 text-sm text-neutral-500">
              And proof comes from real execution.
            </p>
          </div>
        </FadeIn>

        {/* Solution */}
        <FadeIn>
          <div data-testid="solution-block" className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-medium tracking-widest text-emerald-400 uppercase">
              The Solution
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              We don&rsquo;t train. We simulate real-world execution.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-neutral-500 sm:text-lg">
              At NexByte, individuals work on real AI-driven projects, solve real
              problems, and build proof that the market values.
            </p>
            <p className="mt-4 text-sm font-medium italic text-neutral-400">
              This is where learning becomes capability&thinsp;&mdash;&thinsp;and capability becomes opportunity.
            </p>
            <a
              href="/program"
              data-testid="solution-cta"
              className="mt-8 inline-flex h-11 items-center rounded-lg border border-emerald-500/20 bg-emerald-500/5 px-6 text-sm font-semibold text-emerald-400 transition-all hover:bg-emerald-500/10"
            >
              Explore the Program &rarr;
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
