"use client";

import { motion } from "framer-motion";
import { CheckCircle, XCircle, AlertTriangle, Download, Share2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useRef, useState } from "react";
import * as htmlToImage from "html-to-image";

export type DecisionType = "OUT" | "NOT OUT" | "WIDE" | "FAIR DELIVERY" | "VALID CATCH" | "INVALID CATCH";

interface DecisionCardProps {
  decision: DecisionType;
  confidence: number;
  reason: string;
  onReset: () => void;
}

export function DecisionCard({ decision, confidence, reason, onReset }: DecisionCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isExporting, setIsExporting] = useState(false);
  
  const isPositive = ["NOT OUT", "FAIR DELIVERY", "VALID CATCH"].includes(decision);
  const isNegative = ["OUT", "INVALID CATCH", "WIDE"].includes(decision);

  const getIcon = () => {
    if (isPositive) return <CheckCircle className="w-16 h-16 text-green-400" />;
    if (isNegative) return <XCircle className="w-16 h-16 text-red-500" />;
    return <AlertTriangle className="w-16 h-16 text-yellow-500" />;
  };

  const getColorClass = () => {
    if (isPositive) return "text-green-400 shadow-[0_0_30px_rgba(74,222,128,0.4)]";
    if (isNegative) return "text-red-500 shadow-[0_0_30px_rgba(239,68,68,0.4)]";
    return "text-yellow-400 shadow-[0_0_30px_rgba(250,204,21,0.4)]";
  };

  const handleExport = async () => {
    if (!cardRef.current) return;
    setIsExporting(true);
    
    try {
      const dataUrl = await htmlToImage.toPng(cardRef.current, {
        backgroundColor: "#020617",
        pixelRatio: 2,
      });
      
      const link = document.createElement("a");
      link.href = dataUrl;
      link.download = `AI-DRS-Report-${Date.now()}.png`;
      link.click();
    } catch (err) {
      console.error("Export failed", err);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 50 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
      className="max-w-xl mx-auto w-full px-4 flex flex-col gap-6"
    >
      <div 
        ref={cardRef}
        className={cn(
          "glass-panel rounded-3xl p-8 border-t-4 flex flex-col items-center text-center relative overflow-hidden",
          isPositive ? "border-t-green-400" : isNegative ? "border-t-red-500" : "border-t-yellow-400"
        )}
      >
        {/* Decorative background glow based on decision */}
        <div className={cn(
          "absolute top-0 left-1/2 -translate-x-1/2 w-32 h-32 blur-[60px] opacity-50",
          isPositive ? "bg-green-500" : isNegative ? "bg-red-500" : "bg-yellow-500"
        )} />

        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, type: "spring" }}
          className="relative z-10 mb-4 bg-slate-900/50 p-4 rounded-full"
        >
          {getIcon()}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="relative z-10 w-full"
        >
          <h2 className={cn("text-4xl sm:text-5xl md:text-6xl font-black tracking-tight mb-2 uppercase break-words", getColorClass())}>
            {decision}
          </h2>
          
          <div className="flex justify-center items-center gap-4 my-6">
            <div className="h-px bg-slate-700 flex-1" />
            <div className="text-sm font-mono text-cyan-400 font-bold bg-cyan-500/10 px-4 py-1 rounded-full border border-cyan-500/30 shadow-[0_0_10px_rgba(34,211,238,0.2)]">
              CONFIDENCE: {confidence}%
            </div>
            <div className="h-px bg-slate-700 flex-1" />
          </div>
          
          <div className="bg-slate-900/60 p-4 rounded-2xl border border-slate-700/50 mb-3 backdrop-blur-sm">
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">AI Reasoning</h3>
            <p className="text-lg text-slate-200 font-medium italic">
              "{reason}"
            </p>
          </div>
          
          <div className="bg-blue-900/20 p-3 rounded-xl border border-blue-800/30 mb-4 text-left">
            <h3 className="text-[10px] font-bold text-blue-400 uppercase tracking-widest flex items-center gap-2 mb-1">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>
              ICC Rulebook Reference
            </h3>
            <p className="text-xs text-blue-200 leading-relaxed">
              {decision === "OUT" && "Law 36 (LBW) / Law 32 (Bowled): The batter is out if the ball hits the wicket, or if it would have hit the wicket but was intercepted by the batter's body without first hitting the bat."}
              {decision === "NOT OUT" && "Law 36 (LBW) / Law 33 (Caught): The umpire shall rule Not Out if there is reasonable doubt, such as the ball missing the stumps, hitting the bat first, or touching the ground before a catch."}
              {decision === "WIDE" && "Law 22 (Wide ball): If the bowler bowls a ball that is not sufficiently within reach for the batter to hit it with a normal cricket stroke, it shall be called a Wide."}
              {decision === "FAIR DELIVERY" && "Law 21 (No ball): The delivery is fair if the bowler's front foot lands with some part behind the popping crease and does not violate height restrictions."}
              {decision === "VALID CATCH" && "Law 33 (Caught): The striker is out Caught if a ball delivered by the bowler touches their bat and is held by a fielder before touching the ground."}
              {decision === "INVALID CATCH" && "Law 33.3 (Making a catch): A catch is invalid if the ball touches the ground before the fielder establishes complete control over both the ball and their own movement."}
            </p>
          </div>
          
          <div className="text-[10px] text-slate-500 font-mono flex items-center justify-center gap-2 mt-2">
            <span>AI DRS SYSTEM v1.0</span>
            <div className="w-1 h-1 rounded-full bg-slate-600" />
            <span>TIMESTAMP: {new Date().toLocaleTimeString()}</span>
          </div>
        </motion.div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 w-full">
        <button
          onClick={onReset}
          className="flex-1 px-8 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold transition-all shadow-lg border border-slate-600 hover:border-slate-500"
        >
          Review Another Clip
        </button>
        <button
          onClick={handleExport}
          disabled={isExporting}
          className="flex-1 px-8 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold transition-all shadow-[0_0_15px_rgba(37,99,235,0.4)] flex items-center justify-center gap-2 disabled:opacity-50"
        >
          {isExporting ? (
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
          ) : (
            <>
              <Download className="w-4 h-4" />
              Download Report
            </>
          )}
        </button>
      </div>
    </motion.div>
  );
}
