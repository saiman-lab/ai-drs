"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { TrajectoryAnimation } from "./TrajectoryAnimation";
import { UltraEdgeAnimation } from "./UltraEdgeAnimation";

interface ReplayOverlayProps {
  onReplayComplete: () => void;
}

export function ReplayOverlay({ onReplayComplete }: ReplayOverlayProps) {
  const [showAnimation, setShowAnimation] = useState(false);

  useEffect(() => {
    // Show trajectory after a short delay for dramatic effect
    const timer1 = setTimeout(() => {
      setShowAnimation(true);
    }, 1000);

    // End replay after animation completes
    const timer2 = setTimeout(() => {
      onReplayComplete();
    }, 6000); // Extended slightly for the Ultra-Edge to show

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [onReplayComplete]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="relative w-full max-w-4xl mx-auto glass-panel rounded-3xl overflow-hidden shadow-2xl neon-border aspect-video bg-slate-900"
    >
      {/* Background styling for the simulated video area */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-800 via-slate-900 to-black">
        {/* Pitch simulation styling */}
        <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-green-900/20 perspective-[1000px]">
          <div className="w-full h-full border-t border-slate-700/50" />
        </div>
      </div>

      <div className="absolute top-6 left-6 z-30">
        <div className="bg-red-600 text-white font-black px-4 py-1 text-sm tracking-widest rounded-sm border border-red-500 shadow-[0_0_15px_rgba(220,38,38,0.5)]">
          THIRD UMPIRE REVIEW
        </div>
      </div>

      <div className="absolute top-6 right-6 z-30">
        <div className="flex items-center gap-2 bg-black/60 backdrop-blur px-3 py-1 rounded border border-slate-700">
          <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
          <span className="text-xs font-mono text-white">LIVE TRACKING</span>
        </div>
      </div>

      {/* Trajectory visualization */}
      {showAnimation && <TrajectoryAnimation />}
      
      {/* Ultra-Edge Graph Simulation */}
      {showAnimation && <UltraEdgeAnimation />}

      {/* Scanline overlay effect */}
      <div className="absolute inset-0 pointer-events-none z-40 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjMDAwIiBmaWxsLW9wYWNpdHk9IjAuMSIvPgo8L3N2Zz4=')] opacity-50 mix-blend-overlay" />
      
      <div className="absolute inset-0 pointer-events-none z-40 bg-gradient-to-t from-blue-900/40 via-transparent to-transparent" />
    </motion.div>
  );
}
