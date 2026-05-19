import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { GitPullRequest, Flame } from "lucide-react";

interface GridNode {
  id: number;
  level: 0 | 1 | 2 | 3 | 4; 
}

export default function GitHeatmap() {
  const [nodes, setNodes] = useState<GridNode[]>([]);
  const [totalCommits, setTotalCommits] = useState(0);

  useEffect(() => {
    const totalNodes = 168;
    let commitAccumulator = 0;

    const generatedNodes: GridNode[] = Array.from({ length: totalNodes }).map((_, i) => {
      const rand = Math.random();
      let level: 0 | 1 | 2 | 3 | 4 = 0;
      let nodeCommits = 0;

      if (rand > 0.85) { level = 4; nodeCommits = Math.floor(Math.random() * 4) + 12; }
      else if (rand > 0.70) { level = 3; nodeCommits = Math.floor(Math.random() * 4) + 8; }
      else if (rand > 0.45) { level = 2; nodeCommits = Math.floor(Math.random() * 3) + 4; }
      else if (rand > 0.20) { level = 1; nodeCommits = Math.floor(Math.random() * 3) + 1; }

      commitAccumulator += nodeCommits;

      return {
        id: i,
        level,
      };
    });

    setNodes(generatedNodes);
    setTotalCommits(commitAccumulator);
  }, []);

  const getColorClass = (level: number) => {
    switch (level) {
      case 1: return "bg-emerald-950/40 border border-emerald-900/30";
      case 2: return "bg-emerald-800/40 border border-emerald-700/40";
      case 3: return "bg-emerald-600/60 border border-emerald-500/50 shadow-[0_0_8px_rgba(16,185,129,0.2)]";
      case 4: return "bg-emerald-400 border border-emerald-300 shadow-[0_0_12px_rgba(52,211,153,0.5)]";
      default: return "bg-white/2 border border-white/5"; 
    }
  };

  return (
    <div className="w-full border border-white/5 rounded-2xl bg-bg-secondary/20 backdrop-blur-md p-5 space-y-4 text-left font-mono">
      {/* Heatmap Metrics Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 text-xs">
        <div className="flex items-center gap-2">
          <GitPullRequest className="h-4 w-4 text-emerald-400" />
          <span className="text-text-secondary">Open Source Contributions</span>
        </div>
        
        <div className="flex items-center gap-4 text-[11px]">
          <span className="text-text-primary font-bold flex items-center gap-1">
            <Flame className="h-3.5 w-3.5 text-orange-500 animate-pulse" />
            {totalCommits.toLocaleString()} commits this year
          </span>
          <div className="flex items-center gap-1 text-text-secondary/50">
            <span>Less</span>
            <span className="w-2.5 h-2.5 rounded bg-white/5 border border-white/5" />
            <span className="w-2.5 h-2.5 rounded bg-emerald-950/40 border border-emerald-900/30" />
            <span className="w-2.5 h-2.5 rounded bg-emerald-600/60 border border-emerald-500/50" />
            <span className="w-2.5 h-2.5 rounded bg-emerald-400 border border-emerald-300" />
            <span>More</span>
          </div>
        </div>
      </div>

      {/* Grid Canvas Wrapper with strict width boundaries */}
      <div className="overflow-x-auto pb-1 -mx-2 px-2">
        {/* mx-auto centers the block across all device modes */}
        <div className="grid grid-flow-col grid-rows-7 gap-[5px] w-max mx-auto">
          {nodes.map((node) => (
            <motion.div
              key={node.id}
              whileHover={{ 
                scale: 1.3, 
                backgroundColor: "#34d399",
                boxShadow: "0 0 15px #34d399",
                zIndex: 20
              }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
              className={`h-[11px] w-[11px] rounded-[2px] transition-colors duration-300 cursor-pointer ${getColorClass(node.level)}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}