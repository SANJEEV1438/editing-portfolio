import { lazy, Suspense } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import portraitImg from '../assets/portrait.jpg';
import { WebGLErrorBoundary } from '../components/WebGLErrorBoundary';
import { SITE_CONFIG } from '../data/portfolio';

const HeroScene3D = lazy(() =>
  import('../components/three/HeroScene3D').then((m) => ({ default: m.HeroScene3D }))
);

function HeroFallback() {
  return (
    <div className="relative h-full w-full overflow-hidden">
      <img
        src={portraitImg}
        alt="Sanjeev Sivalingam studio portrait"
        className="h-full w-full object-cover object-[76%_22%] opacity-80"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, #050507 0%, rgba(5,5,7,0.92) 45%, rgba(5,5,7,0.35) 100%)',
        }}
      />
    </div>
  );
}

export function HeroSection() {
  const prefersReduced = Boolean(useReducedMotion());

  return (
    <section
      id="hero"
      className="relative z-10 flex min-h-[680px] items-center overflow-hidden pt-24 pb-16 md:h-[100svh] md:pt-20 md:pb-12"
    >
      {/* Real 3D WebGL Canvas Stage */}
      <div
        className="absolute inset-0 z-10"
        aria-label="Interactive 3D hero scene"
      >
        <WebGLErrorBoundary fallback={<HeroFallback />}>
          <Suspense fallback={<HeroFallback />}>
            <HeroScene3D reducedMotion={prefersReduced} />
          </Suspense>
        </WebGLErrorBoundary>

        {/* Subtle left vignette so white typography remains crisp while portrait stays bright & clear */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(5,5,7,0.92) 0%, rgba(5,5,7,0.68) 32%, rgba(5,5,7,0.06) 54%, transparent 75%), linear-gradient(0deg, #050507 0%, transparent 18%)',
          }}
        />
      </div>

      {/* Left Editorial Hero Copy */}
      <div className="pointer-events-none relative z-20 mx-auto w-full max-w-7xl px-5 pt-40 md:px-10 md:pt-0">
        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-auto max-w-2xl md:w-[58%]"
        >
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-[#ff2a3b] md:text-sm">
            {SITE_CONFIG.heroKicker}
          </p>

          <h1
            className="text-[clamp(2.8rem,6vw,6.2rem)] font-black uppercase leading-[0.88] tracking-[-0.03em] text-white"
            style={{ textShadow: '0 4px 24px rgba(0,0,0,0.75)' }}
          >
            {SITE_CONFIG.displayName}
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-bold uppercase tracking-[0.14em] text-zinc-200 sm:text-sm md:text-base">
            {SITE_CONFIG.roles.map((role, i) => (
              <span key={role} className="inline-flex items-center gap-2.5">
                <span>{role}</span>
                {i < SITE_CONFIG.roles.length - 1 && (
                  <span className="font-black text-[#ff2a3b]">/</span>
                )}
              </span>
            ))}
          </div>

          <p className="mt-5 max-w-xl text-lg font-bold tracking-tight text-white sm:text-xl">
            {SITE_CONFIG.heroHeadline}
          </p>

          <p className="mt-2 max-w-xl text-sm font-medium leading-relaxed text-zinc-200 sm:text-base">
            {SITE_CONFIG.heroSupporting}
          </p>

          <p className="mt-3 max-w-xl text-xs italic tracking-wide text-zinc-400 sm:text-sm">
            &ldquo;{SITE_CONFIG.tagline}&rdquo;
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href="#projects" className="glow-btn whitespace-nowrap">
              <span className="gb-txt">Explore My Work</span>
              <span className="gb-ar">
                <ArrowRight size={18} />
              </span>
            </a>

            <a
              href="#contact"
              className="glass hov inline-flex h-[54px] items-center justify-center rounded-full px-7 text-[0.82rem] font-bold uppercase tracking-[0.08em] text-[#e5e7eb] md:h-[60px]"
            >
              Let&apos;s Collaborate
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#stats"
        aria-label="Scroll to At A Glance"
        className="absolute bottom-6 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-2 text-zinc-400 transition-colors hover:text-white md:flex"
      >
        <div className="flex h-[34px] w-[22px] justify-center rounded-full border border-white/25 p-1.5">
          <span className="scroll-wheel h-2 w-1 rounded-full bg-[#ff2a3b] shadow-[0_0_8px_#ff2a3b]" />
        </div>
        <span className="text-[10px] font-bold uppercase tracking-[0.28em]">
          Scroll
        </span>
      </a>
    </section>
  );
}
