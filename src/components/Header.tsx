import { useState, useEffect } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { SHOP_INFO } from '../data/shopData';
import { toTelHref } from '../utils/shopLogic';

const NAV_LINKS = [
  { label: 'Brands', href: '#brands' },
  { label: 'Sales Team', href: '#sales-team' },
  { label: 'Parts', href: '#parts' },
  { label: 'Location', href: '#location' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'bg-[#0C0909]/92 backdrop-blur-md border-b border-white/10'
          : 'bg-gradient-to-b from-[#0C0909]/80 to-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single clean wordmark */}
        <a
          href="#top"
          className="font-display text-2xl font-extrabold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#EF3B45] rounded-sm"
        >
          Public Spare Parts <span className="text-[#EF3B45]">Br.1</span>
        </a>

        {/* Zone 2: Clean single-line text links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-white/80"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-white after:content-[''] after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-[#EF3B45] after:scale-x-0 after:origin-left after:transition-transform after:duration-200 hover:after:scale-x-100 focus-visible:outline-2 focus-visible:outline-[#EF3B45] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={toTelHref(SHOP_INFO.mobile)}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#D61F29] hover:bg-[#B21720] rounded-lg transition-colors whitespace-nowrap shrink-0 btn-crimson-sheen focus-visible:outline-2 focus-visible:outline-white"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            Call Shop
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-white hover:bg-white/10 transition-colors focus-visible:outline-2 focus-visible:outline-[#EF3B45]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-white/10 bg-[#0C0909]/98 px-5 py-4 space-y-1 animate-card-enter"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="flex items-center min-h-[44px] px-2 text-base font-medium text-white/90 hover:text-[#EF3B45] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href={toTelHref(SHOP_INFO.mobile)}
            onClick={() => setMobileOpen(false)}
            className="mt-2 flex items-center justify-center gap-2 min-h-[46px] w-full rounded-lg bg-[#D61F29] hover:bg-[#B21720] text-white font-semibold transition-colors"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            Call {SHOP_INFO.mobile}
          </a>
        </nav>
      )}
    </header>
  );
}
