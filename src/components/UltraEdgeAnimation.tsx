"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export function UltraEdgeAnimation() {
  const [bars, setBars] = useState<number[]>(Array(50).fill(10));
  const [spike, setSpike] = useState(false);

  useEffect(() => {
    // Animate normal noise
    const interval = setInterval(() => {
      if (!spike) {
        setBars(Array.from({ length: 50 }, () => Math.random() * 20 + 5));
      }
    }, 100);

    // Trigger dramatic spike halfway through
    const spikeTimer = setTimeout(() => {
      setSpike(true);
      const spikeBars = Array.from({ length: 50 }, (_, i) => {
        // Create a massive spike in the middle
        const distanceToCenter = Math.abs(25 - i);
        if (distanceToCenter < 5) {
          return 100 - distanceToCenter * 15 + (Math.random() * 20); // Massive spike
        }
        return Math.random() * 20 + 5; // Base noise
      });
      setBars(spikeBars);

      // Return to normal
      setTimeout(() => setSpike(false), 800);
    }, 2000);

    return () => {
      clearInterval(interval);
      clearTimeout(spikeTimer);
    };
  }, [spike]);

  return (
    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-black/80 backdrop-blur-md border border-slate-700/80 rounded-xl p-3 sm:p-4 flex flex-col items-center shadow-[0_0_20px_rgba(0,0,0,0.8)] z-50 w-[90%] sm:w-auto max-w-[320px]">
      <div className="flex items-center gap-2 mb-2 w-full justify-between">
        <span className="text-[10px] font-mono text-cyan-400 tracking-widest font-bold">ULTRA-EDGE SENSOR</span>
        <div className={`w-2 h-2 rounded-full ${spike ? 'bg-red-500 animate-ping' : 'bg-green-500'}`} />
      </div>
      <div className="flex items-end gap-[1px] sm:gap-[2px] h-12 sm:h-16 w-full justify-center overflow-hidden">
        {bars.map((height, i) => (
          <motion.div
            key={i}
            className="w-1 flex-1 bg-cyan-400 max-w-[4px]"
            initial={{ height: 10 }}
            animate={{ height: `${height}%`, backgroundColor: height > 60 ? "#ef4444" : "#22d3ee" }}
            transition={{ duration: 0.1 }}
          />
        ))}
      </div>
      {spike && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="absolute -top-10 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded shadow-lg border border-red-400 whitespace-nowrap"
        >
          CONTACT DETECTED
        </motion.div>
      )}
    </div>
  );
}
