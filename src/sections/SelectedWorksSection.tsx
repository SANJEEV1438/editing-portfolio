import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Eye,
  Play,
  X,
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import workWebImg from '../assets/work-web.jpg';
import workUiuxImg from '../assets/work-uiux.jpg';
import workVideoImg from '../assets/work-video.jpg';
import workCinemaImg from '../assets/work-cinema.jpg';
import { WebGLErrorBoundary } from '../components/WebGLErrorBoundary';
import {
  SELECTED_WORKS,
  SITE_CONFIG,
  WORK_CATEGORIES,
  type WorkItem,
} from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

const WorksGallery3D = lazy(() =>
  import('../components/three/WorksGallery3D').then((m) => ({
    default: m.WorksGallery3D,
  }))
);

const IMAGE_MAP: Record<WorkItem['imageKey'], string> = {
  web: workWebImg,
  uiux: workUiuxImg,
  video: workVideoImg,
  cinema: workCinemaImg,
  creative: workUiuxImg,
};

const OBJECT_POSITION_MAP: Record<WorkItem['imageKey'], string> = {
  web: 'center 42%',
  uiux: 'center 38%',
  video: 'center 48%',
  cinema: 'center 45%',
  creative: 'center 35%',
};

export function SelectedWorksSection() {
  const prefersReduced = Boolean(useReducedMotion());
  const sectionRef = useRef<HTMLElement | null>(null);
  const touchStartX = useRef<number | null>(null);

  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedWork, setSelectedWork] = useState<WorkItem | null>(null);
  const [, setHoveredWork] = useState<WorkItem | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [manualDelta, setManualDelta] = useState(0);

  const filteredWorks = useMemo(
    () =>
      activeCategory === 'All'
        ? SELECTED_WORKS
        : SELECTED_WORKS.filter((item) => item.category === activeCategory),
    [activeCategory]
  );

  const maxIndex = Math.max(0, filteredWorks.length - 1);
  const activeFloat = Math.min(
    maxIndex,
    Math.max(0, scrollProgress * maxIndex + manualDelta)
  );
  const activeIndex = Math.round(activeFloat);
  const activeWork = filteredWorks[activeIndex] ?? filteredWorks[0];

  useEffect(() => {
    if (prefersReduced || !sectionRef.current) return;
    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.65,
      onUpdate: (self) => {
        setScrollProgress(self.progress);
        setManualDelta(0);
      },
    });
    ScrollTrigger.refresh();
    return () => trigger.kill();
  }, [prefersReduced, activeCategory]);

  const stepToIndex = (targetIdx: number) => {
    const clamped = Math.min(maxIndex, Math.max(0, targetIdx));
    const currentScrollIdx = scrollProgress * maxIndex;
    setManualDelta(clamped - currentScrollIdx);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      stepToIndex(activeIndex + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stepToIndex(activeIndex - 1);
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const dx = endX - touchStartX.current;
    if (Math.abs(dx) > 40) {
      stepToIndex(dx < 0 ? activeIndex + 1 : activeIndex - 1);
    }
    touchStartX.current = null;
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      onKeyDown={handleKeyDown}
      aria-label="Selected Works 3D Showcase"
      className="sec relative md:h-[260vh]"
    >
      {/* Sticky Centered Viewport Stage on Desktop/Tablet, Natural Flow on Mobile */}
      <div className="flex flex-col justify-between px-5 pt-24 pb-16 md:sticky md:top-0 md:h-screen md:px-10 md:pt-20 md:pb-8">
        {/* Top Header & Category Filters */}
        <div className="mx-auto w-full max-w-6xl">
          <div className="flex flex-col items-center text-center">
            <p className="eyebrow">Featured Work</p>
            <div className="mt-1 flex flex-wrap items-center justify-center gap-4">
              <h2 className="h2-ref">Selected Works</h2>
            </div>
            <p className="mt-2 max-w-xl text-xs text-zinc-400 sm:text-sm">
              A collection of visual stories, creative edits and cinematic experiences.
            </p>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
              <a
                href={SITE_CONFIG.youtubePlaylistUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass hov inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-xs font-bold text-[#e5e7eb] transition-transform hover:-translate-y-0.5 sm:text-sm"
              >
                <span className="grid h-6 w-6 place-items-center rounded-full bg-[#ff2a3b]/20 text-[#ff4d61]">
                  <Play size={12} fill="currentColor" />
                </span>
                <span>Watch My Editing Works</span>
                <ArrowUpRight size={15} className="text-[#ff4d61]" />
              </a>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div
            className="mt-4 flex flex-wrap items-center justify-center gap-2"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {WORK_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveCategory(category);
                    setManualDelta(0);
                  }}
                  className={`rounded-full px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] transition-all ${
                    isActive
                      ? 'glass-red text-white'
                      : 'glass-chip text-zinc-300 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Centered 3D WebGL Project Carousel */}
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative mx-auto my-2 h-[270px] w-full max-w-6xl sm:h-[320px] md:my-0 md:h-[42vh]"
        >
          <WebGLErrorBoundary fallback={null}>
            <Suspense
              fallback={
                <div className="grid h-full place-items-center text-xs font-bold uppercase tracking-[0.2em] text-zinc-500">
                  Loading 3D Showcase...
                </div>
              }
            >
              <WorksGallery3D
                works={filteredWorks}
                activeFloat={activeFloat}
                onSelect={setSelectedWork}
                onFocusIndex={stepToIndex}
                onHoverChange={setHoveredWork}
                reducedMotion={prefersReduced}
              />
            </Suspense>
          </WebGLErrorBoundary>
        </div>

        {/* Centered Active Project Title Panel & Controls */}
        <div className="mx-auto w-full max-w-2xl">
          {activeWork && (
            <div className="glass flex flex-col items-center justify-between gap-4 rounded-2xl px-5 py-4 text-center sm:flex-row sm:text-left">
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-center gap-2 sm:justify-start">
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#ff4d61]">
                    {activeWork.category}
                  </span>
                  <span className="text-[10px] font-semibold text-zinc-500">
                    {activeIndex + 1} / {filteredWorks.length}
                  </span>
                </div>
                <h3 className="mt-0.5 truncate text-base font-bold text-white sm:text-lg">
                  {activeWork.title}
                </h3>
                <p className="mt-1 line-clamp-1 text-xs text-zinc-400">
                  {activeWork.shortDesc}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => stepToIndex(activeIndex - 1)}
                  disabled={activeIndex <= 0}
                  aria-label="Previous project"
                  className="glass-chip grid h-9 w-9 place-items-center rounded-full text-zinc-200 hover:text-white disabled:opacity-35"
                >
                  <ChevronLeft size={16} />
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedWork(activeWork)}
                  className="glass-red inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-[11px] font-bold uppercase tracking-[0.1em] text-white"
                >
                  <Eye size={13} />
                  <span>View Project</span>
                </button>

                <button
                  type="button"
                  onClick={() => stepToIndex(activeIndex + 1)}
                  disabled={activeIndex >= maxIndex}
                  aria-label="Next project"
                  className="glass-chip grid h-9 w-9 place-items-center rounded-full text-zinc-200 hover:text-white disabled:opacity-35"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          )}

          {/* Dot Indicators + Scroll-to-Explore Hint */}
          <div className="mt-3 flex flex-col items-center gap-2">
            <div className="flex items-center gap-2" role="navigation" aria-label="Project slides">
              {filteredWorks.map((work, idx) => (
                <button
                  key={work.id}
                  type="button"
                  onClick={() => stepToIndex(idx)}
                  aria-label={`Focus ${work.title}`}
                  aria-current={idx === activeIndex ? 'true' : undefined}
                  className={`h-2 rounded-full transition-all ${
                    idx === activeIndex
                      ? 'w-7 bg-[#ff2a3b] shadow-[0_0_10px_#ff2a3b]'
                      : 'w-2 bg-white/20 hover:bg-white/40'
                  }`}
                />
              ))}
            </div>

            <div
              className={`hidden items-center gap-2 transition-opacity duration-500 md:flex ${
                scrollProgress > 0.08 ? 'pointer-events-none opacity-0' : 'opacity-100'
              }`}
            >
              <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-zinc-400">
                Scroll to Explore
              </span>
              <motion.span
                animate={prefersReduced ? undefined : { y: [0, 4, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                className="text-[#ff4d61]"
              >
                <ArrowDown size={13} />
              </motion.span>
            </div>
          </div>
        </div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedWork && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedWork(null)}
            className="fixed inset-0 z-[120] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="work-modal-title"
          >
            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              onClick={(e) => e.stopPropagation()}
              className="glass relative w-full max-w-xl overflow-hidden rounded-[1.75rem] p-6 sm:p-8"
              style={{ background: 'rgba(14, 11, 16, 0.96)' }}
            >
              <button
                type="button"
                onClick={() => setSelectedWork(null)}
                aria-label="Close project details"
                className="glass-chip absolute top-5 right-5 grid h-9 w-9 place-items-center rounded-full text-zinc-300 hover:text-white"
              >
                <X size={18} />
              </button>

              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#ff4d61]">
                {selectedWork.category}
              </span>
              <h3
                id="work-modal-title"
                className="mt-2 pr-10 text-2xl font-black tracking-tight text-white"
              >
                {selectedWork.title}
              </h3>

              <div className="relative mt-5 aspect-[16/10] w-full overflow-hidden rounded-2xl border border-red-500/30 bg-[#070609] p-2">
                <img
                  src={IMAGE_MAP[selectedWork.imageKey]}
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 h-full w-full scale-110 object-cover opacity-25 blur-xl"
                />
                <img
                  src={IMAGE_MAP[selectedWork.imageKey]}
                  alt={selectedWork.title}
                  style={{
                    objectPosition:
                      selectedWork.objectPosition ??
                      OBJECT_POSITION_MAP[selectedWork.imageKey],
                  }}
                  className="relative z-10 h-full w-full rounded-xl object-contain"
                />
              </div>

              <p className="mt-5 text-sm leading-relaxed text-zinc-300 sm:text-base">
                {selectedWork.fullDesc}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {selectedWork.tags.map((tag) => (
                  <span
                    key={tag}
                    className="glass-chip rounded-full px-3.5 py-1 text-xs font-semibold text-zinc-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                {selectedWork.externalUrl && (
                  <a
                    href={selectedWork.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-red inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-[0.1em] text-white"
                  >
                    <Play size={14} fill="currentColor" />
                    <span>{selectedWork.externalLabel ?? 'Open External Link'}</span>
                    <ArrowUpRight size={14} />
                  </a>
                )}
                <a
                  href="#contact"
                  onClick={() => setSelectedWork(null)}
                  className="glass-chip inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-[0.1em] text-zinc-200 hover:text-white"
                >
                  <span>Discuss Similar Work</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
