import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex min-h-[calc(100vh-8rem)] items-center justify-center">
        <h1 className="text-4xl font-bold">NexByte AI Talent Pipeline</h1>
      </main>
      <Footer />
    </>
  );
}
