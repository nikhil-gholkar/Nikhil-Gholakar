import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Home, User, Briefcase, Mail, Terminal } from "lucide-react";

interface NavItem {
  label: string;
  id: string;
  icon: React.ComponentType<{ className?: string }>;
}

const navItems: NavItem[] = [
  { label: "Home", id: "home", icon: Home },
  { label: "About", id: "about", icon: User },
  { label: "Projects", id: "projects", icon: Briefcase },
  { label: "Contact", id: "contact", icon: Mail },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  // Scroll spy logic to track positions smoothly
  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map((item) => document.getElementById(item.id));
      const scrollPosition = window.scrollY + window.innerHeight / 2;

      sections.forEach((section) => {
        if (!section) return;
        const top = section.offsetTop;
        const height = section.offsetHeight;

        if (scrollPosition >= top && scrollPosition < top + height) {
          setActiveSection(section.id);
        }
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* ================= DESKTOP: BOTTOM FLOATING CYBER DOCK ================= */}
      <div className="hidden md:block fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
        <motion.div 
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring" as const, stiffness: 260, damping: 20 }}
          className="flex items-end gap-4 px-6 py-3 rounded-2xl border border-white/10 bg-bg-secondary/40 backdrop-blur-xl shadow-[0_0_50px_rgba(112,0,255,0.15)] relative group"
        >
          {/* Subtle dock glow reflection */}
          <div className="absolute -inset-px rounded-2xl bg-gradient-to-r from-accent-glow/20 via-cyan-500/10 to-accent-glow/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none -z-10" />

          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            const isHovered = hoveredItem === item.id;

            return (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                onMouseEnter={() => setHoveredItem(item.id)}
                onMouseLeave={() => setHoveredItem(null)}
                className="relative flex flex-col items-center justify-center cursor-pointer transition-all duration-200"
                style={{
                  width: isHovered ? "56px" : "46px",
                  height: isHovered ? "56px" : "46px",
                }}
              >
                {/* Magnetic Accent Capsule */}
                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      layoutId="desktopActiveGlow"
                      className="absolute inset-0 bg-gradient-to-tr from-accent-glow/20 to-purple-500/10 border border-accent-glow/40 rounded-xl -z-10 shadow-[0_0_20px_rgba(112,0,255,0.3)]"
                      transition={{ type: "spring", stiffness: 300, damping: 25 }}
                    />
                  )}
                </AnimatePresence>

                {/* Micro Tooltip */}
                <AnimatePresence>
                  {isHovered && (
                    <motion.span
                      initial={{ opacity: 0, y: -10, scale: 0.9 }}
                      animate={{ opacity: 1, y: -45, scale: 1 }}
                      exit={{ opacity: 0, y: -10, scale: 0.9 }}
                      className="absolute px-2 py-1 rounded bg-bg-primary border border-white/10 text-[10px] font-mono font-semibold text-text-primary tracking-wider uppercase pointer-events-none whitespace-nowrap"
                    >
                      ./{item.label.toLowerCase()}
                    </motion.span>
                  )}
                </AnimatePresence>

                <Icon className={`h-5 w-5 transition-transform duration-200 ${
                  isActive ? "text-cyan-400" : "text-text-secondary group-hover:text-text-primary"
                }`} />

                {/* Active Underline Dot */}
                {isActive && (
                  <motion.span 
                    layoutId="activeDot"
                    className="absolute bottom-1 w-1 h-1 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]"
                  />
                )}
              </button>
            );
          })}
        </motion.div>
      </div>

      {/* ================= MOBILE: BOTTOM SYSTEM BAR ================= */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 border-t border-white/5 bg-bg-primary/80 backdrop-blur-lg pb-safe">
        <div className="flex h-16 items-center justify-around px-2 relative">
          
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;

            return (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="relative flex flex-col items-center justify-center w-16 h-full text-center transition-colors cursor-pointer"
              >
                {/* Horizontal Sliding Pill Backplate */}
                {isActive && (
                  <motion.div
                    layoutId="mobileActivePill"
                    className="absolute w-12 h-8 bg-white/5 rounded-lg border border-white/10 -z-10"
                    transition={{ type: "spring", stiffness: 350, damping: 28 }}
                  />
                )}

                <Icon className={`h-5 w-5 transition-all duration-300 ${
                  isActive ? "text-accent-glow -translate-y-1 scale-110" : "text-text-secondary"
                }`} />
                
                <span className={`text-[10px] font-mono mt-1 tracking-tight transition-all duration-300 ${
                  isActive ? "text-text-primary scale-100 opacity-100" : "text-text-secondary/70 opacity-80"
                }`}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Top Brand Logo Accent (Keeps the desktop site branded without the classic nav headers) */}
      <div className="fixed top-6 left-6 z-50 flex items-center gap-2 pointer-events-none select-none">
        <Terminal className="h-5 w-5 text-accent-glow" />
        <span className="font-mono text-sm font-bold tracking-wider text-text-primary">
          DEV<span className="text-cyan-400">/</span>Nikhil.Gholakar
        </span>
      </div>
    </>
  );
}