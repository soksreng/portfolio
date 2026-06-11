import Navbar from "../components/Navbar";
import BackToTop from "../components/BackToTop";
import Hero from "../sections/Hero";
import Experience from "../sections/Experience";
import Projects from "../sections/Projects";
import Skills from "../sections/Skills";
import Education from "../sections/Education";
import Contact from "../sections/Contact";
import PageTransition from "../components/PageTransition";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-base text-slate-300">
      <Navbar />
      <PageTransition>
        <Hero />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </PageTransition>
      <BackToTop />
    </div>
  );
}
