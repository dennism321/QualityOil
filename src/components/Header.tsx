import { useEffect, useState } from 'react';
import { Clock, MapPin, Menu, Phone, X } from 'lucide-react';
import logoImg from '../assets/qualityoil/quality-oil-logo.png';
import { COMPANY } from '../data/siteData';

const NAV_ITEMS = [
  { label: 'Towns Served', href: '#towns' },
  { label: 'Order Oil', href: '#order' },
  { label: 'Forms', href: '#forms' },
  { label: 'Services', href: '#services' },
  { label: 'About Us', href: '#about' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);

      const scrollPos = window.scrollY + 130;
      let current = '';
      for (const item of NAV_ITEMS) {
        const el = document.querySelector(item.href);
        if (el instanceof HTMLElement && el.offsetTop <= scrollPos) {
          current = item.href;
        }
      }
      setActiveId(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = () => setMobileOpen(false);

  return (
    <>
      {/* Top utility bar */}
      <div className="bg-pine text-white/90 text-xs">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2 sm:px-6">
          <div className="flex items-center gap-1.5 truncate">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-brass-light" aria-hidden="true" />
            <span className="truncate">
              {COMPANY.street}, {COMPANY.cityStateZip}
            </span>
          </div>
          <div className="hidden items-center gap-1.5 sm:flex shrink-0">
            <Clock className="h-3.5 w-3.5 text-brass-light" aria-hidden="true" />
            <span>Mon–Fri 8–5 · Sat 8–12 (winter only)</span>
          </div>
        </div>
      </div>

      {/* Sticky main header */}
      <header
        className={`sticky top-0 z-40 border-b transition-colors duration-200 ${
          scrolled
            ? 'border-stone-line bg-white/95 shadow-sm backdrop-blur-sm'
            : 'border-stone-line/80 bg-ivory'
        }`}
      >
        <div className="h-0.5 w-full bg-brass" aria-hidden="true" />
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <a
            href="#top"
            className="flex shrink-0 items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 rounded"
            aria-label="Quality Oil Co. — Back to top"
          >
            <img
              src={logoImg}
              alt="Quality Oil"
              className="h-10 w-auto sm:h-11"
            />
          </a>

          {/* Desktop navigation */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-forest-soft text-forest'
                      : 'text-ink/80 hover:bg-parchment hover:text-forest'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right CTA & mobile menu button */}
          <div className="flex items-center gap-2">
            <a
              href={COMPANY.phoneHref}
              className="inline-flex items-center gap-2 rounded-lg bg-forest px-3.5 py-2 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-forest-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 tabular-nums"
            >
              <Phone className="h-4 w-4 shrink-0 text-brass-light" aria-hidden="true" />
              <span className="hidden sm:inline">{COMPANY.phoneDisplay}</span>
              <span className="sm:hidden">Call Now</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              className="inline-flex items-center justify-center rounded-lg border border-stone-line bg-white p-2 text-ink hover:bg-parchment focus:outline-none focus-visible:ring-2 focus-visible:ring-forest lg:hidden"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <nav
            id="mobile-nav"
            aria-label="Mobile navigation"
            className="border-t border-stone-line bg-white px-4 py-3 lg:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={handleNavClick}
                    className={`block rounded-md px-3 py-2.5 text-sm font-medium ${
                      activeId === item.href
                        ? 'bg-forest-soft text-forest'
                        : 'text-ink hover:bg-parchment'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-3 border-t border-stone-line pt-3 text-xs text-ink-muted">
              <p className="font-medium text-ink">Office Hours</p>
              <p className="mt-0.5">Mon–Fri 8:00 AM – 5:00 PM · Sat 8:00 AM – 12:00 PM (winter only)</p>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
