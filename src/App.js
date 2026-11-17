import React, { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Highlights from "./components/Highlights";
import Recommendation from "./components/Recommendation";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import NetworkBackground from "./components/NetworkBackground";
export default function App() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const sections = document.querySelectorAll("#highlights, .editorial-recommendation, #projects, #experience, #skills, #contact");
    let observer;
    try {
      sections.forEach((section) => section.classList.add("scroll-reveal-pending"));
      observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.remove("scroll-reveal-pending");
        entry.target.classList.add("scroll-revealed");
        observer.unobserve(entry.target);
      }), { threshold: 0.12 });
      sections.forEach((section) => observer.observe(section));
    } catch {
      sections.forEach((section) => section.classList.remove("scroll-reveal-pending"));
    }
    return () => observer?.disconnect();
  }, []);
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <NetworkBackground />
      <Navbar />
      <main id="main">
        <Hero />
        <Highlights />
        <Recommendation />
        <Projects />
        <About />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}
