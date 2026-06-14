import Nav from "@/components/ui/Nav";
import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";
import InterviewIQ from "@/components/sections/InterviewIQ";
import Skills from "@/components/sections/Skills";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import Spotlight from "@/components/ui/Spotlight";

export default function Home() {
  return (
    <main>
      <Spotlight />
      <Nav />
      <Hero />
      <hr className="divider" />
      <Projects />
      <hr className="divider" />
      <InterviewIQ />
      <hr className="divider" />
      <Skills />
      <hr className="divider" />
      <Contact />
      <Footer />
    </main>
  );
}
