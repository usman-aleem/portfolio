import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import Loader from "./components/loader/Loader";
import {
  Navbar,
  Footer,
  Background,
  ScrollProgress,
  CursorGlow,
  BackToTop,
  SmoothScroll,
  CommandPalette,
} from "./components/layout";
import useCommandPalette from "./hooks/useCommandPalette";
import Hero from "./components/sections/hero/Hero";
import About from "./components/sections/about/About";
import Skills from "./components/sections/skills/Skills";
import FeaturedWork from "./components/sections/featured/FeaturedWork";
import Projects from "./components/sections/projects/Projects";
import Services from "./components/sections/services/Services";
import Experience from "./components/sections/experience/Experience";
import Education from "./components/sections/education/Education";
import GithubSection from "./components/sections/github/GithubSection";
import Contact from "./components/sections/contact/Contact";

const App = () => {
  const [isLoading, setIsLoading] = useState(true);
  const palette = useCommandPalette();

  useEffect(() => {
    if (window.history.scrollRestoration) window.history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    const timer = setTimeout(() => setIsLoading(false), 2300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <SmoothScroll>
      <AnimatePresence mode="wait">
        {isLoading && <Loader key="portfolio-loader" />}
      </AnimatePresence>

      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[300] focus:rounded-full focus:bg-snow focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink-950"
      >
        Skip to content
      </a>
      <ScrollProgress />
      <Background />
      <CursorGlow />

      <div className="relative overflow-x-hidden text-mist antialiased">
        <div className="container mx-auto px-6 sm:px-8">
          <Navbar onOpenPalette={() => palette.setOpen(true)} />
          <main>
            <Hero />
            <About />
            <Skills />
            <FeaturedWork />
            <Services />
            <Experience />
            <Education />
            <Projects />
            <GithubSection />
            <Contact />
          </main>
        </div>
        <Footer />
      </div>

      <BackToTop />
      <CommandPalette open={palette.open} onClose={() => palette.setOpen(false)} />
    </SmoothScroll>
  );
};

export default App;
