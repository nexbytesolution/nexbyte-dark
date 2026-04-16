import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Hero from '../components/Hero';
import ProblemSolution from '../components/ProblemSolution';
import Pillars from '../components/Pillars';
import Outcomes from '../components/Outcomes';
import FinalCTA from '../components/FinalCTA';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <div className="mx-auto max-w-5xl px-6"><hr className="border-white/[.03]" /></div>
        <ProblemSolution />
        <div className="mx-auto max-w-5xl px-6"><hr className="border-white/[.03]" /></div>
        <Pillars />
        <div className="mx-auto max-w-5xl px-6"><hr className="border-white/[.03]" /></div>
        <Outcomes />
        <div className="mx-auto max-w-5xl px-6"><hr className="border-white/[.03]" /></div>
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
