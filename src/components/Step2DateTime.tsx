import { motion } from 'motion/react';
import React, { useState } from 'react';
import { soundFx } from '../utils/sound';
import { TimeOption } from '../types';

interface Step2Props {
  key?: React.Key;
  selectedDate: string;
  selectedTime: string;
  onSelectDate: (date: string) => void;
  onSelectTime: (time: string) => void;
  onContinue: () => void;
}

const TIME_OPTIONS: TimeOption[] = [
  { id: 'coffee', emoji: '☕', time: '5 PM', label: 'Coffee & Catch-up' },
  { id: 'dinner', emoji: '🍝', time: '6 PM', label: 'Romantic Dinner' },
  { id: 'icecream', emoji: '🍦', time: '7 PM', label: 'Sweet Ice Cream' },
  { id: 'anywhere', emoji: '❤️', time: '8 PM', label: 'Wherever you want' },
  { id: 'latenight', emoji: '🌙', time: '9 PM', label: 'Late Night Walk & Drinks' },
];

// Helper to format date nicely
const getTodayFormatted = () => {
  const d = new Date();
  return d.toISOString().split('T')[0];
};

const getTomorrowFormatted = () => {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
};

const getWeekendFormatted = () => {
  const d = new Date();
  // find next Saturday
  const day = d.getDay();
  const diff = d.getDate() + (6 - day + 7) % 7;
  d.setDate(diff);
  return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
};

export default function Step2DateTime({
  selectedDate,
  selectedTime,
  onSelectDate,
  onSelectTime,
  onContinue,
}: Step2Props) {
  const [customDateInput, setCustomDateInput] = useState('');
  const [activeTab, setActiveTab] = useState<'preset' | 'custom'>('preset');

  const presetDates = [
    { label: 'Tomorrow', value: `Tomorrow (${getTomorrowFormatted()})` },
    { label: 'This Weekend', value: `This Weekend (${getWeekendFormatted()})` },
    { label: 'Next Friday', value: 'Next Friday' },
    { label: 'Whenever you\'re free ❤️', value: 'Whenever you\'re free ❤️' },
  ];

  const handleCustomDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setCustomDateInput(val);
    if (val) {
      const formatted = new Date(val).toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });
      onSelectDate(formatted);
      soundFx.playPop();
    }
  };

  const handlePresetSelect = (val: string) => {
    onSelectDate(val);
    soundFx.playPop();
  };

  const handleTimeSelect = (timeLabel: string) => {
    onSelectTime(timeLabel);
    soundFx.playPop();
  };

  const isValid = Boolean(selectedDate && selectedTime);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: -20 }}
      transition={{ type: 'spring', damping: 25, stiffness: 300 }}
      className="w-full max-w-xl mx-auto px-4"
    >
      <div className="glass-panel rounded-[36px] p-6 sm:p-10 text-center relative overflow-hidden border border-white/80 shadow-2xl shadow-rose-500/15">
        
        {/* Step Badge */}
        <div className="absolute top-5 right-6 bg-slate-900 text-white px-3.5 py-1 rounded-xl text-xs font-semibold shadow-md transform rotate-3 flex items-center gap-1.5 font-mono">
          <span>Step 02</span>
        </div>

        {/* Header */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/80 border border-rose-200 text-xs font-mono font-medium text-rose-600 mb-4 shadow-sm">
          <span>Date & Time Selection</span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-800 mb-2 font-display">
          "So... when are you free?" 🗓️
        </h2>
        <p className="text-slate-600 text-sm mb-6 font-normal">
          Pick a date and a time slot for our special hang.
        </p>

        {/* SECTION 1: DATE PICKER */}
        <div className="mb-6 text-left bg-white/70 backdrop-blur-md p-4 sm:p-5 rounded-2xl border border-white/90 shadow-sm">
          <label className="block text-xs font-bold uppercase tracking-wider text-rose-600 mb-3 flex items-center gap-2 font-mono">
            <span>📅 Pick a Date</span>
            {selectedDate && <span className="text-xs text-rose-500 font-normal">({selectedDate})</span>}
          </label>

          {/* Date Selector Chips */}
          <div className="grid grid-cols-2 gap-2 mb-3">
            {presetDates.map((p) => {
              const isSelected = selectedDate === p.value;
              return (
                <motion.button
                  key={p.label}
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handlePresetSelect(p.value)}
                  className={`p-3 rounded-xl text-xs sm:text-sm font-medium transition-all text-left border cursor-pointer ${
                    isSelected
                      ? 'bg-[#FF4D6D] text-white border-rose-400 shadow-md shadow-rose-500/25 font-bold'
                      : 'bg-white/80 hover:bg-white text-slate-700 border-slate-200/80 shadow-2xs'
                  }`}
                >
                  {p.label}
                </motion.button>
              );
            })}
          </div>

          {/* Custom Date Input Toggle */}
          <div className="mt-3">
            <input
              type="date"
              min={getTodayFormatted()}
              value={customDateInput}
              onChange={handleCustomDateChange}
              className="w-full bg-white/90 border border-slate-200 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-slate-800 focus:outline-none focus:border-rose-500 shadow-2xs transition-colors"
            />
          </div>
        </div>

        {/* SECTION 2: TIME PICKER */}
        <div className="mb-8 text-left bg-white/70 backdrop-blur-md p-4 sm:p-5 rounded-2xl border border-white/90 shadow-sm">
          <label className="block text-xs font-bold uppercase tracking-wider text-rose-600 mb-3 flex items-center gap-2 font-mono">
            <span>🕒 Choose a Time Slot</span>
          </label>

          <div className="space-y-2.5">
            {TIME_OPTIONS.map((item) => {
              const timeDisplay = `${item.emoji} ${item.time} — ${item.label}`;
              const isSelected = selectedTime === timeDisplay;

              return (
                <motion.button
                  key={item.id}
                  type="button"
                  whileHover={{ x: 4, scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleTimeSelect(timeDisplay)}
                  className={`w-full p-3.5 rounded-xl text-sm font-medium transition-all flex items-center justify-between border cursor-pointer ${
                    isSelected
                      ? 'bg-gradient-to-r from-rose-500 via-pink-500 to-rose-600 text-white border-rose-300 shadow-md shadow-rose-500/25 font-bold'
                      : 'bg-white/80 hover:bg-white text-slate-700 border-slate-200/80 shadow-2xs'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{item.emoji}</span>
                    <span className="font-bold">{item.time}</span>
                    <span className={isSelected ? 'text-white/90 text-xs sm:text-sm font-normal' : 'text-slate-500 text-xs sm:text-sm font-normal'}>
                      — {item.label}
                    </span>
                  </div>

                  {isSelected && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="w-6 h-6 rounded-full bg-white text-rose-600 flex items-center justify-center text-xs font-bold shadow"
                    >
                      ✓
                    </motion.span>
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* CONTINUE BUTTON */}
        <motion.button
          whileHover={isValid ? { scale: 1.03 } : {}}
          whileTap={isValid ? { scale: 0.97 } : {}}
          onClick={() => {
            if (isValid) {
              soundFx.playPop();
              onContinue();
            }
          }}
          disabled={!isValid}
          className={`w-full py-4 rounded-full font-bold text-base sm:text-lg flex items-center justify-center gap-2 transition-all cursor-pointer ${
            isValid
              ? 'bg-[#FF4D6D] hover:bg-[#ff3358] text-white shadow-lg shadow-rose-500/35 border border-rose-300/40'
              : 'bg-slate-200/80 text-slate-400 cursor-not-allowed border border-slate-300/40'
          }`}
        >
          <span>Continue</span>
          <span>→</span>
        </motion.button>

      </div>
    </motion.div>
  );
}
