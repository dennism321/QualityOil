import { ArrowRight, CheckCircle2, FileText, Fuel, Phone } from 'lucide-react';
import deliveryTruckImg from '../assets/qualityoil/quality_005.jpg';
import { COMPANY, PRICING } from '../data/siteData';
import { formatUpdated, usePostedPrice } from '../data/usePostedPrice';

interface HeroProps {
  onOpenDiscountLetter: () => void;
}

export function Hero({ onOpenDiscountLetter }: HeroProps) {
  const price = usePostedPrice();
  const autoPrice = (price.perGallon - PRICING.autoDeliveryDiscount).toFixed(2);
  const postedPrice = price.perGallon.toFixed(2);
  const updatedLabel = formatUpdated(price.updated);

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-stone-line bg-gradient-to-b from-ivory via-ivory to-parchment/70"
    >
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left editorial column */}
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-forest">
              <span className="h-1.5 w-1.5 rounded-full bg-brass" aria-hidden="true" />
              {COMPANY.tagline} · Est. {COMPANY.founded}
            </p>

            <h1 className="mt-4 text-4xl font-semibold leading-[1.12] tracking-tight text-ink sm:text-5xl">
              Why pay more for home heating oil?
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
              We are a small, independently owned heating oil company based right here in{' '}
              <span className="font-medium text-ink">Southington, CT</span>. By keeping
              overhead low and delivery routes efficient, we pass the savings directly on to
              you with the lowest price possible.
            </p>

            {/* Primary CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={COMPANY.phoneHref}
                className="inline-flex items-center gap-2.5 rounded-lg bg-forest px-5 py-3 text-base font-semibold text-white shadow-sm transition-colors hover:bg-forest-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 tabular-nums"
              >
                <Phone className="h-4 w-4 text-brass-light" aria-hidden="true" />
                Call {COMPANY.phoneDisplay}
              </a>
              <a
                href="#forms"
                className="inline-flex items-center gap-2 rounded-lg border border-stone-line bg-white px-5 py-3 text-base font-medium text-ink transition-colors hover:border-forest/40 hover:bg-forest-soft/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2"
              >
                <FileText className="h-4 w-4 text-forest" aria-hidden="true" />
                Printable Forms
              </a>
            </div>

            {/* Key offerings from original header */}
            <ul className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-stone-line pt-6 text-sm font-medium text-ink/85">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-forest" aria-hidden="true" />
                Automatic Delivery
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-forest" aria-hidden="true" />
                C.O.D. Delivery
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-forest" aria-hidden="true" />
                Energy Assistance
              </li>
            </ul>

            <p className="mt-4 text-sm text-ink-muted">
              <span className="font-semibold text-ink">Updated delivery area:</span>{' '}
              Next-day &amp; auto delivery in Southington and Plainville; scheduled auto
              delivery in Cheshire, Prospect, parts of Wolcott &amp; parts of southern
              Meriden.{' '}
              <a
                href="#towns"
                className="inline-flex items-center gap-1 font-medium text-forest underline decoration-brass/70 underline-offset-4 hover:text-pine"
              >
                Check your town
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </p>
          </div>

          {/* Right focal column: Today's Price + authentic residential truck photo */}
          <div className="mx-auto flex w-full max-w-[390px] flex-col gap-5 lg:col-span-5 lg:mx-0 lg:ml-auto">
            {/* Today's Oil Price Card */}
            <div className="overflow-hidden rounded-2xl bg-pine text-white shadow-lg ring-1 ring-black/5">
              <div className="h-1.5 w-full bg-brass" aria-hidden="true" />
              <div className="p-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-brass-light">
                    <Fuel className="h-3.5 w-3.5" aria-hidden="true" />
                    Today&apos;s Oil Price
                  </span>
                  <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-xs font-medium text-white/90">
                    {PRICING.minGallonsForPosted}+ Gal
                  </span>
                </div>

                <div className="mt-3 flex items-baseline gap-2">
                  <span className="font-serif text-5xl font-bold tracking-tight text-white tabular-nums sm:text-[3.5rem]">
                    ${postedPrice}
                  </span>
                  <span className="text-base font-medium text-white/75">/ gallon</span>
                </div>

                <div className="mt-4 flex items-center justify-between gap-3 rounded-xl bg-white/10 px-3.5 py-2.5 text-sm">
                  <div>
                    <p className="font-medium text-white">Auto Delivery (20-Day Credit)</p>
                    <p className="text-xs text-white/75">Extra 3¢ off/gal · cash or check</p>
                  </div>
                  <span className="font-serif text-xl font-semibold text-brass-light tabular-nums">
                    ${autoPrice}
                  </span>
                </div>

                <div className="mt-3.5 flex items-center justify-between text-xs text-white/70">
                  <span>
                    {updatedLabel ? `Updated ${updatedLabel} · ` : ''}Call to confirm daily rate
                  </span>
                  <button
                    type="button"
                    onClick={onOpenDiscountLetter}
                    className="font-medium text-brass-light underline underline-offset-2 hover:text-white"
                  >
                    3¢ discount details
                  </button>
                </div>
              </div>
            </div>

            {/* Real Quality Oil delivery truck photo — sized cleanly to stay crisp */}
            <figure className="overflow-hidden rounded-2xl border border-stone-line bg-white p-2 shadow-sm">
              <img
                src={deliveryTruckImg}
                alt="Quality Oil green and chrome tanker truck parked at a Connecticut home during a heating oil delivery"
                className="aspect-[4/3] w-full rounded-xl object-cover"
              />
              <figcaption className="flex items-center justify-between px-2 pb-1 pt-2.5 text-xs text-ink-muted">
                <span>Local residential delivery · {COMPANY.shortName}</span>
                <span className="font-medium text-forest">Southington, CT</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
