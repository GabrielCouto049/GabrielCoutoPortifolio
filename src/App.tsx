import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects/Projects";
import Contacts from "./components/Contact";
import Footer from "./components/Footer";
import { useReveal } from "./hooks/useReveal";
import Services from "./components/Services";
import TechnicalDivider from "./components/shared/graphics/TechnicalDivider";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { Analytics } from "@vercel/analytics/react";


function App() {
  useReveal();

  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <TechnicalDivider />
        <Skills />
        <TechnicalDivider />
        <Projects />
        <TechnicalDivider />
        <Services />
        <TechnicalDivider />
        <Contacts />
      </main>
      <Footer />
      <SpeedInsights />
      <Analytics />
    </>
  );
}

export default App;
