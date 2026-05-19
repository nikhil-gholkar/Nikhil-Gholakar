import { motion } from "framer-motion";
import { Cpu, Globe, GraduationCap, Code, Layers, ShieldCheck } from "lucide-react";
import GitHeatmap from "./GitHeatmap";

interface Skill {
  name: string;
  category: "frontend" | "backend" | "tools";
}

const skills: Skill[] = [
  { name: "React / Next.js", category: "frontend" },
  { name: "TypeScript", category: "frontend" },
  { name: "Tailwind CSS", category: "frontend" },
  { name: "Framer Motion", category: "frontend" },
  { name: "Node.js", category: "backend" },
  { name: "PostgreSQL", category: "backend" },
  { name: "GraphQL", category: "backend" },
  { name: "Docker", category: "tools" },
  { name: "Git / GitHub", category: "tools" },
  { name: "AWS", category: "tools" },
];

export default function About() {
  const cardTransition = { type: "spring" as const, stiffness: 300, damping: 20 };

  return (
    <section
      id="about"
      className="relative min-h-screen flex items-center justify-center py-24 px-4 bg-bg-secondary/30 overflow-hidden"
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />
      
      <div className="w-full max-w-5xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="text-left space-y-2">
          <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-cyan-400 uppercase">
            <Cpu className="h-4 w-4" />
            <span>01 // System Architecture</span>
          </div>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-text-primary">
            About Me & Tech Stack
          </h2>
        </div>

        {/* Dynamic Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          
          {/* Box 1: Bio Card */}
          <motion.div
            whileHover={{ y: -4, borderColor: "rgba(112,0,255,0.3)" }}
            transition={cardTransition}
            className="md:col-span-2 md:row-span-2 border border-white/5 rounded-2xl bg-bg-secondary/50 backdrop-blur-md p-6 flex flex-col justify-between relative overflow-hidden group min-h-[280px]"
          >
            <div className="absolute -right-10 -bottom-10 text-white/2 pointer-events-none group-hover:scale-110 transition-transform duration-700">
              <Code size={200} />
            </div>
            <div className="space-y-4">
              <div className="h-8 w-8 rounded-lg bg-accent-glow/10 border border-accent-glow/20 flex items-center justify-center text-accent-glow">
                <Globe className="h-4 w-4" />
              </div>
              <h3 className="text-xl font-bold font-mono text-text-primary">./philosophy</h3>
              <p className="text-sm text-text-secondary leading-relaxed max-w-xl">
               I engineer high-performance web systems wrapped in meticulously crafted user interfaces. Code efficiency and visual animation aren't separate goals; they belong together. I translate complex backend logic into elegant, interactive digital spaces that feel instantly premium to the touch.
              </p>
            </div>
            <div className="text-xs font-mono text-cyan-400/70 pt-6">
              const status = "constantly evolving";
            </div>
          </motion.div>

          {/* Box 2: Tech Radar Status */}
          <motion.div
            whileHover={{ y: -4, borderColor: "rgba(112,0,255,0.3)" }}
            transition={cardTransition}
            className="border border-white/5 rounded-2xl bg-bg-secondary/50 backdrop-blur-md p-6 flex flex-col justify-between min-h-[135px] relative overflow-hidden"
          >
            <div className="flex justify-between items-start">
              <div className="h-8 w-8 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                <Layers className="h-4 w-4" />
              </div>
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
              </span>
            </div>
            <div className="mt-4">
              <h3 className="text-xs font-mono text-text-secondary">Current Location</h3>
              <p className="text-base font-bold text-text-primary mt-0.5">Remote / Pune</p>
            </div>
          </motion.div>

          {/* Box 3: Education / Credentials */}
          <motion.div
            whileHover={{ y: -4, borderColor: "rgba(112,0,255,0.3)" }}
            transition={cardTransition}
            className="border border-white/5 rounded-2xl bg-bg-secondary/50 backdrop-blur-md p-6 flex flex-col justify-between min-h-[135px]"
          >
            <div className="h-8 w-8 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
              <GraduationCap className="h-4 w-4" />
            </div>
            <div className="mt-4">
              <h3 className="text-xs font-mono text-text-secondary">Background</h3>
              <p className="text-base font-bold text-text-primary mt-0.5">B. Tech.</p>
            </div>
          </motion.div>

          {/* Box 4: Fixed & Scalable Tech Stack Matrix */}
          <motion.div
            whileHover={{ borderColor: "rgba(112,0,255,0.2)" }}
            transition={cardTransition}
            className="md:col-span-3 border border-white/5 rounded-2xl bg-bg-secondary/30 backdrop-blur-md p-6 space-y-6 h-auto"
          >
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-accent-glow" />
              <h3 className="text-xs font-mono tracking-wider text-text-primary uppercase">
                Verified Skill Matrix
              </h3>
            </div>
            
            {/* Tag container handles wrap flawlessly on any screen dimension */}
            <div className="flex flex-wrap gap-2 pt-1">
              {skills.map((skill, index) => (
                <motion.span
                  key={index}
                  whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.08)" }}
                  className={`px-3 py-2 rounded-xl border font-mono text-xs cursor-default transition-all ${
                    skill.category === "frontend" 
                      ? "border-cyan-500/20 text-cyan-400 bg-cyan-500/5" 
                      : skill.category === "backend"
                      ? "border-purple-500/20 text-purple-400 bg-purple-500/5"
                      : "border-white/10 text-text-secondary bg-white/5"
                  }`}
                >
                  {skill.name}
                </motion.span>
              ))}
            </div>

            {/* Embedded Interactive Contribution Engine */}
            <div className="pt-2">
              <GitHeatmap />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}