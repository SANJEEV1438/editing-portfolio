import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion';
import { Film, MapPin } from 'lucide-react';
import portraitImg from '../assets/portrait.jpg';
import { ABOUT_INTERESTS, SITE_CONFIG } from '../data/portfolio';

export function AboutSection() {
  const prefersReduced = useReducedMotion();
  const rigRef = useRef<HTMLDivElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const dragX = useMotionValue(0);
  const springX = useSpring(dragX, { stiffness: 180, damping: 14, mass: 0.9 });
  const rotateZ = useTransform(springX, [-140, 140], [-14, 14]);
  const glareX = useTransform(springX, [-140, 140], ['15%', '85%']);

  return (
    <section id="about" className="sec overflow-hidden px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12">
          <p className="eyebrow">About Me</p>
          <h2 className="mt-2 text-[clamp(2.4rem,6vw,4.5rem)] font-black uppercase leading-[0.95] tracking-[-0.025em] text-white">
            Behind The Frames
          </h2>
          <div className="bar-ref mt-5" />
        </div>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Bio & Education Panel */}
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65 }}
            className="red-halo lg:col-span-7"
          >
            <div className="glass hov rounded-[1.75rem] p-7 sm:p-10">
              <div className="space-y-4 text-[0.98rem] leading-relaxed text-zinc-300 sm:text-base">
                {SITE_CONFIG.aboutParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              {/* Creative Focus & Location Cards */}
              <div className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div className="glass-chip rounded-2xl p-4">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#ff4d61]">
                    <Film size={16} />
                    <span>Creative Focus</span>
                  </div>
                  <p className="mt-2 text-sm font-bold text-white">
                    Video Editing &amp; Visual Storytelling
                  </p>
                  <p className="mt-0.5 text-xs text-zinc-400">
                    Cinematic sequences, timing, transitions &amp; sound
                  </p>
                </div>

                <div className="glass-chip rounded-2xl p-4">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#ff4d61]">
                    <MapPin size={16} />
                    <span>Location</span>
                  </div>
                  <p className="mt-2 text-sm font-bold text-white">
                    {SITE_CONFIG.location}
                  </p>
                  <p className="mt-0.5 text-xs text-zinc-400">
                    Available for creative editing &amp; visual collaborations
                  </p>
                </div>
              </div>

              {/* Core Interests */}
              <div className="mt-8">
                <h3 className="text-[0.82rem] font-bold uppercase tracking-[0.12em] text-zinc-400">
                  Editing &amp; Cinematography Interests
                </h3>
                <div className="mt-3.5 flex flex-wrap gap-2.5">
                  {ABOUT_INTERESTS.map((interest) => (
                    <span
                      key={interest}
                      className="glass-chip rounded-full px-4 py-1.5 text-xs font-semibold text-zinc-200"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Interactive Swinging Hanging Frame */}
          <div ref={rigRef} className="flex flex-col items-center lg:col-span-5">
            <div className="relative flex flex-col items-center">
              {/* Top Metallic Nail */}
              <div
                aria-hidden="true"
                className="z-20 h-3.5 w-3.5 rounded-full border border-white/40 bg-gradient-to-b from-zinc-200 to-zinc-600 shadow-[0_2px_10px_rgba(0,0,0,0.8)]"
              />

              {/* Dynamic Hanging Strings */}
              <svg
                aria-hidden="true"
                width="160"
                height="48"
                viewBox="0 0 160 48"
                className="-mt-1 overflow-visible"
              >
                <line
                  x1="80"
                  y1="0"
                  x2="24"
                  y2="48"
                  stroke="rgba(255,255,255,0.28)"
                  strokeWidth="1.25"
                />
                <line
                  x1="80"
                  y1="0"
                  x2="136"
                  y2="48"
                  stroke="rgba(255,255,255,0.28)"
                  strokeWidth="1.25"
                />
              </svg>

              {/* Draggable Frame */}
              <motion.div
                drag={prefersReduced ? false : 'x'}
                dragConstraints={{ left: -90, right: 90 }}
                dragElastic={0.45}
                onDragStart={() => setIsDragging(true)}
                onDragEnd={() => {
                  setIsDragging(false);
                  dragX.set(0);
                }}
                style={{
                  x: springX,
                  rotate: prefersReduced ? 0 : rotateZ,
                  transformOrigin: 'top center',
                }}
                whileHover={prefersReduced ? undefined : { scale: 1.015 }}
                className={`relative w-[16.5rem] select-none rounded-[18px] border border-white/15 bg-gradient-to-b from-zinc-900/95 to-[#0b090d] p-3 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.9),0_0_40px_-18px_rgba(255,42,59,0.45)] sm:w-[22rem] ${
                  isDragging ? 'cursor-grabbing' : 'cursor-grab'
                }`}
              >
                {/* Subtle specular glare */}
                <motion.div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-10 rounded-[18px] opacity-15"
                  style={{
                    background: `radial-gradient(circle at ${glareX.get()} 20%, rgba(255,255,255,0.22), transparent 55%)`,
                  }}
                />

                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#070609]">
                  <img
                    src={portraitImg}
                    alt="Sanjeev Sivalingam — Video Editor & Cinematographer"
                    draggable={false}
                    className="h-full w-full object-cover object-[center_18%] brightness-110 contrast-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                  <div className="absolute right-4 bottom-4 left-4">
                    <p className="text-lg font-black uppercase tracking-tight text-white">
                      {SITE_CONFIG.displayName}
                    </p>
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#ff4d61]">
                      Video Editor &amp; Cinematographer
                    </p>
                  </div>
                </div>
              </motion.div>

              <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.22em] text-zinc-500">
                Drag or Swipe the Frame
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
