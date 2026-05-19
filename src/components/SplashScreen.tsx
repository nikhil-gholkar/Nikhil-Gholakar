import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Terminal, ShieldCheck } from "lucide-react";

interface LogMessage {
  text: string;
  type: "info" | "success" | "warn";
}

const bootLogs: LogMessage[] = [
  { text: "Initializing secure system handshake...", type: "info" },
  { text: "Loading environment configurations // matrix-v4.0.0", type: "info" },
  { text: "Allocating virtual DOM clusters... OK", type: "success" },
  { text: "Hydrating asset stream buffers [avatar.jpg, particle_matrix]... Done", type: "success" },
  { text: "Establishing encrypted port socket connection to secure_channel.sh", type: "info" },
  { text: "Compiling core UI architecture dependencies...", type: "info" },
  { text: "Optimizing layout rendering tree elements... OK", type: "success" },
  { text: "System fully integrated. Deploying production profile viewport...", type: "success" },
];

export default function SplashScreen({ onComplete }: { onComplete: () => void }) {
  const [logs, setLogs] = useState<LogMessage[]>([]);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Disable scrolling while loading
    document.body.style.overflow = "hidden";

    // 1. Progress Bar Interval
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 1;
      });
    }, 25);

    // 2. Safe Sequential Log Printing Logic
    let currentLogIndex = 0;
    let logTimeout: NodeJS.Timeout;

    const printLogs = () => {
      // CRITICAL GUARD: Only print if the item actually exists in bootLogs
      if (currentLogIndex < bootLogs.length) {
        const nextLog = bootLogs[currentLogIndex];
        if (nextLog) {
          setLogs((prev) => [...prev, nextLog]);
          currentLogIndex++;
          logTimeout = setTimeout(printLogs, Math.random() * 150 + 100);
        }
      }
    };
    
    printLogs();

    // 3. Complete and unlock scroll after 3.2 seconds
    const completionTimeout = setTimeout(() => {
      document.body.style.overflow = "unset";
      onComplete();
    }, 3200);

    return () => {
      clearInterval(progressInterval);
      clearTimeout(logTimeout);
      clearTimeout(completionTimeout);
      document.body.style.overflow = "unset";
    };
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[999] flex flex-col justify-between bg-bg-primary p-6 font-mono text-xs md:text-sm">
      {/* Top Status Indicators */}
      <div className="flex items-center justify-between border-b border-white/5 pb-4 text-text-secondary/60 select-none">
        <div className="flex items-center gap-2">
          <Terminal className="h-4 w-4 text-accent-glow animate-pulse" />
          <span>PORTFOLIO_BOOT_SEQUENCE_OS</span>
        </div>
        <div className="flex items-center gap-4">
          <span>SECURE_MODE</span>
          <span>SYS_VAL: 0x77AF</span>
        </div>
      </div>

      {/* Terminal Output Stream Area */}
      <div className="flex-1 my-6 overflow-y-auto space-y-2 text-left max-w-3xl font-mono leading-relaxed">
        {logs.map((log, index) => {
          // Double-check check to make absolutely sure log exists before rendering properties
          if (!log) return null;

          return (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.15 }}
              key={index}
              className="flex items-start gap-2"
            >
              <span className="text-text-secondary/30 select-none">[{index + 1}]</span>
              <span
                className={
                  log.type === "success"
                    ? "text-emerald-400"
                    : log.type === "warn"
                    ? "text-yellow-400"
                    : "text-text-secondary"
                }
              >
                {log.type === "success" && "✔ "}
                {log.type === "info" && "❯ "}
                {log.text}
              </span>
            </motion.div>
          );
        })}
      </div>

      {/* Bottom Progress Metrics Section */}
      <div className="border-t border-white/5 pt-4 space-y-3 select-none">
        <div className="flex items-center justify-between text-text-secondary font-semibold text-[10px] sm:text-xs">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-emerald-400" />
            <span>CORE_PACKETS_COMPILED</span>
          </div>
          <span className="text-cyan-400 font-bold">{progress}%</span>
        </div>

        {/* Visual Loading Bar Meter */}
        <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
          <motion.div
            className="h-full bg-gradient-to-r from-accent-glow to-cyan-400"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}