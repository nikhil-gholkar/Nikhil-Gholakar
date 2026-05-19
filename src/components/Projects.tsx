import { motion } from "framer-motion";
import { Briefcase, ExternalLink, FolderGit2 } from "lucide-react";

interface Project {
  title: string;
  description: string;
  tags: string[];
  github: string;
  live: string;
  linesOfCode: string;
}

const projects: Project[] = [
  {
    title: "QuantumEngine Core",
    description: "A high-frequency predictive data processing engine built with TypeScript and rust backend integrations. Features microsecond data hydration pipelines.",
    tags: ["React", "TypeScript", "Rust", "WebSockets"],
    github: "#",
    live: "#",
    linesOfCode: "12,402 LOC",
  },
  {
    title: "SaaS Nebula Dashboard",
    description: "A comprehensive modern analytics dashboard with highly structured visual bento telemetry grids and fluid dark mode animations.",
    tags: ["Next.js", "Tailwind CSS", "Framer Motion", "PostgreSQL"],
    github: "#",
    live: "#",
    linesOfCode: "8,951 LOC",
  },
  {
    title: "Aura Commerce Network",
    description: "An ultra-premium decentralized storage e-commerce architecture offering end-to-end zero-latency secure state matching capabilities.",
    tags: ["React", "GraphQL", "Node.js", "Docker"],
    github: "#",
    live: "#",
    linesOfCode: "22,190 LOC",
  },
];

export default function Projects() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring" as const, stiffness: 100, damping: 20 },
    },
  };

  return (
    <section
      id="projects"
      className="relative min-h-screen flex items-center justify-center py-24 px-4 overflow-hidden"
    >
      {/* Visual Top Decorative Separation Border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />
      
      <div className="w-full max-w-5xl mx-auto space-y-12">
        
        {/* Section Header */}
        <div className="text-left space-y-2">
          <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-purple-400 uppercase">
            <Briefcase className="h-4 w-4" />
            <span>02 // Code Deployments</span>
          </div>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-text-primary">
            Selected Repositories
          </h2>
        </div>

        {/* Responsive Grid Setup */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -6, borderColor: "rgba(112,0,255,0.4)" }}
              className="group relative flex flex-col justify-between border border-white/5 rounded-2xl bg-bg-secondary/40 backdrop-blur-md p-6 h-full transition-all duration-300 shadow-xl overflow-hidden"
            >
              {/* Dynamic Hover Matrix Ambient Background Glow */}
              <div className="absolute top-0 right-0 -z-10 h-32 w-32 rounded-full bg-accent-glow/5 blur-3xl group-hover:bg-accent-glow/15 transition-colors duration-500" />
              
              <div>
                {/* Card Header Folder Accent */}
                <div className="flex items-center justify-between pb-6 text-text-secondary">
                  <FolderGit2 className="h-8 w-8 text-accent-glow/80 group-hover:text-cyan-400 transition-colors" />
                  <span className="font-mono text-[10px] bg-white/5 border border-white/5 px-2 py-0.5 rounded text-text-secondary/80">
                    {project.linesOfCode}
                  </span>
                </div>

                {/* Project Context */}
                <div className="space-y-3">
                  <h3 className="text-xl font-bold text-text-primary tracking-tight group-hover:text-white transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed font-sans">
                    {project.description}
                  </p>
                </div>
              </div>

              {/* Tag System & Action Links */}
              <div className="mt-8 space-y-6">
                {/* Mini Badges Container */}
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag, tIndex) => (
                    <span 
                      key={tIndex} 
                      className="font-mono text-[10px] px-2 py-0.5 rounded bg-white/5 text-text-secondary/90 border border-white/5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Execution / Nav Links Footer */}
                <div className="flex items-center gap-4 pt-2 border-t border-white/5 font-mono text-xs">
                  <a 
                    href={project.github} 
                    className="flex items-center gap-1.5 text-text-secondary hover:text-text-primary transition-colors cursor-pointer"
                  >
                    {/* Custom Inline GitHub SVG Bypass */}
                    <svg 
                      className="h-4 w-4" 
                      viewBox="0 0 24 24" 
                      fill="none" 
                      stroke="currentColor" 
                      strokeWidth="2" 
                      strokeLinecap="round" 
                      strokeLinejoin="round"
                    >
                      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                      <path d="M9 18c-4.51 2-5-2-7-2" />
                    </svg>
                    <span>Source</span>
                  </a>
                  <a 
                    href={project.live} 
                    className="flex items-center gap-1.5 text-cyan-400 hover:text-cyan-300 transition-colors cursor-pointer ml-auto"
                  >
                    <span>Launch</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}