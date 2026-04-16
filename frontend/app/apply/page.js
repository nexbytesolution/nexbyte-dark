'use client';

import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

const experienceLevels = ['Student', '0–2 yrs', '2–5 yrs', '5+ yrs'];

function Field({ label, id, name, type = 'text', ...props }) {
  const base = 'mt-2 block w-full rounded-xl border border-white/[.06] bg-white/[.02] px-4 py-3.5 text-sm text-white placeholder-neutral-600 outline-none transition-all duration-200 focus:border-indigo-500/30 focus:ring-0';
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-neutral-400">{label}</label>
      {type === 'select' ? (
        <select id={id} name={name} data-testid={id} className={`${base} appearance-none`} {...props}>
          <option value="" className="bg-neutral-900">Select</option>
          {experienceLevels.map((l) => (
            <option key={l} value={l} className="bg-neutral-900">{l}</option>
          ))}
        </select>
      ) : type === 'textarea' ? (
        <textarea id={id} name={name} data-testid={id} rows={4} className={`${base} resize-none`} {...props} />
      ) : (
        <input id={id} name={name} data-testid={id} type={type} className={base} {...props} />
      )}
    </div>
  );
}

export default function ApplyPage() {
  return (
    <>
      <Navbar />
      <main className="px-6 py-24">
        <div className="mx-auto max-w-lg">
          {/* Header */}
          <div data-testid="apply-header" className="text-center">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Apply for the AI Talent Pipeline
            </h1>
            <p className="mt-3 text-sm text-neutral-500">
              Selective admission. Limited seats.
            </p>
          </div>

          {/* Form */}
          <form data-testid="apply-form" className="mt-14 space-y-6" action="https://formspree.io/f/mqewplgn" method="POST">
            <input type="hidden" name="_subject" value="New AI Talent Pipeline Application" />
            <Field label="Name" id="name" name="name" placeholder="Your full name" />
            <Field label="Email" id="email" name="email" type="email" placeholder="you@example.com" />
            <Field label="Phone" id="phone" name="phone" placeholder="Your phone number" />
            <Field label="Current Role" id="role" name="role" placeholder="e.g. Student, Software Engineer" />
            <Field label="Experience Level" id="experience" name="experience" type="select" />
            <Field label="Why do you want to join?" id="why" name="reason" type="textarea" placeholder="What drives your interest in this program?" />
            <Field label="What are your goals?" id="goals" name="goals" type="textarea" placeholder="Where do you want to be in 6–12 months?" />
            <Field label="What challenges are you facing?" id="challenges" name="challenges" type="textarea" placeholder="What's holding you back right now?" />

            <button
              type="submit"
              data-testid="apply-submit-btn"
              className="mt-4 flex h-12 w-full items-center justify-center rounded-lg bg-gradient-to-r from-indigo-600 to-violet-600 text-sm font-semibold text-white transition-all hover:from-indigo-500 hover:to-violet-500"
            >
              Apply Now
            </button>
          </form>
        </div>
      </main>
      <Footer />
    </>
  );
}
