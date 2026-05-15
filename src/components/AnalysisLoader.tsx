"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Cpu, Target, Scan, Zap } from "lucide-react";
import { GoogleDevLogo } from "./GoogleDevLogo";
import { cn } from "@/lib/utils";

const STAGES = [
  { id: 1, text: "Tracking Ball Trajectory...", icon: Target },
  { id: 2, text: "Scanning Pitch Map & Impact...", icon: Scan },
  { id: 3, text: "Running Ultra-Edge Audio Sensors...", icon: Zap },
  { id: 4, text: "Consulting Gemini AI...", icon: Cpu },
  { id: 5, text: "Finalizing Decision...", icon: Cpu },
];

interface AnalysisLoaderProps {
  isReady: boolean;
  onComplete: () => void;
}

export function AnalysisLoader({ isReady, onComplete }: AnalysisLoaderProps) {
  const [currentStage, setCurrentStage] = useState(0);
  const [visibleLogs, setVisibleLogs] = useState<string[]>([]);

  useEffect(() => {
    if (currentStage >= STAGES.length - 1) {
      if (isReady) {
        const completeTimer = setTimeout(onComplete, 1000);
        return () => clearTimeout(completeTimer);
      }
      return; 
    }

    const timer = setTimeout(() => {
      setCurrentStage((prev) => prev + 1);
    }, 1500); // 1.5s per stage

    return () => clearTimeout(timer);
  }, [currentStage, isReady, onComplete]);

  useEffect(() => {
    let logIndex = 0;
    const fakeLogs = [
      "> INITIALIZING GEMINI 2.5 FLASH...",
      "> CALIBRATING STUMP CAMERAS...",
      "> MEASURING IMPACT ANGLE: 14.2 deg...",
      "> CHECKING SNICKO AUDIO SENSORS...",
      "> NOISE DETECTED AT 0.422s...",
      "> COMPUTING LBW PROBABILITY...",
      "> AWAITING FINAL AI VERDICT..."
    ];

    const logTimer = setInterval(() => {
      if (logIndex < fakeLogs.length) {
        setVisibleLogs(prev => [...prev, fakeLogs[logIndex]]);
        logIndex++;
      }
    }, 800);

    return () => clearInterval(logTimer);
  }, []);

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col items-center justify-center min-h-[400px] px-4">
      {/* IPL Themed Radar / Loader */}
      <div className="relative w-64 h-64 mb-12 flex items-center justify-center">
        {/* Outer Gold Rotating Ring */}
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 rounded-full border-4 border-dashed border-[#F39C12] opacity-70 shadow-[0_0_30px_rgba(243,156,18,0.4)]"
        />
        
        {/* Inner Blue Rotating Ring (Counter) */}
        <motion.div 
          animate={{ rotate: -360 }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
          className="absolute inset-4 rounded-full border-2 border-[#2980B9] opacity-50 shadow-[0_0_20px_rgba(41,128,185,0.4)]"
        />

        {/* Pulsing Core */}
        <motion.div 
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-8 rounded-full bg-gradient-to-br from-[#1A252C] to-[#0A192F] border-4 border-[#F39C12] flex items-center justify-center shadow-[inset_0_0_20px_rgba(243,156,18,0.5)] z-10"
        >
          {/* Logo inside core */}
          <div className="flex flex-col items-center">
            <span className="text-[#F39C12] font-black text-2xl tracking-tighter mb-1 uppercase drop-shadow-md">
              AI-DRS
            </span>
            <div className="flex items-center gap-1 scale-[0.6]">
              <GoogleDevLogo />
            </div>
          </div>
        </motion.div>

        {/* Scanning Line */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 z-20 pointer-events-none"
          style={{ originX: 0.5, originY: 0.5 }}
        >
          <div className="w-1/2 h-[2px] bg-gradient-to-r from-transparent to-[#F39C12] absolute top-1/2 left-1/2 shadow-[0_0_15px_rgba(243,156,18,1)]" />
        </motion.div>
      </div>

      {/* Dynamic Stage Text */}
      <div className="h-16 w-full flex items-center justify-center relative mb-8">
        {STAGES.map((stage, index) => {
          const Icon = stage.icon;
          const isActive = index === currentStage;
          const isPassed = index < currentStage;

          return (
            <motion.div
              key={stage.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ 
                opacity: isActive ? 1 : 0, 
                y: isActive ? 0 : -20,
                scale: isActive ? 1 : 0.9 
              }}
              className={cn(
                "absolute flex items-center gap-3 text-xl sm:text-2xl font-bold tracking-wide uppercase",
                isActive ? "text-[#F39C12] drop-shadow-[0_0_10px_rgba(243,156,18,0.6)]" : "text-slate-500 pointer-events-none"
              )}
            >
              <Icon className={cn("w-8 h-8", isActive ? "animate-pulse" : "")} />
              {stage.text}
            </motion.div>
          );
        })}
      </div>

      {/* IPL / Broadcast Style Progress Bar */}
      <div className="w-full max-w-md h-2 bg-[#0A192F] rounded-full overflow-hidden border border-[#1A252C] mb-8">
        <motion.div 
          className="h-full bg-gradient-to-r from-[#2980B9] via-[#F39C12] to-[#E74C3C]"
          initial={{ width: "0%" }}
          animate={{ width: `${Math.min(((currentStage + 1) / STAGES.length) * 100, 100)}%` }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        />
      </div>

      {/* Technical Terminal Output */}
      <div className="w-full max-w-lg bg-[#050B14] rounded-lg border border-[#1A252C] p-4 font-mono text-xs sm:text-sm h-32 overflow-hidden shadow-[0_0_15px_rgba(0,0,0,0.5)] relative">
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%] z-10 opacity-20" />
        <div className="text-[#F39C12] font-bold mb-2 uppercase border-b border-[#1A252C] pb-1 flex justify-between">
          <span>Processing Logs</span>
          <span className="text-[#34A853]">v1.0 Live</span>
        </div>
        <div className="flex flex-col gap-1">
          {visibleLogs.map((log, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-[#34A853]"
            >
              {log}
            </motion.div>
          ))}
        </div>
        <motion.div 
          animate={{ opacity: [1, 0] }} 
          transition={{ duration: 0.8, repeat: Infinity }}
          className="w-2 h-4 bg-[#34A853] mt-1"
        />
      </div>
    </div>
  );
}
