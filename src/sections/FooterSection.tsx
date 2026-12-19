import { Mail, MessageCircle, Play } from 'lucide-react';
import { NAV_ITEMS, SITE_CONFIG } from '../data/portfolio';

export function FooterSection() {
  return (
    <footer
      className="relative z-10 border-t border-white/[0.08] px-5 py-12 md:px-10"
      style={{
        background: 'rgba(10, 8, 10, 0.6)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
      }}
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
        <div>
          <a
            href="#hero"
            className="text-lg font-black uppercase tracking-[-0.025em] text-white"
          >
            <span
              className="text-[#dc2626]"
              style={{ textShadow: '0 0 10px rgba(220,38,38,0.8)' }}
            >
              {SITE_CONFIG.logoFirstChar}
            </span>
            {SITE_CONFIG.logoRest}
          </a>
          <p className="mt-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#ff4d61]">
            {SITE_CONFIG.footerSummary}
          </p>
          <p className="mt-1 text-xs italic text-zinc-400">
            &ldquo;{SITE_CONFIG.footerTagline}&rdquo;
          </p>
          <p className="mt-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6b7280]">
            {SITE_CONFIG.copyright}
          </p>
        </div>

        <div className="flex flex-col items-center gap-4 md:items-end">
          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap justify-center gap-5"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-xs font-bold uppercase tracking-[0.14em] text-[#9ca3af] transition-colors hover:text-[#ef4444]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Verified available links only */}
          <div className="flex items-center gap-3">
            <a
              href={`mailto:${SITE_CONFIG.contact.email}`}
              aria-label="Email Sanjeev Sivalingam"
              className="glass-chip grid h-9 w-9 place-items-center rounded-full text-zinc-300 hover:text-white"
            >
              <Mail size={15} />
            </a>
            <a
              href={SITE_CONFIG.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Sanjeev Sivalingam"
              className="glass-chip grid h-9 w-9 place-items-center rounded-full text-zinc-300 hover:text-[#25d366]"
            >
              <MessageCircle size={15} />
            </a>
            <a
              href={SITE_CONFIG.youtubePlaylistUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube Editing Portfolio Playlist"
              className="glass-chip grid h-9 w-9 place-items-center rounded-full text-zinc-300 hover:text-[#ff4d61]"
            >
              <Play size={14} fill="currentColor" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
