import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Hero from '../components/Hero';
import ProblemSolution from '../components/ProblemSolution';
import Pillars from '../components/Pillars';
import Outcomes from '../components/Outcomes';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ProblemSolution />
        <Pillars />
        <Outcomes />
      </main>
      <Footer />
    </>
  );
}
