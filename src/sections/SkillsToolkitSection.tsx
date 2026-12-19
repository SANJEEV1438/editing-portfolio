import { motion, useReducedMotion } from 'framer-motion';
import {
  SKILL_CATEGORIES,
  TOOLKIT_ROW_1,
  TOOLKIT_ROW_2,
  type ToolItem,
} from '../data/portfolio';

function ToolChip({ tool }: { tool: ToolItem }) {
  return (
    <div
      className="flex shrink-0 items-center gap-3 rounded-2xl border border-white/12 px-4 py-2.5 transition-colors hover:border-red-400/45"
      style={{ background: 'rgba(255, 255, 255, 0.07)' }}
    >
      <span
        className="grid h-[34px] w-[34px] place-items-center rounded-xl text-xs font-black tracking-tight shadow-inner"
        style={{ backgroundColor: tool.bg, color: tool.fg }}
      >
        {tool.code}
      </span>
      <div className="pr-1">
        <p className="text-sm font-bold leading-tight text-white">{tool.name}</p>
        <p className="text-[11px] text-zinc-400">{tool.category}</p>
      </div>
    </div>
  );
}

export function SkillsToolkitSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section id="skills" className="sec px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-6xl">
        {/* SECTION 07 — EDITING SKILLS */}
        <div className="mb-12">
          <p className="eyebrow">Editing &amp; Visual Craft</p>
          <h2 className="h2-ref mt-2">My Creative Expertise</h2>
          <div className="bar-ref mt-5" />
        </div>

        <div className="grid-blur grid grid-cols-1 gap-6 md:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => (
            <motion.div
              key={category.id}
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="blur-item glass hov group relative flex flex-col justify-between overflow-hidden rounded-[1.5rem] p-7"
            >
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#ff4d61]">
                  {category.subtitle}
                </span>
                <h3 className="mt-1.5 text-xl font-bold text-[#f3f4f6] transition-colors group-hover:text-[#ff334b]">
                  {category.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  {category.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {category.items.map((skill) => (
                    <span
                      key={skill}
                      className="glass-chip rounded-full px-3.5 py-1.5 text-xs font-semibold text-zinc-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Signature crimson bottom accent line (no fake percentage) */}
              <div
                aria-hidden="true"
                className="mt-7 h-[2px] w-full rounded-full bg-gradient-to-r from-[#a31515] via-[#ff334b] to-transparent opacity-75 transition-opacity group-hover:opacity-100"
              />
            </motion.div>
          ))}
        </div>

        {/* SECTION 08 — CREATIVE TOOLKIT */}
        <div id="toolkit" className="mt-24">
          <div className="mb-8 text-center">
            <p className="eyebrow">Configurable Creative Pipeline</p>
            <h3 className="mt-2 text-[clamp(2.1rem,5vw,3.4rem)] font-black uppercase leading-none tracking-[-0.02em] text-white">
              Tools Behind The Work
            </h3>
          </div>

          <div className="space-y-4">
            {/* Row 1: Forward */}
            <div className="marquee-mask py-1">
              <div className="marquee-track">
                {[...TOOLKIT_ROW_1, ...TOOLKIT_ROW_1].map((tool, idx) => (
                  <ToolChip key={`r1-${tool.name}-${idx}`} tool={tool} />
                ))}
              </div>
            </div>

            {/* Row 2: Reverse */}
            <div className="marquee-mask py-1">
              <div className="marquee-track reverse">
                {[...TOOLKIT_ROW_2, ...TOOLKIT_ROW_2].map((tool, idx) => (
                  <ToolChip key={`r2-${tool.name}-${idx}`} tool={tool} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
