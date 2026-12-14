import logoImg from '../assets/qualityoil/quality-oil-logo.png';
import { COMPANY } from '../data/siteData';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-pine text-white/80">
      <div className="h-1 w-full bg-brass" aria-hidden="true" />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <a
              href="#top"
              className="inline-flex rounded-lg bg-ivory px-3.5 py-2"
              aria-label="Quality Oil Co. — Back to top"
            >
              <img src={logoImg} alt="Quality Oil" className="h-9 w-auto" />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/75">
              {COMPANY.tagline}. Independently owned and operated in Southington, CT since{' '}
              {COMPANY.founded}.
            </p>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-brass-light">
              Quick Links
            </h3>
            <ul className="mt-3 grid grid-cols-2 gap-y-2 text-sm">
              <li>
                <a href="#towns" className="hover:text-white">
                  Towns Served
                </a>
              </li>
              <li>
                <a href="#order" className="hover:text-white">
                  Order Oil
                </a>
              </li>
              <li>
                <a href="#forms" className="hover:text-white">
                  Printable Forms
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white">
                  HVAC Services
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white">
                  About Us
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white">
                  Contact &amp; Map
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-brass-light">
              Office
            </h3>
            <address className="mt-3 space-y-1 text-sm not-italic text-white/80">
              <p className="font-medium text-white">{COMPANY.name}</p>
              <p>{COMPANY.street}</p>
              <p>{COMPANY.cityStateZip}</p>
              <p className="pt-1">
                <a
                  href={COMPANY.phoneHref}
                  className="font-semibold text-brass-light hover:text-white tabular-nums"
                >
                  {COMPANY.phoneDisplay}
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-2 border-t border-white/10 pt-6 text-xs text-white/60 sm:flex-row sm:items-center">
          <p>
            &copy; {year} {COMPANY.name} · {COMPANY.usdot} · All rights reserved.
          </p>
          <p>
            Automatic Delivery · C.O.D. Delivery · Energy Assistance
          </p>
        </div>
      </div>
    </footer>
  );
}
