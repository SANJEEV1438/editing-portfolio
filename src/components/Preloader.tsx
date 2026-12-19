import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { SITE_CONFIG } from '../data/portfolio';

export function Preloader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) {
      setProgress(100);
      const t = setTimeout(() => {
        setVisible(false);
        onComplete();
      }, 150);
      return () => clearTimeout(t);
    }

    let current = 0;
    const interval = setInterval(() => {
      current += Math.floor(Math.random() * 14) + 8;
      if (current >= 100) {
        current = 100;
        setProgress(100);
        clearInterval(interval);
        setTimeout(() => {
          setVisible(false);
          onComplete();
        }, 280);
      } else {
        setProgress(current);
      }
    }, 55);

    return () => clearInterval(interval);
  }, [onComplete, prefersReduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            clipPath: 'polygon(0 0, 100% 0, 100% 0%, 0 0%)',
            transition: { duration: 0.55, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[200] flex flex-col justify-between bg-black p-6 md:p-12"
          aria-hidden="true"
        >
          <div className="flex items-start justify-between">
            <span className="font-mono text-4xl font-black tabular-nums tracking-tighter text-[#f5f5f5] md:text-6xl">
              {String(progress).padStart(2, '0')}%
            </span>
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-zinc-500">
              {SITE_CONFIG.displayName}
            </span>
          </div>

          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.35em] text-zinc-200 md:text-base">
              {SITE_CONFIG.preloaderStatement}
            </p>
          </div>

          <div className="relative h-[2px] w-full overflow-hidden bg-white/10">
            <div
              className="h-full bg-[#ff2a3b] shadow-[0_0_16px_#ff2a3b] transition-all duration-100"
              style={{ width: `${progress}%` }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
