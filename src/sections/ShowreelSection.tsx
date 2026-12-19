import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Film, Play } from 'lucide-react';
import workVideoImg from '../assets/work-video.jpg';
import workCinemaImg from '../assets/work-cinema.jpg';
import { SITE_CONFIG } from '../data/portfolio';

export function ShowreelSection() {
  const prefersReduced = useReducedMotion();
  const [embedActive, setEmbedActive] = useState(false);

  return (
    <section id="showreel" className="sec px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-5xl">
        <div className="mb-12 text-center">
          <p className="eyebrow">Video Showreel</p>
          <h2 className="h2-ref mt-2">The Art Of Visual Storytelling</h2>
          <div className="bar-ref mx-auto mt-5" />
          <p className="mt-4 text-sm text-zinc-400 sm:text-base">
            A glimpse into my creative world.
          </p>
        </div>

        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="red-halo"
        >
          <div className="glass hov overflow-hidden rounded-[1.75rem] p-4 sm:p-6">
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-white/10 bg-[#070609]">
              {embedActive ? (
                <iframe
                  src={`${SITE_CONFIG.youtubePlaylistEmbedUrl}&autoplay=1`}
                  title="Sanjeev Sivalingam — Video Editing Showreel Playlist"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setEmbedActive(true)}
                  aria-label="Play Video Editing Showreel Playlist"
                  className="group relative flex h-full w-full items-center justify-center overflow-hidden text-left"
                >
                  {/* Split visual poster from actual project thumbnails */}
                  <div className="absolute inset-0 grid grid-cols-2">
                    <img
                      src={workVideoImg}
                      alt="Video editing timeline and colour scopes"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <img
                      src={workCinemaImg}
                      alt="Cinema camera lens and crimson flare"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/35 transition-opacity group-hover:opacity-90"
                  />

                  {/* Center Play Button */}
                  <div className="relative z-10 flex flex-col items-center gap-4 px-4 text-center">
                    <span className="glass-red grid h-16 w-16 place-items-center rounded-full text-white transition-transform duration-300 group-hover:scale-110 sm:h-20 sm:w-20">
                      <Play size={28} fill="currentColor" className="ml-1" />
                    </span>
                    <div>
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#ff4d61]">
                        <Film size={13} />
                        <span>YouTube Editing Playlist</span>
                      </span>
                      <p className="mt-1 text-base font-bold text-white sm:text-xl">
                        Watch My Editing Works &amp; Visual Cuts
                      </p>
                    </div>
                  </div>
                </button>
              )}
            </div>

            <div className="mt-6 flex flex-col items-center justify-between gap-4 px-2 sm:flex-row">
              <p className="text-center text-xs leading-relaxed text-zinc-400 sm:text-left sm:text-sm">
                {SITE_CONFIG.supportingStatement}
              </p>

              <a
                href={SITE_CONFIG.youtubePlaylistUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-red inline-flex shrink-0 items-center gap-2 rounded-full px-6 py-3 text-xs font-bold uppercase tracking-[0.1em] text-white"
              >
                <Play size={13} fill="currentColor" />
                <span>Explore All Editing Works</span>
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
