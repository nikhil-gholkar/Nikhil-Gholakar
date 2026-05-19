import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface Particle {
  id: number;
  char: string;
  x: number;
  y: number;
  size: number;
  opacity: number;
  duration: number;
  delay: number;
  colorClass: string;
  glowClass: string;
}

const codeChars = ["{", "}", "[", "]", ";", "< />", "1", "0", "++", "=>", "const", "import", "&&"];

// High-visibility developer neon colors with explicit matching drop-shadow filters
const cyberColors = [
  { text: "text-cyan-400", glow: "drop-shadow([0_0_6px_rgba(34,211,238,0.4)])" },
  { text: "text-purple-400", glow: "drop-shadow([0_0_6px_rgba(192,132,252,0.4)])" },
  { text: "text-emerald-400", glow: "drop-shadow([0_0_6px_rgba(52,211,153,0.4)])" }
];

export default function ParticleMatrix() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    // 60 on mobile, 130 on desktop is the sweet spot for clean density without clutter
    const count = window.innerWidth < 768 ? 60 : 130;
    
    const generated: Particle[] = Array.from({ length: count }).map((_, i) => {
      const colorScheme = cyberColors[Math.floor(Math.random() * cyberColors.length)];
      return {
        id: i,
        char: codeChars[Math.floor(Math.random() * codeChars.length)],
        x: Math.random() * 100, 
        y: Math.random() * 100, 
        size: Math.floor(Math.random() * 6) + 12, // 12px to 18px (clean, legible text sizing)
        opacity: Math.random() * 0.25 + 0.20, // Crisp visibility floor (20% to 45% visible)
        duration: Math.random() * 20 + 20, 
        delay: Math.random() * -30,
        colorClass: colorScheme.text,
        glowClass: colorScheme.glow,
      };
    });

    setParticles(generated);
  }, []);

  return (
    // Removed the radial gradient mask so particles cascade across all sections flawlessly
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className={`absolute font-mono select-none font-bold ${p.colorClass} ${p.glowClass}`}
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            fontSize: `${p.size}px`,
            opacity: p.opacity,
          }}
          animate={{
            y: ["0vh", "-100vh"],
            x: ["0vw", Math.random() > 0.5 ? "3vw" : "-3vw"],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: "linear",
            delay: p.delay,
          }}
        >
          {p.char}
        </motion.div>
      ))}
    </div>
  );
}