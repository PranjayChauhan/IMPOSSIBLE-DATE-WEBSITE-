import { motion } from 'motion/react';
import { StepNumber } from '../types';

interface ProgressBarProps {
  currentStep: StepNumber;
  onStepClick?: (step: StepNumber) => void;
}

const STEP_LABELS = ['Ask Out', 'When', 'Food', 'It\'s a Date!'];

export default function ProgressBar({ currentStep }: ProgressBarProps) {
  const steps: StepNumber[] = [1, 2, 3, 4];

  return (
    <div className="w-full max-w-md mx-auto mb-8 px-4 relative z-10" id="progress-bar">
      <div className="bg-white/60 backdrop-blur-xl border border-white/80 rounded-full p-2.5 shadow-xl shadow-rose-500/10">
        <div className="flex items-center justify-between relative px-2">
          
          {/* Connecting line behind hearts */}
          <div className="absolute left-6 right-6 top-1/2 -translate-y-1/2 h-1.5 bg-rose-200/60 rounded-full z-0 overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-rose-500 via-pink-500 to-purple-500 rounded-full"
              initial={{ width: '0%' }}
              animate={{
                width: `${((currentStep - 1) / (steps.length - 1)) * 100}%`,
              }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            />
          </div>

          {/* Heart step nodes */}
          {steps.map((stepNum, idx) => {
            const isCompleted = stepNum <= currentStep;
            const isCurrent = stepNum === currentStep;

            return (
              <div key={stepNum} className="relative z-10 flex flex-col items-center group">
                <motion.div
                  initial={false}
                  animate={{
                    scale: isCurrent ? 1.25 : 1,
                  }}
                  transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                  className={`w-9 h-9 rounded-full flex items-center justify-center text-base transition-colors duration-300 ${
                    isCompleted
                      ? 'bg-white border-2 border-rose-400 shadow-md shadow-rose-500/25'
                      : 'bg-white/60 border border-rose-200/60 opacity-60'
                  }`}
                >
                  <motion.span
                    animate={{
                      scale: isCompleted ? [1, 1.2, 1] : 1,
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    {isCompleted ? '❤️' : '🤍'}
                  </motion.span>
                </motion.div>

                {/* Step label pill below */}
                <span
                  className={`text-[10px] sm:text-xs font-medium mt-1 transition-colors duration-300 ${
                    isCurrent
                      ? 'text-rose-600 font-bold drop-shadow-sm'
                      : isCompleted
                      ? 'text-slate-700 font-semibold'
                      : 'text-slate-400'
                  }`}
                >
                  {STEP_LABELS[idx]}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
