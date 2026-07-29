import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

interface Heart {
  id: number;
  x: number;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
  color: string;
}

const HEART_COLORS = [
  'text-rose-400',
  'text-pink-400',
  'text-rose-300',
  'text-purple-300',
  'text-red-400',
  'text-pink-300'
];

export default function FloatingHearts() {
  const [hearts, setHearts] = useState<Heart[]>([]);

  useEffect(() => {
    // Generate initial set of background hearts
    const generatedHearts: Heart[] = Array.from({ length: 22 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100, // percentage x position
      size: Math.floor(Math.random() * 24) + 14, // size in px
      duration: Math.random() * 12 + 10, // float duration in seconds
      delay: Math.random() * 8, // start delay
      opacity: Math.random() * 0.4 + 0.2,
      color: HEART_COLORS[Math.floor(Math.random() * HEART_COLORS.length)],
    }));
    setHearts(generatedHearts);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      {/* Soft radial background ambient lights */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-rose-500/20 via-pink-400/15 to-purple-500/20 blur-[120px] rounded-full" />
      <div className="absolute bottom-10 left-10 w-[350px] h-[350px] bg-rose-400/15 blur-[90px] rounded-full" />
      <div className="absolute top-10 right-10 w-[400px] h-[400px] bg-purple-400/15 blur-[100px] rounded-full" />

      {/* Floating animated hearts */}
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          className={`absolute bottom-[-10%] ${heart.color}`}
          style={{
            left: `${heart.x}%`,
            fontSize: `${heart.size}px`,
            opacity: heart.opacity,
          }}
          animate={{
            y: ['0vh', '-115vh'],
            x: [0, Math.sin(heart.id) * 35, 0],
            rotate: [0, 15, -15, 0],
            scale: [1, 1.15, 0.9, 1],
          }}
          transition={{
            duration: heart.duration,
            repeat: Infinity,
            delay: heart.delay,
            ease: 'easeInOut',
          }}
        >
          ❤️
        </motion.div>
      ))}
    </div>
  );
}
