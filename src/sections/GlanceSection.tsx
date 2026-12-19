import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { GLANCE_ITEMS } from '../data/portfolio';

export function GlanceSection() {
  const prefersReduced = useReducedMotion();
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section id="stats" className="sec px-5 py-20 md:px-10 md:py-24">
      <div className="mx-auto max-w-6xl">
        <p className="mb-6 text-center text-xs font-bold uppercase tracking-[0.26em] text-[#a31515]">
          At A Glance
        </p>

        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="glass grid grid-cols-1 divide-y divide-white/[0.08] overflow-hidden rounded-[1.75rem] md:grid-cols-3 md:divide-x md:divide-y-0"
        >
          {GLANCE_ITEMS.map((item, idx) => (
            <div
              key={item.label}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              className="relative flex flex-col items-center justify-center px-6 py-10 text-center transition-colors"
            >
              {/* Subtle radial glow on hover */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                style={{
                  opacity: hoveredIdx === idx ? 1 : 0,
                  background:
                    'radial-gradient(65% 65% at 50% 50%, rgba(255, 42, 59, 0.14), transparent 72%)',
                }}
              />

              <span className="relative text-3xl font-black tracking-tight text-white sm:text-4xl md:text-[2.75rem]">
                {item.value}
              </span>

              <span className="relative my-3.5 h-[3px] w-9 rounded-full bg-[#ff2a3b] shadow-[0_0_12px_rgba(255,42,59,0.7)]" />

              <span className="relative text-xs font-bold uppercase tracking-[0.18em] text-zinc-200">
                {item.label}
              </span>
              <span className="relative mt-1.5 text-xs text-zinc-400">
                {item.sublabel}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
