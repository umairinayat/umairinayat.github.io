import About from "@/sections/About";
import Awards from "@/sections/Awards";
import Certificates from "@/sections/Certificates";
import Contact from "@/sections/Contact";
import Experience from "@/sections/Experience";
import Hero from "@/sections/Hero";
import Marquee from "@/sections/Marquee";
import Projects from "@/sections/Projects";
import Skills from "@/sections/Skills";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Certificates />
      <Awards />
      <Contact />
    </>
  );
}
