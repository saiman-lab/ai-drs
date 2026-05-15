"use client";

import { useState, useEffect } from "react";
import { HeroSection } from "@/components/HeroSection";
import { UploadBox } from "@/components/UploadBox";
import { MediaViewer } from "@/components/MediaViewer";
import { AnalysisLoader } from "@/components/AnalysisLoader";
import { ReplayOverlay } from "@/components/ReplayOverlay";
import { DecisionCard, DecisionType } from "@/components/DecisionCard";
import { Clock, Trash2 } from "lucide-react";

type AppState = "landing" | "preview" | "analyzing" | "replay" | "result";

interface HistoryItem {
  id: string;
  decision: DecisionType;
  confidence: number;
  timestamp: string;
}

const DECISION_MOCKS: { decision: DecisionType; reasons: string[] }[] = [
  { decision: "OUT", reasons: ["Impact in line and wickets hitting.", "Clear edge detected on Ultra-Edge.", "Plumb in front, ball tracking shows hitting middle stump."] },
  { decision: "NOT OUT", reasons: ["Impact outside off-stump.", "No bat contact detected.", "Missing leg stump by a margin.", "Ball bounced before being caught."] },
  { decision: "WIDE", reasons: ["Ball passed beyond the wide guideline.", "Too high, passing over the batter's head."] },
  { decision: "FAIR DELIVERY", reasons: ["Pitching in line, regular delivery.", "Foot behind the crease, legal delivery."] },
  { decision: "VALID CATCH", reasons: ["Catch completed with control, fingers under the ball.", "Clean take, no bounce detected."] },
  { decision: "INVALID CATCH", reasons: ["Ball touched the grass before control was established.", "Fielder stepped on the boundary rope."] },
];

export default function Home() {
  const [appState, setAppState] = useState<AppState>("landing");
  const [mediaUrl, setMediaUrl] = useState<string | null>(null);
  const [mediaType, setMediaType] = useState<"video" | "image">("video");
  const [rawFile, setRawFile] = useState<File | null>(null);
  const [fileSeed, setFileSeed] = useState<number>(0);
  const [result, setResult] = useState<{ decision: DecisionType; confidence: number; reason: string } | null>(null);
  const [isAiReady, setIsAiReady] = useState(false);
  const [history, setHistory] = useState<HistoryItem[]>([]);

  // Load history on mount
  useEffect(() => {
    const saved = localStorage.getItem("ai_drs_history");
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {}
    }
  }, []);

  const saveToHistory = (decision: DecisionType, confidence: number) => {
    const newItem: HistoryItem = {
      id: Math.random().toString(36).substring(7),
      decision,
      confidence,
      timestamp: new Date().toLocaleTimeString(),
    };
    const newHistory = [newItem, ...history].slice(0, 5); // Keep last 5
    setHistory(newHistory);
    localStorage.setItem("ai_drs_history", JSON.stringify(newHistory));
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem("ai_drs_history");
  };

  const handleMediaSelected = (file: File) => {
    const url = URL.createObjectURL(file);
    setMediaUrl(url);
    setRawFile(file);
    setMediaType(file.type.includes("image") ? "image" : "video");
    
    // Generate a simple deterministic seed from file name and size
    let seed = file.size;
    for (let i = 0; i < file.name.length; i++) {
      seed += file.name.charCodeAt(i) * (i + 1);
    }
    setFileSeed(seed);
    
    setAppState("preview");
  };

  const handleAnalyze = async () => {
    setAppState("analyzing");
    setIsAiReady(false);

    // Deterministic random-like function based on seed
    const pseudoRandom = (seed: number, index: number) => {
      const x = Math.sin(seed + index) * 10000;
      return x - Math.floor(x);
    };

    const runFallback = () => {
      const mockCategory = DECISION_MOCKS[Math.floor(pseudoRandom(fileSeed, 1) * DECISION_MOCKS.length)];
      const mockReason = mockCategory.reasons[Math.floor(pseudoRandom(fileSeed, 2) * mockCategory.reasons.length)];
      const mockConfidence = Math.floor(pseudoRandom(fileSeed, 3) * (98 - 80 + 1) + 80); // 80 to 98
      setResult({
        decision: mockCategory.decision,
        confidence: mockConfidence,
        reason: mockReason
      });
      saveToHistory(mockCategory.decision, mockConfidence);
      setIsAiReady(true);
    };

    if (!rawFile) {
      runFallback();
      return;
    }

    try {
      const reader = new FileReader();
      reader.readAsDataURL(rawFile);
      reader.onload = async () => {
        try {
          const base64Data = (reader.result as string).split(',')[1];
          const res = await fetch("/api/analyze", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ base64Data, mimeType: rawFile.type })
          });
          
          const data = await res.json();
          if (data.fallback) {
            console.log("Using fallback logic:", data.message);
            runFallback();
          } else if (data.result) {
            const parsed = JSON.parse(data.result);
            const decisionType = parsed.decision.toUpperCase() as DecisionType;
            setResult({
              decision: decisionType,
              confidence: parsed.confidence,
              reason: parsed.reason
            });
            saveToHistory(decisionType, parsed.confidence);
            setIsAiReady(true);
          } else {
            runFallback();
          }
        } catch (e) {
          console.error("API error", e);
          runFallback();
        }
      };
    } catch (e) {
      console.error(e);
      runFallback();
    }
  };

  const handleAnalysisComplete = () => {
    setAppState("replay");
  };

  const handleReplayComplete = () => {
    setAppState("result");
  };

  const handleReset = () => {
    if (mediaUrl) {
      URL.revokeObjectURL(mediaUrl);
    }
    setMediaUrl(null);
    setResult(null);
    setAppState("landing");
  };

  return (
    <main className="flex-1 flex flex-col pt-10 pb-20">
      {/* Dynamic Content Area based on state */}
      
      {appState === "landing" && (
        <div className="flex-1 flex flex-col justify-center gap-12 w-full max-w-5xl mx-auto px-4">
          <HeroSection />
          <UploadBox onMediaSelected={handleMediaSelected} />
          
          {history.length > 0 && (
            <div className="w-full max-w-2xl mx-auto mt-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="flex items-center justify-between mb-4 px-2">
                <h3 className="text-sm font-semibold text-slate-300 flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  Recent Reviews
                </h3>
                <button onClick={clearHistory} className="text-xs text-slate-500 hover:text-red-400 transition-colors flex items-center gap-1">
                  <Trash2 className="w-3 h-3" />
                  Clear
                </button>
              </div>
              <div className="bg-slate-900/50 border border-slate-800 rounded-xl overflow-hidden backdrop-blur-sm">
                {history.map((item, idx) => (
                  <div key={item.id} className={`flex items-center justify-between p-4 ${idx !== history.length - 1 ? 'border-b border-slate-800' : ''}`}>
                    <div className="flex items-center gap-3">
                      <div className={`w-2 h-2 rounded-full ${['OUT', 'INVALID CATCH', 'WIDE'].includes(item.decision) ? 'bg-red-500' : 'bg-green-500'}`} />
                      <span className="font-bold text-slate-200 text-sm">{item.decision}</span>
                    </div>
                    <div className="flex items-center gap-4 text-xs font-mono text-slate-400">
                      <span>{item.confidence}% Conf</span>
                      <span>{item.timestamp}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {appState === "preview" && mediaUrl && (
        <div className="flex-1 flex flex-col justify-center animate-in fade-in duration-500">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-white mb-2">Evidence Uploaded</h2>
            <p className="text-slate-400">Review the evidence before sending it to the Third Umpire AI.</p>
          </div>
          <MediaViewer mediaUrl={mediaUrl} mediaType={mediaType} onAnalyze={handleAnalyze} />
          
          <div className="mt-8 text-center">
             <button onClick={handleReset} className="text-sm text-slate-500 hover:text-slate-300 transition-colors">
               Cancel and upload another file
             </button>
          </div>
        </div>
      )}

      {appState === "analyzing" && (
        <div className="flex-1 flex flex-col justify-center animate-in zoom-in-95 duration-500">
          <AnalysisLoader isReady={isAiReady} onComplete={handleAnalysisComplete} />
        </div>
      )}

      {appState === "replay" && (
        <div className="flex-1 flex flex-col justify-center items-center px-4 animate-in fade-in duration-700">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-red-500 uppercase tracking-widest animate-pulse">
              Generating Hawk-Eye Simulation
            </h2>
          </div>
          <ReplayOverlay onReplayComplete={handleReplayComplete} />
        </div>
      )}

      {appState === "result" && result && (
        <div className="flex-1 flex flex-col justify-center animate-in slide-in-from-bottom-10 duration-700">
          <DecisionCard 
            decision={result.decision}
            confidence={result.confidence}
            reason={result.reason}
            onReset={handleReset}
          />
        </div>
      )}

    </main>
  );
}
