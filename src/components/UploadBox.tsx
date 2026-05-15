"use client";

import { motion } from "framer-motion";
import { UploadCloud, FileVideo, ImageIcon } from "lucide-react";
import { useCallback, useState } from "react";
import { cn } from "@/lib/utils";

interface UploadBoxProps {
  onMediaSelected: (file: File) => void;
}

export function UploadBox({ onMediaSelected }: UploadBoxProps) {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
        const file = e.dataTransfer.files[0];
        if (file.type.includes("video") || file.type.includes("image")) {
          onMediaSelected(file);
        } else {
          alert("Please upload a video or image file.");
        }
      }
    },
    [onMediaSelected]
  );

  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files && e.target.files.length > 0) {
        const file = e.target.files[0];
        if (file.type.includes("video") || file.type.includes("image")) {
          onMediaSelected(file);
        } else {
          alert("Please upload a video or image file.");
        }
      }
    },
    [onMediaSelected]
  );

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="max-w-2xl mx-auto w-full px-4"
    >
      <div
        className={cn(
          "relative group rounded-3xl p-10 flex flex-col items-center justify-center border-2 border-dashed transition-all duration-300 glass-panel cursor-pointer",
          isDragging
            ? "border-blue-500 bg-blue-500/10 shadow-[0_0_30px_rgba(59,130,246,0.3)]"
            : "border-slate-700 hover:border-blue-500/50 hover:bg-slate-800/50"
        )}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <input
          type="file"
          accept="video/*,image/*"
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
          onChange={handleFileChange}
        />
        <div className="rounded-full bg-slate-800 p-4 mb-4 group-hover:scale-110 transition-transform duration-300 neon-border">
          <UploadCloud className="w-8 h-8 text-blue-400" />
        </div>
        <h3 className="text-xl font-bold text-slate-200 mb-2">
          Upload Cricket Clip or Image
        </h3>
        <p className="text-sm text-slate-400 text-center max-w-sm mb-6">
          Drag & drop an MP4 video, JPG, or PNG or click to browse. Let the AI review the
          decision instantly.
        </p>
        
        <div className="flex flex-wrap justify-center items-center gap-4 text-xs font-medium text-slate-500 bg-slate-900/50 px-4 py-2 rounded-full border border-slate-800">
          <div className="flex items-center gap-1">
            <FileVideo className="w-4 h-4" />
            <span>MP4, WebM</span>
          </div>
          <div className="w-px h-4 bg-slate-700"></div>
          <div className="flex items-center gap-1">
            <ImageIcon className="w-4 h-4" />
            <span>JPG, PNG</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
