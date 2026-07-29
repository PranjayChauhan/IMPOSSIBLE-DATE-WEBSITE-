import { motion, AnimatePresence } from 'motion/react';
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { soundFx } from '../utils/sound';

interface Step1Props {
  key?: React.Key;
  onYes: () => void;
  dodgeAttempts: number;
  onDodge: (count: number, message: string | null) => void;
  triggerToast: (text: string, icon?: string) => void;
}

const FUNNY_MESSAGES: Record<number, string> = {
  3: "Nice try 😏",
  5: "Persistence detected.",
  8: "You're making this harder than LeetCode.",
  12: "At this point just press Yes 😂",
  16: "Error 404: 'No' button algorithm crashed 🤖",
  20: "Okay, you have impressive APM! But still... 💖",
  25: "I admire your tenacity! Press Yes already! 🥰",
};

export default function Step1AskOut({ onYes, dodgeAttempts, onDodge, triggerToast }: Step1Props) {
  const cardRef = useRef<HTMLDivElement>(null);
  const yesBtnRef = useRef<HTMLButtonElement>(null);

  // Position offset for the runaway 'No' button
  const [noPosition, setNoPosition] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isHoveredYes, setIsHoveredYes] = useState(false);

  // Function to move the No button randomly inside card without overlapping Yes button
  const dodgeNoButton = useCallback(() => {
    if (!cardRef.current) return;

    const cardRect = cardRef.current.getBoundingClientRect();
    const yesRect = yesBtnRef.current?.getBoundingClientRect();

    // Max movement bounds relative to center of the button container
    // Keep padding from card edges
    const padding = 50;
    const maxX = (cardRect.width / 2) - padding;
    const maxY = (cardRect.height / 2) - padding;

    let newX = 0;
    let newY = 0;
    let valid = false;
    let attempts = 0;

    // Relative center of Yes button in card space
    const yesCenterX = yesRect ? (yesRect.left + yesRect.width / 2) - (cardRect.left + cardRect.width / 2) : -70;
    const yesCenterY = yesRect ? (yesRect.top + yesRect.height / 2) - (cardRect.top + cardRect.height / 2) : 0;

    while (!valid && attempts < 20) {
      attempts++;
      // Generate random target X and Y inside card bounds
      newX = (Math.random() * 2 - 1) * maxX;
      newY = (Math.random() * 2 - 1) * maxY;

      // Distance from Yes button center
      const distToYes = Math.hypot(newX - yesCenterX, newY - yesCenterY);

      // Distance from current No position to ensure noticeable jump
      const distToCurrent = Math.hypot(newX - noPosition.x, newY - noPosition.y);

      // Ensure min distance of 110px from Yes button and min 60px from current position
      if (distToYes > 110 && distToCurrent > 60) {
        valid = true;
      }
    }

    setNoPosition({ x: newX, y: newY });
    soundFx.playSwoosh();

    const newCount = dodgeAttempts + 1;
    let message: string | null = null;

    // Check thresholds for funny messages
    if (FUNNY_MESSAGES[newCount]) {
      message = FUNNY_MESSAGES[newCount];
    } else {
      // Find highest passed threshold if exact key not present
      const thresholds = Object.keys(FUNNY_MESSAGES).map(Number).sort((a, b) => b - a);
      const activeThreshold = thresholds.find((t) => newCount >= t);
      if (activeThreshold) {
        message = FUNNY_MESSAGES[activeThreshold];
      }
    }

    onDodge(newCount, message);
  }, [cardRef, yesBtnRef, dodgeAttempts, noPosition, onDodge]);

  // Proximity detection: dodge when cursor gets close to the No button
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    // Select No button element
    const noBtn = document.getElementById('no-button-runaway');
    if (!noBtn) return;

    const rect = noBtn.getBoundingClientRect();
    const btnCenterX = rect.left + rect.width / 2;
    const btnCenterY = rect.top + rect.height / 2;

    const distance = Math.hypot(e.clientX - btnCenterX, e.clientY - btnCenterY);

    // If mouse is within 90px threshold, dodge!
    if (distance < 90) {
      dodgeNoButton();
    }
  };

  // Listen for ESC key easter egg
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        soundFx.playToast();
        triggerToast("Nice try. 😏", "🙅‍♂️");
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [triggerToast]);

  return (
    <div
      className="w-full max-w-lg mx-auto relative px-4 py-2"
      onMouseMove={handleMouseMove}
      id="step1-container"
    >
      <motion.div
        ref={cardRef}
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: -20 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        className="glass-panel rounded-[36px] p-8 sm:p-12 text-center relative overflow-hidden border border-white/80 shadow-2xl shadow-rose-500/15"
      >
        {/* Decorative corner glows */}
        <div className="absolute -top-16 -left-16 w-36 h-36 bg-rose-400/20 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -bottom-16 -right-16 w-36 h-36 bg-pink-400/20 rounded-full blur-2xl pointer-events-none" />

        {/* Programmer Tag Header */}
        <div className="absolute top-5 right-6 bg-slate-900 text-white px-3.5 py-1 rounded-xl text-xs font-semibold shadow-md transform rotate-3 flex items-center gap-1.5 font-mono">
          <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
          <span>Step 01</span>
        </div>

        {/* Subtitle / Tag */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/80 border border-rose-200 text-xs font-mono font-medium text-rose-600 mb-6 shadow-sm">
          <span>git commit -m "ask_out.ts"</span>
        </div>

        {/* Main Title */}
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-800 mb-3 tracking-tight font-display leading-tight">
          💌 Will you go on a <br className="hidden sm:inline" /> date with me?
        </h1>
        <p className="text-slate-600 text-sm sm:text-base mb-8 max-w-xs mx-auto font-normal leading-relaxed">
          I wrote some special code just to ask you out properly.
        </p>

        {/* Display Funny Threshold Message if active */}
        <div className="min-h-[44px] mb-6 flex items-center justify-center">
          <AnimatePresence mode="wait">
            {dodgeAttempts > 0 && (
              <motion.div
                key={dodgeAttempts}
                initial={{ opacity: 0, y: -10, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.9 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-white/90 border border-rose-300 text-rose-700 text-sm font-semibold shadow-md shadow-rose-500/10"
              >
                <span>{FUNNY_MESSAGES[dodgeAttempts] || `Attempts to say No: ${dodgeAttempts} 😂`}</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Interactive Buttons Container */}
        <div className="relative min-h-[120px] flex items-center justify-center gap-6 mt-4">
          
          {/* YES BUTTON */}
          <motion.button
            ref={yesBtnRef}
            id="yes-button"
            whileHover={{ scale: 1.08, boxShadow: "0 14px 28px -5px rgba(255, 77, 109, 0.5)" }}
            whileTap={{ scale: 0.95 }}
            onMouseEnter={() => {
              setIsHoveredYes(true);
              soundFx.playPop();
            }}
            onMouseLeave={() => setIsHoveredYes(false)}
            onClick={onYes}
            className="relative z-20 px-9 py-4 rounded-full bg-[#FF4D6D] hover:bg-[#ff3358] text-white font-bold text-lg sm:text-xl shadow-lg shadow-rose-500/35 border border-rose-300/40 flex items-center gap-3 cursor-pointer group"
          >
            <span className="text-2xl group-hover:scale-125 transition-transform duration-200">❤️</span>
            <span>Yes</span>
            {isHoveredYes && (
              <motion.span
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                className="absolute -top-3 -right-2 bg-amber-300 text-slate-900 text-[10px] font-black px-2.5 py-0.5 rounded-full shadow-md"
              >
                100% Correct!
              </motion.span>
            )}
          </motion.button>

          {/* RUNAWAY NO BUTTON */}
          <motion.button
            id="no-button-runaway"
            type="button"
            animate={{
              x: noPosition.x,
              y: noPosition.y,
            }}
            transition={{
              type: 'spring',
              stiffness: 500,
              damping: 22,
              mass: 0.5,
            }}
            onMouseEnter={dodgeNoButton}
            onTouchStart={dodgeNoButton}
            onPointerDown={dodgeNoButton}
            onClick={(e) => {
              e.preventDefault();
              dodgeNoButton();
            }}
            className="px-7 py-4 rounded-full bg-white hover:bg-slate-50 text-slate-600 border border-slate-200/80 font-bold text-base shadow-md hover:shadow-lg transition-shadow flex items-center gap-2 cursor-pointer select-none touch-none"
            style={{ position: noPosition.x === 0 && noPosition.y === 0 ? 'relative' : 'absolute' }}
          >
            <span>🤍</span>
            <span>No</span>
          </motion.button>

        </div>

        {/* Footer Hint */}
        <p className="mt-8 text-xs text-slate-400 font-mono">
          Tip: Hover over "No" if you dare 😏 | Press ESC for cheat codes
        </p>

      </motion.div>
    </div>
  );
}
