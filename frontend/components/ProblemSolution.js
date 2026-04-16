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
    <section data-testid="problem-solution-section" className="px-6 py-36">
      <style>{`
        .fade-target {
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.7s ease-out, transform 0.7s ease-out;
        }
        .fade-target.animate-in {
          opacity: 1;
          transform: translateY(0);
        }
        .problem-card {
          transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
        }
        .problem-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 40px rgba(239,68,68,.04);
          border-color: rgba(239,68,68,.1);
        }
      `}</style>

      <div className="mx-auto max-w-4xl">

        <FadeIn>
          <div data-testid="problem-block">
            <p className="text-[11px] font-medium tracking-[.15em] text-red-400/80 uppercase">
              The Problem
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-[2.5rem]">
              Skills alone don&rsquo;t get you hired.
            </h2>

            <div className="mt-14 grid gap-5 sm:grid-cols-2">
              {problems.map((p, i) => (
                <FadeIn key={i} delay={i * 100}>
                  <div
                    data-testid={`problem-card-${i}`}
                    className="problem-card surface p-7"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-500/10 text-xs font-bold text-red-400">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <h3 className="mt-5 text-[15px] font-semibold">{p.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                      {p.desc}
                    </p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </FadeIn>

        <FadeIn>
          <div data-testid="shift-divider" className="my-24 text-center">
            <div className="flex items-center gap-4">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-violet-500/20 to-transparent" />
              <span className="text-[11px] font-medium tracking-[.15em] text-violet-400/50 uppercase">
                The shift
              </span>
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-violet-500/20 to-transparent" />
            </div>
            <p className="mt-7 text-xl font-semibold tracking-tight sm:text-2xl">
              The industry doesn&rsquo;t reward learning. It rewards proof.
            </p>
            <p className="mt-3 text-sm text-neutral-400">
              And proof comes from real execution.
            </p>
          </div>
        </FadeIn>

        <FadeIn>
          <div data-testid="solution-block" className="mx-auto max-w-2xl text-center">
            <p className="text-[11px] font-medium tracking-[.15em] text-violet-400 uppercase">
              The Solution
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-[2.5rem]">
              We don&rsquo;t train. We simulate real-world execution.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-neutral-400 sm:text-[1.1rem]">
              At NexByte, individuals work on real AI-driven projects, solve real
              problems, and build proof that the market values.
            </p>
            <p className="mt-4 text-sm font-medium italic text-neutral-300/80">
              This is where learning becomes capability&thinsp;&mdash;&thinsp;and capability becomes opportunity.
            </p>
            <a
              href="/program"
              data-testid="solution-cta"
              className="mt-10 inline-flex h-11 items-center rounded-xl border border-indigo-500/15 bg-indigo-500/[.04] px-7 text-sm font-semibold text-violet-400 transition-all duration-200 hover:bg-indigo-500/[.08] hover:scale-[1.02]"
            >
              Explore the Program &rarr;
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
