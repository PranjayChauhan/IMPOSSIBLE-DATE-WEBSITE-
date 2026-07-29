import React, { useState, useEffect, useCallback } from 'react';
import confetti from 'canvas-confetti';
import { motion, AnimatePresence } from 'motion/react';

import { AppState, StepNumber, ToastMessage } from './types';
import { soundFx } from './utils/sound';

import FloatingHearts from './components/FloatingHearts';
import ProgressBar from './components/ProgressBar';
import Step1AskOut from './components/Step1AskOut';
import Step2DateTime from './components/Step2DateTime';
import Step3FoodSelection from './components/Step3FoodSelection';
import Step4Confirmation from './components/Step4Confirmation';
import ProgrammerTerminalModal from './components/ProgrammerTerminalModal';
import ReelFrameGuide from './components/ReelFrameGuide';
import Toast from './components/Toast';

export default function App() {
  const [appState, setAppState] = useState<AppState>({
    step: 1,
    selectedDate: '',
    selectedTime: '',
    selectedFood: [],
    dodgeAttempts: 0,
    currentFunnyMessage: null,
    soundEnabled: true,
    reelMode: false,
    programmerMode: false,
  });

  const [toast, setToast] = useState<ToastMessage | null>(null);

  // Trigger Toast Notification
  const triggerToast = useCallback((text: string, icon?: string, type?: ToastMessage['type']) => {
    setToast({
      id: Date.now().toString(),
      text,
      icon,
      type,
    });
  }, []);

  const dismissToast = useCallback(() => {
    setToast(null);
  }, []);

  // Easter Egg: Check if page was refreshed
  useEffect(() => {
    try {
      const hasVisited = sessionStorage.getItem('has_visited_impossible_date');
      if (hasVisited) {
        // Page was refreshed! Show easter egg message
        setTimeout(() => {
          soundFx.playToast();
          triggerToast('You thought that would work? 😌', '🔄', 'easter-egg');
        }, 800);
      } else {
        sessionStorage.setItem('has_visited_impossible_date', 'true');
      }
    } catch {
      // Session storage fallback
    }
  }, [triggerToast]);

  // Handle Confetti Celebration when YES is clicked
  const triggerConfetti = useCallback(() => {
    soundFx.playVictory();

    // Burst 1
    confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#f43f5e', '#ec4899', '#fb7185', '#fbbf24', '#ffffff'],
    });

    // Burst 2 (Sides)
    setTimeout(() => {
      confetti({
        particleCount: 50,
        angle: 60,
        spread: 60,
        origin: { x: 0 },
        colors: ['#f43f5e', '#ec4899', '#f43f5e'],
      });
      confetti({
        particleCount: 50,
        angle: 120,
        spread: 60,
        origin: { x: 1 },
        colors: ['#f43f5e', '#ec4899', '#f43f5e'],
      });
    }, 200);
  }, []);

  // Step 1: When YES is clicked
  const handleYes = useCallback(() => {
    triggerConfetti();
    setAppState((prev) => ({
      ...prev,
      step: 2,
    }));
  }, [triggerConfetti]);

  // Handle Dodge Count and Message Update
  const handleDodge = useCallback((count: number, message: string | null) => {
    setAppState((prev) => ({
      ...prev,
      dodgeAttempts: count,
      currentFunnyMessage: message,
    }));
  }, []);

  // Step 2: Date and Time
  const handleSelectDate = (date: string) => {
    setAppState((prev) => ({ ...prev, selectedDate: date }));
  };

  const handleSelectTime = (time: string) => {
    setAppState((prev) => ({ ...prev, selectedTime: time }));
  };

  // Step 3: Food Selection Toggle
  const handleToggleFood = (foodName: string) => {
    setAppState((prev) => {
      const exists = prev.selectedFood.includes(foodName);
      const updated = exists
        ? prev.selectedFood.filter((f) => f !== foodName)
        : [...prev.selectedFood, foodName];
      return { ...prev, selectedFood: updated };
    });
  };

  // Step Advancement
  const goToNextStep = () => {
    setAppState((prev) => ({
      ...prev,
      step: Math.min(prev.step + 1, 4) as StepNumber,
    }));
  };

  // Reset Application
  const handleReset = () => {
    setAppState((prev) => ({
      ...prev,
      step: 1,
      selectedDate: '',
      selectedTime: '',
      selectedFood: [],
      dodgeAttempts: 0,
      currentFunnyMessage: null,
    }));
    triggerToast('Reset complete! Ready to ask again ❤️', '🔄');
  };

  // Toggle Sound FX
  const toggleSound = () => {
    const nextVal = !appState.soundEnabled;
    soundFx.enabled = nextVal;
    setAppState((prev) => ({ ...prev, soundEnabled: nextVal }));
    if (nextVal) soundFx.playPop();
  };

  return (
    <div className="min-h-screen text-slate-800 flex flex-col justify-between relative overflow-x-hidden selection:bg-rose-500/30 selection:text-rose-700">
      
      {/* Background Animated Floating Hearts */}
      <FloatingHearts />

      {/* Reel Frame Guide Overlay (if toggled) */}
      <ReelFrameGuide enabled={appState.reelMode} />

      {/* Toast Notification Container */}
      <Toast toast={toast} onDismiss={dismissToast} />

      {/* TOP NAVBAR / UTILITY HEADER */}
      <header className="relative z-20 w-full max-w-5xl mx-auto px-4 pt-4 pb-2 flex items-center justify-between">
        
        {/* Brand / Title Tag */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-rose-500 to-pink-500 flex items-center justify-center text-white font-bold text-base shadow-md shadow-rose-500/30">
            ❤️
          </div>
          <div>
            <h1 className="text-sm font-bold text-slate-800 font-display tracking-tight leading-tight">
              The Impossible Date
            </h1>
            <p className="text-[10px] text-rose-500 font-mono font-medium">
              Programmer Ask-Out Edition
            </p>
          </div>
        </div>

        {/* Utility Action Buttons */}
        <div className="flex items-center gap-2">
          
          {/* Reel Mode Toggle */}
          <button
            type="button"
            onClick={() => {
              soundFx.playPop();
              setAppState((prev) => ({ ...prev, reelMode: !prev.reelMode }));
            }}
            className={`px-2.5 py-1.5 rounded-xl border text-xs font-medium flex items-center gap-1.5 transition-all cursor-pointer ${
              appState.reelMode
                ? 'bg-rose-500 text-white border-rose-400 shadow-md shadow-rose-500/30'
                : 'bg-white/70 hover:bg-white text-slate-700 border-white/80 shadow-sm backdrop-blur-md'
            }`}
            title="Toggle 9:16 Frame Guide for Instagram Reel Recording"
          >
            <span>🎬</span>
            <span className="hidden sm:inline">Reel Frame</span>
          </button>

          {/* Programmer Terminal Modal Toggle */}
          <button
            type="button"
            onClick={() => {
              soundFx.playPop();
              setAppState((prev) => ({ ...prev, programmerMode: true }));
            }}
            className="px-2.5 py-1.5 rounded-xl bg-white/70 hover:bg-white border border-white/80 text-slate-700 text-xs font-mono font-medium flex items-center gap-1.5 transition-all shadow-sm backdrop-blur-md cursor-pointer"
            title="Open Developer Console"
          >
            <span className="text-rose-500 font-bold">&lt;/&gt;</span>
            <span className="hidden sm:inline">Dev Tools</span>
          </button>

          {/* Sound Mute/Unmute Toggle */}
          <button
            type="button"
            onClick={toggleSound}
            className="p-1.5 rounded-xl bg-white/70 hover:bg-white border border-white/80 text-slate-700 text-sm transition-all shadow-sm backdrop-blur-md cursor-pointer"
            title={appState.soundEnabled ? 'Mute Sound FX' : 'Enable Sound FX'}
          >
            {appState.soundEnabled ? '🔊' : '🔇'}
          </button>

        </div>
      </header>

      {/* MAIN CONTAINER */}
      <main className="relative z-10 w-full my-auto py-6 flex flex-col items-center">
        
        {/* Step Progress Bar at top */}
        <ProgressBar currentStep={appState.step} />

        {/* Step Views with AnimatePresence */}
        <div className="w-full flex justify-center">
          <AnimatePresence mode="wait">
            {appState.step === 1 && (
              <Step1AskOut
                key="step1"
                onYes={handleYes}
                dodgeAttempts={appState.dodgeAttempts}
                onDodge={handleDodge}
                triggerToast={triggerToast}
              />
            )}

            {appState.step === 2 && (
              <Step2DateTime
                key="step2"
                selectedDate={appState.selectedDate}
                selectedTime={appState.selectedTime}
                onSelectDate={handleSelectDate}
                onSelectTime={handleSelectTime}
                onContinue={goToNextStep}
              />
            )}

            {appState.step === 3 && (
              <Step3FoodSelection
                key="step3"
                selectedFood={appState.selectedFood}
                onToggleFood={handleToggleFood}
                onContinue={goToNextStep}
              />
            )}

            {appState.step === 4 && (
              <Step4Confirmation
                key="step4"
                selectedDate={appState.selectedDate}
                selectedTime={appState.selectedTime}
                selectedFood={appState.selectedFood}
                onReset={handleReset}
                triggerToast={triggerToast}
              />
            )}
          </AnimatePresence>
        </div>

      </main>

      {/* PROGRAMMER TERMINAL MODAL */}
      <ProgrammerTerminalModal
        isOpen={appState.programmerMode}
        onClose={() => setAppState((prev) => ({ ...prev, programmerMode: false }))}
        dodgeAttempts={appState.dodgeAttempts}
        onForceYes={() => {
          handleYes();
          triggerToast('Override command executed! Date accepted ❤️', '⚡');
        }}
      />

      {/* FOOTER */}
      <footer className="relative z-10 w-full py-4 text-center text-xs text-slate-400 font-mono">
        <p>
          Crafted with ❤️ for Instagram Reels • Normal people text, programmers build apps.
        </p>
      </footer>

    </div>
  );
}
