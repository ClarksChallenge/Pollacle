import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import AnswerOnce from "@/components/AnswerOnce";
import TrustedBy from "@/components/TrustedBy";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white flex flex-col">
      <Navbar />
      <Hero />
      <HowItWorks />
      <AnswerOnce />
      <TrustedBy />
      <Footer />
    </main>
  );
}