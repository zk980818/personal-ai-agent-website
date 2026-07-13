import { useEffect } from "react";
import About from "../sections/About";
import AgentFramework from "../sections/AgentFramework";
import BuildFramework from "../sections/BuildFramework";
import Contact from "../sections/Contact";
import Hero from "../sections/Hero";
import Life from "../sections/Life";
import Navigation from "../sections/Navigation";
import Projects from "../sections/Projects";
import Timeline from "../sections/Timeline";
import Writing from "../sections/Writing";
import { useGsapSection } from "../hooks/useGsapSection";
import { useLenis } from "../hooks/useLenis";
import { setPageTitle } from "../utils/seo";

export default function App() {
  useLenis();
  useGsapSection(".gsap-rise");

  useEffect(() => {
    setPageTitle("首页");
  }, []);

  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <About />
        <AgentFramework />
        <BuildFramework />
        <Projects />
        <Timeline />
        <Writing />
        <Life />
      </main>
      <Contact />
    </>
  );
}
