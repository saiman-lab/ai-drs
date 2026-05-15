"use client";

import { motion } from "framer-motion";
import { PlayCircle, PenTool, Eraser, Settings2 } from "lucide-react";
import { useRef, useState, useEffect } from "react";
import { cn } from "@/lib/utils";

interface MediaViewerProps {
  mediaUrl: string;
  mediaType: "video" | "image";
  onAnalyze: () => void;
}

export function MediaViewer({ mediaUrl, mediaType, onAnalyze }: MediaViewerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [isDrawing, setIsDrawing] = useState(false);
  const [isDrawingMode, setIsDrawingMode] = useState(false);

  // Video playback controls
  const togglePlay = () => {
    if (!videoRef.current || mediaType === "image") return;
    if (isPlaying) {
      videoRef.current.pause();
    } else {
      videoRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const changeSpeed = (rate: number) => {
    setPlaybackRate(rate);
    if (videoRef.current) {
      videoRef.current.playbackRate = rate;
    }
  };

  // Canvas drawing logic
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Resize canvas to match parent
    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      ctx.strokeStyle = "#ef4444"; // Red marker
      ctx.lineWidth = 4;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    return () => window.removeEventListener("resize", resizeCanvas);
  }, []);

  const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawingMode || !canvasRef.current) return;
    setIsDrawing(true);
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : (e as React.MouseEvent).clientY;
    
    ctx.beginPath();
    ctx.moveTo(clientX - rect.left, clientY - rect.top);
  };

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing || !isDrawingMode || !canvasRef.current) return;
    e.preventDefault(); // prevent scrolling while drawing on touch
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : (e as React.MouseEvent).clientY;

    ctx.lineTo(clientX - rect.left, clientY - rect.top);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full max-w-4xl mx-auto px-4"
    >
      <div className="glass-panel rounded-3xl overflow-hidden p-2 relative neon-border">
        <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-950 group flex items-center justify-center select-none touch-none">
          {mediaType === "video" ? (
            <video
              ref={videoRef}
              src={mediaUrl}
              className="w-full h-full object-cover"
              onEnded={() => setIsPlaying(false)}
              controls={false}
              crossOrigin="anonymous"
            />
          ) : (
            <img src={mediaUrl} alt="Uploaded evidence" className="w-full h-full object-contain pointer-events-none" />
          )}

          {/* Telestrator Canvas */}
          <canvas
            ref={canvasRef}
            onMouseDown={startDrawing}
            onMouseMove={draw}
            onMouseUp={stopDrawing}
            onMouseOut={stopDrawing}
            onTouchStart={startDrawing}
            onTouchMove={draw}
            onTouchEnd={stopDrawing}
            className={cn(
              "absolute inset-0 w-full h-full z-20",
              isDrawingMode ? "cursor-crosshair pointer-events-auto" : "pointer-events-none"
            )}
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 pointer-events-none z-10" />
          
          {mediaType === "video" && !isPlaying && !isDrawingMode && (
            <button
              onClick={togglePlay}
              className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 transition-all duration-300 z-10"
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="rounded-full bg-blue-500/20 p-4 backdrop-blur-md border border-blue-400/30 text-blue-400 hover:text-blue-300 hover:scale-110 transition-transform"
              >
                <PlayCircle className="w-16 h-16" />
              </motion.div>
            </button>
          )}

          <div className="absolute top-4 left-4 flex items-center gap-2 z-30">
            <span className="flex h-3 w-3 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
            </span>
            <span className="text-xs font-bold text-white tracking-widest drop-shadow-md">
              {mediaType === "video" ? "RAW FOOTAGE" : "RAW IMAGE"}
            </span>
          </div>

          {/* Telestrator Controls */}
          <div className="absolute top-4 right-4 flex items-center gap-2 z-30 bg-black/60 backdrop-blur rounded-lg p-1 border border-slate-700">
            <button 
              onClick={() => setIsDrawingMode(!isDrawingMode)}
              className={cn("p-2 rounded-md transition-colors", isDrawingMode ? "bg-blue-600 text-white" : "text-slate-400 hover:text-white hover:bg-slate-800")}
              title="Toggle Telestrator"
            >
              <PenTool className="w-4 h-4" />
            </button>
            <button 
              onClick={clearCanvas}
              className="p-2 rounded-md text-slate-400 hover:text-red-400 hover:bg-slate-800 transition-colors"
              title="Clear Drawings"
            >
              <Eraser className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-6 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="flex-1 w-full grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <h3 className="text-sm font-semibold text-slate-100 mb-2 flex items-center gap-2">
                <Settings2 className="w-4 h-4 text-blue-400" />
                Processing Config
              </h3>
              <select className="w-full bg-slate-900 border border-slate-700 text-sm rounded-lg px-3 py-2 text-slate-200 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all">
                <option>Auto-Detect Angle</option>
                <option>Stump Cam</option>
                <option>Point/Square Leg</option>
                <option>Drone Overhead</option>
              </select>
            </div>
            
            {mediaType === "video" && (
              <div>
                <h3 className="text-sm font-semibold text-slate-100 mb-2">Playback Speed</h3>
                <div className="flex bg-slate-900 rounded-lg p-1 border border-slate-700">
                  {[0.25, 0.5, 1].map((rate) => (
                    <button
                      key={rate}
                      onClick={() => changeSpeed(rate)}
                      className={cn(
                        "flex-1 text-xs py-1.5 rounded-md font-medium transition-all",
                        playbackRate === rate ? "bg-slate-700 text-white shadow-sm" : "text-slate-400 hover:text-slate-200"
                      )}
                    >
                      {rate}x
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <button
            onClick={onAnalyze}
            className="w-full lg:w-auto relative overflow-hidden rounded-full bg-blue-600 px-8 py-4 text-sm font-bold text-white shadow-[0_0_20px_rgba(37,99,235,0.5)] hover:bg-blue-500 transition-all duration-300 group shrink-0"
          >
            <span className="relative z-10 flex items-center gap-2 justify-center">
              <ActivityIcon className="w-5 h-5 animate-pulse" />
              Analyze Decision
            </span>
            <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:animate-[shimmer_1.5s_infinite]" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

function ActivityIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.48 12H2" />
    </svg>
  );
}
