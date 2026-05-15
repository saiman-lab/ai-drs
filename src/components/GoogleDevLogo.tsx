"use client";

import { cn } from "@/lib/utils";

export function GoogleDevLogo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div className="flex font-bold tracking-tight text-xl">
        <span className="text-[#4285F4]">G</span>
        <span className="text-[#EA4335]">o</span>
        <span className="text-[#FBBC05]">o</span>
        <span className="text-[#4285F4]">g</span>
        <span className="text-[#34A853]">l</span>
        <span className="text-[#EA4335]">e</span>
      </div>
      <div className="text-slate-300 font-semibold text-lg flex items-center gap-1">
        <span className="text-slate-500 font-normal">for</span> Developers
      </div>
      <div className="flex items-center text-slate-400 font-bold ml-1 text-sm bg-slate-800/50 px-2 py-0.5 rounded border border-slate-700">
        <span className="text-[#4285F4]">&lt;</span>
        <span className="text-[#FBBC05]">/</span>
        <span className="text-[#34A853]">&gt;</span>
      </div>
    </div>
  );
}
