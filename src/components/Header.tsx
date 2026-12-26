import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PORTFOLIO_IDENTITY } from '../data/portfolioData';
import { useScrollProgress } from './Reveal';

interface HeaderProps {
  onOpenPdf: () => void;
}

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#expertise', label: 'Expertise' },
  { href: '#works', label: 'Works' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
];

export function Header({ onOpenPdf }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>('');
  const scrollProgress = useScrollProgress();

  useEffect(() => {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const sectionIds = NAV_LINKS.map((link) => link.href.slice(1));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const visibleRatios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibleRatios.set(
            entry.target.id,
            entry.isIntersecting ? entry.intersectionRatio : 0
          );
        }

        let bestId = '';
        let bestRatio = 0;
        for (const id of sectionIds) {
          const ratio = visibleRatios.get(id) ?? 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }

        if (window.scrollY < 160) {
          setActiveHref('');
        } else if (bestId) {
          setActiveHref(`#${bestId}`);
        }
      },
      {
        rootMargin: '-20% 0px -45% 0px',
        threshold: [0, 0.15, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#e8e8e8] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-8 px-6 md:px-10 lg:px-12">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-display text-lg font-extrabold tracking-[-0.04em] text-[#111111] whitespace-nowrap shrink-0 transition-opacity duration-150 hover:opacity-70"
        >
          {PORTFOLIO_IDENTITY.wordmark}
        </a>

        {/* Zone 2: 5 clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-[13px] font-medium tracking-[0.01em] text-[#555555]"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'true' : undefined}
                className={`relative whitespace-nowrap shrink-0 py-1 transition-colors duration-200 hover:text-[#111111] after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-full after:origin-left after:bg-[#111111] after:transition-transform after:duration-300 ${
                  isActive
                    ? 'text-[#111111] after:scale-x-100'
                    : 'after:scale-x-0 hover:after:scale-x-100'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenPdf}
            className="hidden sm:inline-flex items-center justify-center border border-[#111111] bg-[#111111] px-4 py-2 text-[12px] font-medium tracking-[0.02em] text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-white hover:text-[#111111] cursor-pointer"
          >
            PDF Portfolio
          </button>

          <button
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center border border-[#e8e8e8] text-[#111111] md:hidden cursor-pointer"
          >
            {menuOpen ? (
              <X className="h-5 w-5 stroke-[1.5]" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5 stroke-[1.5]" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation dropdown */}
      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="border-t border-[#e8e8e8] bg-white px-6 py-5 md:hidden"
        >
          <ul className="flex flex-col divide-y divide-[#e8e8e8]">
            {NAV_LINKS.map((link, idx) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={handleLinkClick}
                  className="flex min-h-[44px] items-center justify-between py-2 text-[15px] font-medium text-[#111111]"
                >
                  <span>{link.label}</span>
                  <span className="font-mono text-xs text-[#555555] swiss-tabular">
                    0{idx + 1}
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onOpenPdf();
            }}
            className="mt-4 flex min-h-[44px] w-full items-center justify-center border border-[#111111] bg-[#111111] px-4 py-2.5 text-[13px] font-medium text-white cursor-pointer"
          >
            Open PDF Portfolio (A4)
          </button>
        </nav>
      )}
      {/* Minimalist 1px scroll progress hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 -bottom-px left-0 h-px overflow-hidden"
      >
        <div
          className="h-full w-full origin-left bg-[#111111]"
          style={{
            transform: `scaleX(${scrollProgress})`,
          }}
        />
      </div>
    </header>
  );
}
