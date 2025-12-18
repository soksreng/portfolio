import Navbar from "../components/Navbar";
import BackToTop from "../components/BackToTop";
import Hero from "../sections/Hero";
import Experience from "../sections/Experience";
import Projects from "../sections/Projects";
import Contact from "../sections/Contact";
import PageTransition from "../components/PageTransition";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0b0f17] text-white">
      <Navbar />
      <PageTransition>
        <Hero />
        <Experience />
        <Projects />
        <Contact />
      </PageTransition>
      <BackToTop />
    </div>
  );
}
