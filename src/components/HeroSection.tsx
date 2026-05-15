"use client";

import { motion } from "framer-motion";
import { Activity } from "lucide-react";
import { GoogleDevLogo } from "./GoogleDevLogo";

export function HeroSection() {
  return (
    <div className="relative pt-20 pb-10 sm:pt-28 sm:pb-16 lg:pb-20 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mx-auto max-w-3xl flex flex-col items-center"
        >
          <div className="flex items-center justify-center gap-3 mb-6 bg-slate-900/60 p-3 px-6 rounded-full border border-slate-800">
            <span className="text-sm font-semibold text-slate-400 uppercase tracking-widest mr-2">Powered By</span>
            <GoogleDevLogo />
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
            <span className="block text-slate-50">AI DRS System</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300 glow-pulse pb-2 mt-2">
              Next-Gen Umpiring
            </span>
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-300">
            Upload a cricket clip and let AI review the decision.
            Experience cinematic broadcast-style analysis with our mock simulation.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
