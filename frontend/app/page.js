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
        <ProblemSolution />
        <Pillars />
        <Outcomes />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
