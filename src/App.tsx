import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import ParticleMatrix from "./components/ParticleMatrix";
import SplashScreen from "./components/SplashScreen";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className="relative min-h-screen bg-bg-primary text-text-primary select-none selection:bg-accent-glow selection:text-white overflow-x-hidden">
      
      {/* 1. Splash Screen Layer */}
      {isLoading && <SplashScreen onComplete={() => setIsLoading(false)} />}

      {/* 2. Portfolio Structure */}
      <div className={isLoading ? "hidden" : "block animate-fade-in"}>
        <ParticleMatrix />
        <Navbar />
        <main className="relative z-10">
          <Hero />
          <About />
          <Projects />
          <Contact />
        </main>
      </div>
    </div>
  );
}