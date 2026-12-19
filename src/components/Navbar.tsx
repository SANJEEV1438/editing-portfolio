import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, SITE_CONFIG } from '../data/portfolio';

export function Navbar() {
  const [hidden, setHidden] = useState(false);
  const [activeId, setActiveId] = useState<string>('#hero');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y > 120 && y > lastY && !mobileOpen) {
        setHidden(true);
      } else {
        setHidden(false);
      }
      lastY = y;

      const sections = NAV_ITEMS.map((item) => item.href);
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.querySelector(sections[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160) {
            setActiveId(sections[i]);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 z-50 w-full px-4 pt-3 transition-transform duration-300 md:px-6 md:pt-4 ${
        hidden ? '-translate-y-[120%]' : 'translate-y-0'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="glass mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-2xl px-5 py-2.5 md:px-7"
        style={{ background: 'rgba(17, 17, 19, 0.82)' }}
      >
        <a
          href="#hero"
          className="group shrink-0 whitespace-nowrap text-lg font-black uppercase tracking-[-0.025em] text-white transition-colors lg:text-2xl"
        >
          <span
            className="text-[#dc2626]"
            style={{ textShadow: '0 0 10px rgba(220,38,38,0.8)' }}
          >
            {SITE_CONFIG.logoFirstChar}
          </span>
          <span className="transition-colors group-hover:text-[#ef4444]">
            {SITE_CONFIG.logoRest}
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-4 lg:flex lg:gap-6">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.href;
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`relative whitespace-nowrap py-1 text-[0.75rem] font-bold uppercase tracking-[0.14em] transition-colors ${
                    isActive ? 'text-white' : 'text-[#9ca3af] hover:text-white'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute right-0 -bottom-0.5 left-0 h-[2px] rounded-full bg-[#dc2626] shadow-[0_0_8px_#dc2626] transition-transform duration-300 ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex shrink-0 items-center gap-3">
          <a
            href="#contact"
            className="glass-red hidden whitespace-nowrap rounded-full px-5 py-2 text-xs font-bold uppercase tracking-[0.06em] text-white sm:inline-flex"
          >
            Let&apos;s Talk
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="glass-chip grid h-9 w-9 place-items-center rounded-xl text-zinc-200 lg:hidden"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* Mobile / Tablet Drawer */}
      {mobileOpen && (
        <div
          className="glass mx-auto mt-2 max-w-7xl rounded-2xl p-5 lg:hidden"
          style={{ background: 'rgba(14, 12, 16, 0.94)' }}
        >
          <ul className="flex flex-col gap-2.5">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={handleLinkClick}
                  className={`block rounded-xl px-4 py-2.5 text-sm font-bold uppercase tracking-[0.15em] transition-colors ${
                    activeId === item.href
                      ? 'border border-red-500/30 bg-red-600/15 text-white'
                      : 'text-zinc-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="pt-1 sm:hidden">
              <a
                href="#contact"
                onClick={handleLinkClick}
                className="glass-red block rounded-full px-5 py-3 text-center text-xs font-bold uppercase tracking-[0.1em] text-white"
              >
                Let&apos;s Talk
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
