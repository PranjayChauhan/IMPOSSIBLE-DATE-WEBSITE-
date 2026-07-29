import { motion } from 'motion/react';

interface ReelFrameGuideProps {
  enabled: boolean;
}

export default function ReelFrameGuide({ enabled }: ReelFrameGuideProps) {
  if (!enabled) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-40 flex items-center justify-center overflow-hidden">
      {/* 9:16 Aspect Ratio Frame */}
      <div className="w-full max-w-[420px] h-[92vh] border-2 border-dashed border-rose-500/50 rounded-[40px] relative shadow-[0_0_0_9999px_rgba(0,0,0,0.6)]">
        
        {/* Top Camera Notch & Bar */}
        <div className="absolute top-3 left-1/2 -translate-x-1/2 w-32 h-4 bg-slate-950 rounded-full flex items-center justify-center gap-2 border border-slate-800">
          <div className="w-2 h-2 rounded-full bg-slate-800" />
          <div className="w-2 h-2 rounded-full bg-blue-900/60" />
        </div>

        {/* REC Indicator */}
        <div className="absolute top-8 left-6 flex items-center gap-2 bg-slate-950/80 px-2.5 py-1 rounded-full border border-rose-500/40 text-[10px] font-mono text-rose-300">
          <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
          <span className="font-bold text-red-400">REC 🔴 00:15</span>
        </div>

        {/* Resolution Badge */}
        <div className="absolute top-8 right-6 bg-slate-950/80 px-2.5 py-1 rounded-full border border-slate-800 text-[10px] font-mono text-slate-400">
          1080 × 1920 • 60 FPS
        </div>

        {/* Corner Recording Brackets */}
        <div className="absolute top-12 left-6 w-6 h-6 border-t-2 border-l-2 border-rose-400" />
        <div className="absolute top-12 right-6 w-6 h-6 border-t-2 border-r-2 border-rose-400" />
        <div className="absolute bottom-12 left-6 w-6 h-6 border-b-2 border-l-2 border-rose-400" />
        <div className="absolute bottom-12 right-6 w-6 h-6 border-b-2 border-r-2 border-rose-400" />

        {/* Bottom Home Indicator */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-32 h-1 bg-slate-400/50 rounded-full" />
      </div>
    </div>
  );
}
