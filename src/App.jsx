import { useState } from "react";
import "./index.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Gallery from "./components/Gallery";
import About from "./components/About";
import CTABanner from "./components/CTABanner";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";

export default function App() {
  const [activeNav, setActiveNav] = useState("Home");

  const handleNavClick = (section) => {
    setActiveNav(section);
    document.getElementById(section)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div>
      <Navbar activeNav={activeNav} onNavClick={handleNavClick} />
      <main>
        <Hero onNavClick={handleNavClick} />
        <Services onBook={() => handleNavClick("Contact")} />
        <Gallery />
        <About />
        <CTABanner onNavClick={handleNavClick} />
        <Contact />
      </main>
      <Footer onNavClick={handleNavClick} />
      <WhatsAppButton />
    </div>
  );
}