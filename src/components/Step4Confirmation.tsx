import React, { useState } from 'react';
import { motion } from 'motion/react';
import { soundFx } from '../utils/sound';

interface Step4Props {
  key?: React.Key;
  selectedDate: string;
  selectedTime: string;
  selectedFood: string[];
  onReset: () => void;
  triggerToast: (text: string, icon?: string) => void;
}

export default function Step4Confirmation({
  selectedDate,
  selectedTime,
  selectedFood,
  onReset,
  triggerToast,
}: Step4Props) {
  const [copied, setCopied] = useState(false);

  const foodFormatted = selectedFood.join(', ') || 'Surprise Me!';

  // Exact formatted text required by specification
  const copyText = `Hey 😊\n\nLooks like you accepted my date.\n\n📅 Date: ${selectedDate}\n🕒 Time: ${selectedTime}\n🍕 Food: ${foodFormatted}\n\nSee you then ❤️`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(copyText);
      setCopied(true);
      soundFx.playToast();
      triggerToast('Copied to clipboard! Ready to send! 💌', '📋');

      setTimeout(() => {
        setCopied(false);
      }, 4000);
    } catch {
      // Fallback copy mechanism
      const textArea = document.createElement('textarea');
      textArea.value = copyText;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopied(true);
      triggerToast('Copied to clipboard!', '📋');
      setTimeout(() => setCopied(false), 4000);
    }
  };

  // WhatsApp share link helper
  const encodedMsg = encodeURIComponent(copyText);
  const whatsappUrl = `https://wa.me/?text=${encodedMsg}`;
  const smsUrl = `sms:?&body=${encodedMsg}`;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.88, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: -20 }}
      transition={{ type: 'spring', damping: 22, stiffness: 280 }}
      className="w-full max-w-lg mx-auto px-4"
    >
      <div className="glass-panel rounded-[36px] p-6 sm:p-10 text-center relative overflow-hidden border border-white/80 shadow-2xl shadow-rose-500/15">
        
        {/* Animated Background Confetti Light Glow */}
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-64 h-64 bg-rose-400/20 rounded-full blur-3xl pointer-events-none animate-pulse-glow" />

        {/* Step Badge */}
        <div className="absolute top-5 right-6 bg-slate-900 text-white px-3.5 py-1 rounded-xl text-xs font-semibold shadow-md transform rotate-3 flex items-center gap-1.5 font-mono">
          <span>Step 04</span>
        </div>

        {/* Top Status Pill */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-700 mb-6 shadow-sm">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
          <span>Status: Date Confirmed ✅</span>
        </div>

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-800 mb-2 font-display tracking-tight">
          ❤️ It's a Date!
        </h1>
        <p className="text-slate-600 text-sm mb-8 font-normal">
          Official confirmation generated. Get ready! ✨
        </p>

        {/* CONFIRMATION SUMMARY CARD */}
        <div className="bg-white/80 backdrop-blur-md rounded-2xl p-5 border border-white/90 text-left space-y-4 mb-8 shadow-sm relative overflow-hidden">
          
          <div className="flex items-center justify-between pb-3 border-b border-rose-100">
            <span className="text-xs uppercase font-mono font-bold text-slate-500">📅 Date</span>
            <span className="text-sm font-bold text-rose-600">{selectedDate}</span>
          </div>

          <div className="flex items-center justify-between pb-3 border-b border-rose-100">
            <span className="text-xs uppercase font-mono font-bold text-slate-500">🕒 Time</span>
            <span className="text-sm font-bold text-rose-600">{selectedTime}</span>
          </div>

          <div className="flex items-center justify-between pb-3 border-b border-rose-100">
            <span className="text-xs uppercase font-mono font-bold text-slate-500">🍕 Food</span>
            <span className="text-sm font-bold text-rose-600">{foodFormatted}</span>
          </div>

          <div className="pt-2 text-center">
            <p className="text-xs italic text-slate-600 font-serif leading-relaxed">
              "Normal people send texts.
              <br />
              <span className="font-bold text-rose-600 font-sans">I built a website instead."</span>
            </p>
          </div>

        </div>

        {/* LARGE COPY & SEND BUTTON */}
        <motion.button
          whileHover={{ scale: 1.03, boxShadow: '0 14px 28px -5px rgba(255, 77, 109, 0.5)' }}
          whileTap={{ scale: 0.97 }}
          onClick={handleCopy}
          className={`w-full py-4 rounded-full font-bold text-lg flex items-center justify-center gap-3 transition-all cursor-pointer shadow-lg ${
            copied
              ? 'bg-emerald-600 text-white border border-emerald-400 shadow-emerald-500/30'
              : 'bg-[#FF4D6D] hover:bg-[#ff3358] text-white border border-rose-300/40 shadow-rose-500/35'
          }`}
        >
          <span className="text-2xl">{copied ? '✅' : '📋'}</span>
          <span>{copied ? 'Copied Successfully!' : 'Copy & Send to Me'}</span>
        </motion.button>

        {/* SOCIAL QUICK SHARE BUTTONS */}
        <div className="grid grid-cols-2 gap-3 mt-4">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => soundFx.playPop()}
            className="py-2.5 px-4 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-2xs"
          >
            <span>💬 Send via WhatsApp</span>
          </a>
          <a
            href={smsUrl}
            onClick={() => soundFx.playPop()}
            className="py-2.5 px-4 rounded-xl bg-white/80 hover:bg-white border border-slate-200 text-slate-700 text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-2xs"
          >
            <span>📱 Send via iMessage / SMS</span>
          </a>
        </div>

        {/* REPLAY / RECORD AGAIN FOR REEL */}
        <div className="mt-8 pt-6 border-t border-rose-100 flex items-center justify-between text-xs text-slate-500 font-mono">
          <span>Instagram Reel Mode</span>
          <button
            type="button"
            onClick={() => {
              soundFx.playPop();
              onReset();
            }}
            className="text-rose-600 hover:text-rose-700 underline font-bold cursor-pointer"
          >
            🔄 Record Again / Reset
          </button>
        </div>

      </div>
    </motion.div>
  );
}
