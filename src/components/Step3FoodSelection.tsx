import React from 'react';
import { motion } from 'motion/react';
import { soundFx } from '../utils/sound';
import { FoodOption } from '../types';

interface Step3Props {
  key?: React.Key;
  selectedFood: string[];
  onToggleFood: (foodName: string) => void;
  onContinue: () => void;
}

const FOOD_OPTIONS: FoodOption[] = [
  { id: 'pizza', emoji: '🍕', name: 'Pizza', description: 'Hot cheesy goodness with all the toppings', tag: 'Classic' },
  { id: 'burger', emoji: '🍔', name: 'Burger', description: 'Juicy gourmet burger & crispy fries', tag: 'Comfort' },
  { id: 'sushi', emoji: '🍣', name: 'Sushi', description: 'Fresh rolls & nigiri perfection', tag: 'Fancy' },
  { id: 'pasta', emoji: '🍝', name: 'Pasta', description: 'Rich creamy carbonara or hearty marinara', tag: 'Romantic' },
  { id: 'tacos', emoji: '🌮', name: 'Tacos', description: 'Spicy, flavorful street tacos & guac', tag: 'Fun' },
  { id: 'ramen', emoji: '🍜', name: 'Ramen', description: 'Steaming hot savory tonkotsu broth', tag: 'Cozy' },
];

export default function Step3FoodSelection({
  selectedFood,
  onToggleFood,
  onContinue,
}: Step3Props) {
  const isValid = selectedFood.length > 0;

  const handleCardClick = (name: string) => {
    soundFx.playPop();
    onToggleFood(name);
  };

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
          <span>Step 03</span>
        </div>

        {/* Header */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/80 border border-rose-200 text-xs font-mono font-medium text-rose-600 mb-4 shadow-sm">
          <span>Food & Cravings</span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-800 mb-2 font-display">
          "What are we feeling?" 😋
        </h2>
        <p className="text-slate-600 text-sm mb-6 font-normal">
          Pick your food cravings (you can select more than one!).
        </p>

        {/* FOOD CARDS GRID */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 mb-8">
          {FOOD_OPTIONS.map((item) => {
            const isSelected = selectedFood.includes(item.name);

            return (
              <motion.div
                key={item.id}
                whileHover={{ scale: 1.05, y: -4 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleCardClick(item.name)}
                className={`relative p-4 rounded-2xl border cursor-pointer text-center transition-all duration-200 flex flex-col items-center justify-between min-h-[140px] group ${
                  isSelected
                    ? 'bg-rose-50 border-rose-400 shadow-lg shadow-rose-500/20 ring-2 ring-rose-500/40'
                    : 'bg-white/80 hover:bg-white border-slate-200/80 shadow-2xs'
                }`}
              >
                {/* Tag Badge */}
                <span className="absolute top-2 left-2 text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 border border-rose-200">
                  {item.tag}
                </span>

                {/* Selected Checkmark Badge */}
                {isSelected && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute top-2 right-2 w-5 h-5 rounded-full bg-[#FF4D6D] text-white flex items-center justify-center text-xs font-bold shadow-md"
                  >
                    ✓
                  </motion.div>
                )}

                {/* Emoji Icon with subtle bounce on hover */}
                <span className="text-4xl sm:text-5xl mt-3 mb-2 group-hover:scale-110 transition-transform duration-200">
                  {item.emoji}
                </span>

                {/* Name */}
                <div className="mt-auto">
                  <h3 className="text-sm font-bold text-slate-800 font-display">
                    {item.name}
                  </h3>
                  <p className="text-[10px] text-slate-500 line-clamp-1 mt-0.5 font-normal">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Selected Summary Pill */}
        {selectedFood.length > 0 && (
          <div className="mb-6 px-4 py-2 rounded-xl bg-white/90 border border-rose-200 text-xs text-slate-700 inline-block font-mono shadow-xs">
            Selected: <span className="font-bold text-rose-600">{selectedFood.join(', ')}</span>
          </div>
        )}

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
