import Splash from "@/components/Splash";
import SvgDefs from "@/components/SvgDefs";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Works from "@/components/Works";
import About from "@/components/About";
import Arsenal from "@/components/Arsenal";
import Journal from "@/components/Journal";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import InkCursor from "@/components/InkCursor";
import TweaksPanel from "@/components/TweaksPanel";
import ScrollReveal from "@/components/ScrollReveal";
import Parallax from "@/components/Parallax";

export default function Home() {
  return (
    <>
      <Splash />
      <SvgDefs />

      <Nav />
      <Hero />
      <Works />
      <About />
      <Arsenal />
      <Journal />
      <Contact />
      <Footer />

      <InkCursor />
      <TweaksPanel />

      {/* Orchestrators — mount after sections so they can observe DOM */}
      <ScrollReveal />
      <Parallax />
    </>
  );
}
