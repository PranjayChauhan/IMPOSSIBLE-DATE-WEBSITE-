import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { soundFx } from '../utils/sound';

interface TerminalProps {
  isOpen: boolean;
  onClose: () => void;
  dodgeAttempts: number;
  onForceYes: () => void;
}

export default function ProgrammerTerminalModal({
  isOpen,
  onClose,
  dodgeAttempts,
  onForceYes,
}: TerminalProps) {
  const [activeTab, setActiveTab] = useState<'console' | 'code' | 'git'>('console');

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="w-full max-w-2xl bg-slate-900 border border-emerald-500/30 rounded-2xl shadow-2xl shadow-emerald-950/50 overflow-hidden font-mono text-xs sm:text-sm text-emerald-400"
        >
          {/* Terminal Window Top Bar */}
          <div className="bg-slate-950 px-4 py-3 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block cursor-pointer" onClick={onClose} />
              <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block" />
              <span className="text-slate-400 font-semibold ml-2 text-xs">
                crush_askout_v1.0.ts — zsh
              </span>
            </div>

            {/* Tabs */}
            <div className="flex items-center gap-2 bg-slate-900 p-1 rounded-lg border border-slate-800">
              <button
                onClick={() => {
                  setActiveTab('console');
                  soundFx.playPop();
                }}
                className={`px-2.5 py-1 rounded text-[11px] transition-colors ${
                  activeTab === 'console' ? 'bg-emerald-500/20 text-emerald-300 font-bold' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Logs
              </button>
              <button
                onClick={() => {
                  setActiveTab('code');
                  soundFx.playPop();
                }}
                className={`px-2.5 py-1 rounded text-[11px] transition-colors ${
                  activeTab === 'code' ? 'bg-emerald-500/20 text-emerald-300 font-bold' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                askOut.ts
              </button>
              <button
                onClick={() => {
                  setActiveTab('git');
                  soundFx.playPop();
                }}
                className={`px-2.5 py-1 rounded text-[11px] transition-colors ${
                  activeTab === 'git' ? 'bg-emerald-500/20 text-emerald-300 font-bold' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Git Log
              </button>
            </div>
          </div>

          {/* Terminal Body */}
          <div className="p-5 max-h-[360px] overflow-y-auto space-y-3 bg-slate-950/90 text-slate-300 leading-relaxed font-mono">
            {activeTab === 'console' && (
              <>
                <p className="text-emerald-400">
                  <span className="text-slate-500">[SYSTEM]</span> Initializing romantic asking-out runtime...
                </p>
                <p className="text-slate-400">
                  <span className="text-blue-400">[CONFIG]</span> NoButtonDodgeEngine = Enabled (Spring Physics, 500 FPS)
                </p>
                <p className="text-amber-400">
                  <span className="text-amber-500">[DODGE LOG]</span> 'No' button dodge count: <span className="text-white font-bold">{dodgeAttempts}</span>
                </p>

                {dodgeAttempts === 0 ? (
                  <p className="text-slate-500 italic">Waiting for target to attempt clicking 'No'...</p>
                ) : (
                  <p className="text-rose-400">
                    [WARNING] Target is attempting LeetCode Hard dodge maneuvers ({dodgeAttempts} attempts detected).
                  </p>
                )}

                <p className="text-emerald-300 pt-2 border-t border-slate-900">
                  ⚡ Recommendation: Execute <span className="text-yellow-300 font-bold">YesButton.click()</span> immediately.
                </p>
              </>
            )}

            {activeTab === 'code' && (
              <pre className="text-emerald-300 text-xs overflow-x-auto p-3 bg-slate-900 rounded-xl border border-slate-800">
{`// askOut.ts - Main romantic asking-out algorithm

export async function askOutCrush(crushName: string) {
  const answer = await showAskingModal();

  if (answer === 'NO') {
    // Impossible branch: No button has infinite physics momentum!
    throw new Error('Error 404: Option "No" not found in hearts dataset.');
  }

  // Success path
  confetti.fire({ particleCount: 150 });
  return { status: 'CONFIRMED', dateType: 'Coffee + Dinner' };
}`}
              </pre>
            )}

            {activeTab === 'git' && (
              <div className="space-y-2 text-xs">
                <div className="p-2 bg-slate-900 rounded border border-slate-800">
                  <span className="text-yellow-400 font-bold">commit a7f92e1</span>
                  <p className="text-slate-300 mt-1">feat: add infinite dodge physics to No button ❤️</p>
                </div>
                <div className="p-2 bg-slate-900 rounded border border-slate-800">
                  <span className="text-yellow-400 font-bold">commit b83e1a0</span>
                  <p className="text-slate-300 mt-1">style: add glassmorphism & floating hearts</p>
                </div>
                <div className="p-2 bg-slate-900 rounded border border-slate-800">
                  <span className="text-yellow-400 font-bold">commit 10c03fe</span>
                  <p className="text-slate-300 mt-1">init: programmer decides to build website instead of sending text</p>
                </div>
              </div>
            )}
          </div>

          {/* Terminal Footer Actions */}
          <div className="bg-slate-950 px-4 py-3 border-t border-slate-800 flex items-center justify-between">
            <button
              onClick={() => {
                onForceYes();
                onClose();
              }}
              className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs flex items-center gap-1.5 transition-colors"
            >
              <span>⚡ Override & Force Yes</span>
            </button>

            <button
              onClick={onClose}
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-xs transition-colors"
            >
              Close Terminal
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
