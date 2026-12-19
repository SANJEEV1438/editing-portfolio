import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/portfolio';

export function ServicesSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section id="services" className="sec px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-4xl">
        {/* Compact Reference Header */}
        <div className="mb-10">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a31515]">
            Services
          </p>
          <h2 className="mt-2 text-[clamp(2rem,5vw,3rem)] font-black uppercase leading-none tracking-[-0.025em] text-white">
            What I Create
          </h2>
          <div className="mt-4 h-1 w-12 rounded-full bg-gradient-to-r from-[#a31515] to-[#ff2a3b]" />
        </div>

        {/* 2-col grid on mobile, vertical stack on >=768px with sibling blur */}
        <ul className="grid-blur grid grid-cols-2 gap-3 md:flex md:flex-col md:gap-4">
          {SERVICES.map((svc, idx) => (
            <motion.li
              key={svc.num}
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: idx * 0.04 }}
            >
              <a
                href="#contact"
                className="blur-item glass hov group flex h-full flex-col justify-between gap-4 rounded-2xl p-4 sm:p-5 md:flex-row md:items-center md:px-7 md:py-6"
              >
                <div className="flex flex-col gap-3 md:flex-row md:items-center md:gap-5">
                  <div className="flex items-center justify-between md:block">
                    <span className="glass-chip inline-grid h-9 w-9 place-items-center rounded-xl font-mono text-xs font-bold text-zinc-300 transition-colors group-hover:border-red-400/50 group-hover:text-white">
                      {svc.num}
                    </span>
                    <span className="glass-chip grid h-8 w-8 place-items-center rounded-full text-zinc-300 transition-all group-hover:border-red-400/50 group-hover:bg-gradient-to-br group-hover:from-[#ff334b] group-hover:to-[#a31515] group-hover:text-white md:hidden">
                      <ArrowUpRight size={15} />
                    </span>
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="text-[clamp(0.92rem,1.8vw,1.25rem)] font-bold text-[#f3f4f6] transition-colors group-hover:text-[#ff334b]">
                        {svc.title}
                      </h3>
                      {svc.badge && (
                        <span className="rounded-full border border-red-500/40 bg-red-600/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#ff4d61]">
                          {svc.badge}
                        </span>
                      )}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-400 md:text-sm">
                      {svc.description}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-4">
                  <span className="glass-chip rounded-full px-3 py-1 text-[10px] font-semibold tracking-wide text-zinc-300 md:text-xs">
                    {svc.focus}
                  </span>
                  <span className="glass-chip hidden h-10 w-10 place-items-center rounded-full text-zinc-300 transition-all group-hover:border-red-400/50 group-hover:bg-gradient-to-br group-hover:from-[#ff334b] group-hover:to-[#a31515] group-hover:text-white md:grid">
                    <ArrowUpRight size={17} />
                  </span>
                </div>
              </a>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
