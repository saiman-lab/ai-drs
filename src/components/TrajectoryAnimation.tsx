"use client";

import { motion } from "framer-motion";

export function TrajectoryAnimation() {
  return (
    <div className="absolute inset-0 z-20 pointer-events-none flex items-center justify-center">
      <svg
        viewBox="0 0 800 400"
        className="w-full h-full drop-shadow-[0_0_8px_rgba(59,130,246,0.8)]"
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Pitch / Field Context (Mocked) */}
        <line x1="100" y1="350" x2="700" y2="350" stroke="#334155" strokeWidth="2" />
        <rect x="680" y="250" width="10" height="100" fill="#cbd5e1" opacity="0.8" />
        <rect x="692" y="250" width="10" height="100" fill="#cbd5e1" opacity="0.8" />
        <rect x="704" y="250" width="10" height="100" fill="#cbd5e1" opacity="0.8" />

        {/* The Trajectory Path */}
        <motion.path
          d="M 100,150 Q 400,50 690,300"
          fill="none"
          stroke="url(#trajectoryGradient)"
          strokeWidth="6"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, ease: "easeOut", delay: 0.5 }}
        />

        {/* The moving cricket ball */}
        <motion.circle
          r="8"
          fill="#ef4444" // Red ball
          className="drop-shadow-[0_0_10px_rgba(239,68,68,0.9)]"
          initial={{ offsetDistance: "0%" }}
          animate={{ offsetDistance: "100%" }}
          transition={{ duration: 2, ease: "easeOut", delay: 0.5 }}
          style={{ offsetPath: 'path("M 100,150 Q 400,50 690,300")' }}
        />

        {/* Impact indicator */}
        <motion.circle
          cx="690"
          cy="300"
          r="20"
          fill="none"
          stroke="#ef4444"
          strokeWidth="2"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: [0, 1.5, 2], opacity: [0, 1, 0] }}
          transition={{ duration: 1, delay: 2.5, repeat: 2 }}
        />

        <defs>
          <linearGradient id="trajectoryGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0" />
            <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#ef4444" stopOpacity="1" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
