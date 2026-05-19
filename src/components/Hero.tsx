import { motion } from "framer-motion";
import { ArrowRight, Terminal, Binary, Sparkles } from "lucide-react";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring" as const, stiffness: 100, damping: 20 },
    },
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col items-center justify-center bg-cyber-grid px-4 pt-28 pb-16 overflow-hidden"
    >
      {/* Dynamic Cyber Ambient Glow Elements */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -z-10 h-96 w-96 rounded-full bg-accent-glow/20 blur-[130px] animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 -z-10 h-72 w-72 rounded-full bg-cyan-500/10 blur-[120px] animate-pulse-slow [animation-delay:2s]" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-full max-w-3xl mx-auto flex flex-col items-center z-10"
      >
        {/* 1. The Avatar Circle with Premium Glow Rings */}
        <motion.div 
          variants={itemVariants}
          className="relative group mb-8"
        >
          {/* Animated background gradient halo */}
          <div className="absolute -inset-1.5 rounded-full bg-gradient-to-r from-accent-glow via-purple-500 to-cyan-400 opacity-75 blur-md group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt" />
          
          {/* Image container */}
          <div className="relative h-40 w-40 sm:h-48 sm:w-48 rounded-full overflow-hidden border-2 border-white/20 bg-bg-secondary bg-cover bg-center">
            <img 
              src="/src/assets/avatar.jpg" 
              alt="Developer Profile" 
              className="h-full w-full object-cover transform scale-105 group-hover:scale-110 transition duration-500"
              onError={(e) => {
                // Fallback layout placeholder if image fails to load initially
                e.currentTarget.style.display = 'none';
              }}
            />
          </div>
          
          {/* Tech badge floating element */}
          <div className="absolute -bottom-2 -right-2 bg-bg-secondary border border-white/10 rounded-full p-2 shadow-xl text-cyan-400">
            <Binary className="h-5 w-5 animate-pulse" />
          </div>
        </motion.div>

        {/* 2. Interactive Mock Code Window (The Developer Format) */}
        <motion.div
          variants={itemVariants}
          className="w-full border border-white/10 rounded-xl bg-bg-secondary/80 backdrop-blur-xl shadow-2xl overflow-hidden font-mono text-left text-xs sm:text-sm"
        >
          {/* Top Bar / Mac Style Buttons */}
          <div className="flex items-center justify-between px-4 py-3 bg-white/5 border-b border-white/5">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-red-500/70" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/70" />
              <span className="w-3 h-3 rounded-full bg-green-500/70" />
              <span className="ml-2 text-text-secondary text-xs select-none">profile.ts — DevWorkspace</span>
            </div>
            <Sparkles className="h-4 w-4 text-accent-glow" />
          </div>

          {/* Code Window Editor Content */}
          <div className="p-4 sm:p-6 space-y-2 text-text-secondary leading-relaxed overflow-x-auto">
            <div>
              <span className="text-purple-400">const</span> <span className="text-blue-400">developer</span> = &#123;
            </div>
            <div className="pl-4 sm:pl-6">
              <span className="text-gray-400">name:</span> <span className="text-green-300">'Nikhil Gholakar'</span>,
            </div>
            <div className="pl-4 sm:pl-6">
              <span className="text-gray-400">role:</span> <span className="text-green-300">'Creative Full Stack developer'</span>,
            </div>
            <div className="pl-4 sm:pl-6">
              <span className="text-gray-400">skills:</span> <span className="text-cyan-300">[</span>
              <span className="text-green-300">'React'</span>, <span className="text-green-300">'Javascript'</span>,<span className="text-green-300">'TypeScript'</span>, <span className="text-green-300">'Tailwind'</span>, <span className="text-green-300">'Node.js'</span><span className="text-green-300">'Express'</span>,<span className="text-green-300">'MongoDB'</span>
              <span className="text-cyan-300">]</span>,
            </div>
            <div className="pl-4 sm:pl-6">
              <span className="text-gray-400">mission:</span> <span className="text-green-300">'Translating complex functional requirements into refined, high-performance user spaces.'</span>
            </div>
            <div>&#125;;</div>
            
            <div className="pt-2">
              <span className="text-blue-400">console</span>.<span className="text-yellow-300">log</span>(<span className="text-green-300">`Ready to build. Hello, world!`</span>);
            </div>
          </div>
        </motion.div>

        {/* 3. Action Driving CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center gap-4 pt-8 w-full justify-center"
        >
          <button
            onClick={() => scrollToSection("projects")}
            className="group relative flex items-center justify-center gap-2 bg-text-primary text-bg-primary font-mono text-sm font-semibold px-6 py-3 rounded-lg overflow-hidden transition-all duration-300 hover:scale-105 w-full sm:w-auto cursor-pointer"
          >
            <div className="absolute inset-0 translate-y-full bg-cyan-400 transition-transform duration-300 group-hover:translate-y-0 -z-10" />
            <span>Explore Projects</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </button>

          <button
            onClick={() => scrollToSection("contact")}
            className="flex items-center justify-center gap-2 border border-white/10 bg-white/5 hover:bg-white/10 text-text-primary font-mono text-sm px-6 py-3 rounded-lg backdrop-blur-md transition-all duration-300 hover:border-white/20 w-full sm:w-auto cursor-pointer"
          >
            <Terminal className="h-4 w-4 text-cyan-400" />
            <span>./connect_me</span>
          </button>
        </motion.div>
      </motion.div>

      {/* Decorative Interactive Bottom Border */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </section>
  );
}