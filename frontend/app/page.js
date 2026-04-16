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
      <main className="space-y-0">
        <Hero />
        <hr className="border-white/[.04]" />
        <ProblemSolution />
        <hr className="border-white/[.04]" />
        <Pillars />
        <hr className="border-white/[.04]" />
        <Outcomes />
        <hr className="border-white/[.04]" />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
