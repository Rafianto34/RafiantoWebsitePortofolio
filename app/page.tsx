import Image from "next/image";
import HeroSection from "./components/HeroSection";
import Navbar from "./components/Navbar";
import AboutSection from "./components/AboutSection";
import ProjectSection from "./components/ProjectSection";
import EmailSection from "./components/EmailSection";

export default function Home() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-black dark:bg-black">
      <Navbar />
      <div className="container mx-auto px-12 py-4">
        <section id="home">
          <HeroSection />
        </section>
        
        <section id="about-me">
          <AboutSection />
        </section>

        <section id="projects">
          <ProjectSection />  
        </section>
        
        <section id="contact">
          <EmailSection />
        </section>
      </div>
    </main>
  );
}
