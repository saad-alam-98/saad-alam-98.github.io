import React, { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Highlights from "./components/Highlights";
import Recommendation from "./components/Recommendation";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  useEffect(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", (context) => {
      ScrollTrigger.batch(".feature-copy h3, .case-intro h2, .timeline-item, .editorial-recommendation h2, #contact h2", {
        start: "top 94%",
        once: true,
        onEnter: (headings) => context.add(() => {
          if (document.hidden) return;
          gsap.from(headings, { y: 13, opacity: 0.72, duration: 0.54, stagger: 0.065, ease: "power3.out", clearProps: "opacity,transform" });
        }),
      });
    });
    const refreshDetails = (event) => {
      if (event.target instanceof HTMLDetailsElement) ScrollTrigger.refresh();
    };
    document.addEventListener("toggle", refreshDetails, true);
    return () => {
      document.removeEventListener("toggle", refreshDetails, true);
      media.revert();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar />
      <main id="main">
        <Hero />
        <Projects />
        <Highlights />
        <Recommendation />
        <About />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}
