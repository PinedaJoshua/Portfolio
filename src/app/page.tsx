import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import TechBackground from "@/components/TechBackground";

export default function Home() {
  return (
    <>
      <Hero />
      {/* Shared techy background layer for all sections below the hero */}
      <div className="relative">
        <TechBackground />
        <About />
        <Projects />
        <Contact />
      </div>
    </>
  );
}
