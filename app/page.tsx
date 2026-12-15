import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import TechStrip from "@/components/sections/TechStrip";
import ScrollHint from "@/components/sections/ScrollHint";
import Projects from "@/components/sections/Projects";
import Experience from "@/components/sections/Experience";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-4 pb-16 pt-10">
        <Hero />
        <TechStrip />
        <ScrollHint />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
