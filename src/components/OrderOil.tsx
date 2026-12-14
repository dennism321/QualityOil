import { useState } from 'react';
import {
  AlertCircle,
  Clock,
  CreditCard,
  FileText,
  Phone,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { COMPANY, PRICING, type FormId } from '../data/siteData';
import { usePostedPrice } from '../data/usePostedPrice';

interface OrderOilProps {
  onOpenForm: (id: FormId) => void;
}

const PRESET_GALLONS = [150, 200, 250, 275];

export function OrderOil({ onOpenForm }: OrderOilProps) {
  const [gallons, setGallons] = useState<number>(200);
  const [useAutoDiscount, setUseAutoDiscount] = useState<boolean>(true);

  const posted = usePostedPrice().perGallon;

  const unitPrice = useAutoDiscount
    ? posted - PRICING.autoDeliveryDiscount
    : posted;
  const estimatedTotal = gallons * unitPrice;
  const savings = gallons * PRICING.autoDeliveryDiscount;

  return (
    <section id="order" className="border-b border-stone-line bg-parchment/70 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">
            Ordering &amp; Payment
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Order Heating Oil
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-muted">
            Ordering is straightforward — just give our Plantsville office a call or stop by
            in person. No confusing contracts or online markups.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* How to Order + Payment cards */}
          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
            {/* How to Order */}
            <div className="rounded-2xl border border-stone-line bg-white p-6">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-forest-soft text-forest">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-xl font-semibold text-ink">Call or Stop By</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                To place an order for oil delivery, call{' '}
                <a
                  href={COMPANY.phoneHref}
                  className="font-semibold text-forest underline decoration-brass/70 underline-offset-2 tabular-nums"
                >
                  {COMPANY.phoneDisplay}
                </a>{' '}
                or visit us at {COMPANY.street}, Plantsville.
              </p>

              <dl className="mt-4 space-y-2 border-t border-stone-line pt-4 text-sm">
                {COMPANY.hours.map((row) => (
                  <div key={row.days} className="flex items-center justify-between gap-2">
                    <dt className="text-ink-muted">{row.days}</dt>
                    <dd className="font-medium text-ink tabular-nums">{row.time}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-4 flex items-start gap-2 rounded-lg bg-ivory p-3 text-xs leading-relaxed text-ink-muted">
                <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-forest" aria-hidden="true" />
                <span>
                  <strong className="font-semibold text-ink">Next-day service</strong> is
                  available in Southington &amp; Plainville (please allow up to 48 hours
                  notice during peak winter demand).
                </span>
              </div>
            </div>

            {/* Payment & Emergency */}
            <div className="rounded-2xl border border-stone-line bg-white p-6">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-forest-soft text-forest">
                <CreditCard className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-xl font-semibold text-ink">Payment &amp; Terms</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                All deliveries are <strong className="font-medium text-ink">C.O.D.</strong>{' '}
                unless an approved 20-day credit account has been established in advance.
              </p>

              <div className="mt-4 border-t border-stone-line pt-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  Accepted Payments
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {['Cash', 'Check', 'VISA', 'MasterCard', 'Discover', 'Energy Assistance'].map(
                    (method) => (
                      <span
                        key={method}
                        className="rounded-md border border-stone-line bg-ivory px-2.5 py-1 text-xs font-medium text-ink"
                      >
                        {method}
                      </span>
                    ),
                  )}
                </div>
                <p className="mt-2 text-xs text-ink-muted">
                  Credit cards accepted: VISA, MasterCard, and Discover only.
                </p>
              </div>

              <div className="mt-4 flex items-start gap-2 rounded-lg bg-brass-soft/70 p-3 text-xs leading-relaxed text-ink">
                <AlertCircle
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brass-ink"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold">Same-day &amp; emergency deliveries</strong>{' '}
                  are available at an additional cost. Call {COMPANY.phoneDisplay} for
                  availability.
                </span>
              </div>
            </div>
          </div>

          {/* Quick Delivery Cost Estimator */}
          <div className="rounded-2xl border border-stone-line bg-white p-6 lg:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xl font-semibold text-ink">Quick Price Estimate</h3>
              <span className="text-xs font-medium text-ink-muted tabular-nums">
                {PRICING.minGallonsForPosted}+ gal rate
              </span>
            </div>
            <p className="mt-1 text-sm text-ink-muted">
              Estimate a delivery based on today&apos;s posted price of $
              {posted.toFixed(2)}/gal.
            </p>

            {/* Preset gallon buttons */}
            <div className="mt-5">
              <div className="flex items-center justify-between text-sm">
                <label htmlFor="gallon-slider" className="font-medium text-ink">
                  Delivery amount
                </label>
                <span className="font-serif text-lg font-semibold text-forest tabular-nums">
                  {gallons} gallons
                </span>
              </div>
              <input
                id="gallon-slider"
                type="range"
                min={150}
                max={550}
                step={5}
                value={gallons}
                onChange={(e) => setGallons(Number(e.target.value))}
                className="oil-slider mt-3"
              />
              <div className="mt-3 grid grid-cols-4 gap-2">
                {PRESET_GALLONS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setGallons(preset)}
                    className={`rounded-lg border py-1.5 text-xs font-semibold tabular-nums transition-colors ${
                      gallons === preset
                        ? 'border-forest bg-forest text-white'
                        : 'border-stone-line bg-ivory text-ink hover:border-forest/40'
                    }`}
                  >
                    {preset} gal
                  </button>
                ))}
              </div>
            </div>

            {/* Plan toggle */}
            <div className="mt-5 grid grid-cols-2 gap-2 rounded-xl bg-ivory p-1">
              <button
                type="button"
                onClick={() => setUseAutoDiscount(false)}
                className={`rounded-lg px-3 py-2 text-xs font-semibold transition-colors ${
                  !useAutoDiscount
                    ? 'bg-white text-ink shadow-xs'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                Standard / Card
                <span className="block text-[11px] font-normal text-ink-muted tabular-nums">
                  ${posted.toFixed(2)}/gal
                </span>
              </button>
              <button
                type="button"
                onClick={() => setUseAutoDiscount(true)}
                className={`rounded-lg px-3 py-2 text-xs font-semibold transition-colors ${
                  useAutoDiscount
                    ? 'bg-forest text-white shadow-xs'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                Auto + 20-Day Credit
                <span
                  className={`block text-[11px] font-normal tabular-nums ${
                    useAutoDiscount ? 'text-brass-light' : 'text-ink-muted'
                  }`}
                >
                  ${(posted - PRICING.autoDeliveryDiscount).toFixed(2)}/gal (3¢ off)
                </span>
              </button>
            </div>

            {/* Output */}
            <div className="mt-5 flex items-end justify-between rounded-xl border border-stone-line bg-ivory/70 px-4 py-3.5">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-ink-muted">
                  Estimated Total
                </p>
                {useAutoDiscount ? (
                  <p className="mt-0.5 text-xs font-medium text-forest tabular-nums">
                    Includes ${savings.toFixed(2)} auto-delivery savings
                  </p>
                ) : (
                  <p className="mt-0.5 text-xs text-ink-muted">
                    Save ${savings.toFixed(2)} with 20-day auto delivery
                  </p>
                )}
              </div>
              <p className="font-serif text-3xl font-bold text-ink tabular-nums">
                ${estimatedTotal.toFixed(2)}
              </p>
            </div>

            <p className="mt-2.5 text-[11px] leading-snug text-ink-muted">
              Estimate only, based on posted 150+ gallon rate. Prices are subject to change —
              please call {COMPANY.phoneDisplay} to confirm before ordering.
            </p>
          </div>
        </div>

        {/* 3¢ Off Automatic Delivery Banner (replaces Box_Master_01.jpg + 3centdiscount2.pdf highlights) */}
        <div className="mt-8 overflow-hidden rounded-2xl bg-pine text-white shadow-md">
          <div className="h-1 w-full bg-brass" aria-hidden="true" />
          <div className="grid items-center gap-6 p-6 sm:p-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-brass-light">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Free Automatic Delivery Service
              </div>
              <h3 className="mt-2 text-2xl font-semibold text-white sm:text-[1.7rem]">
                Save an extra 3¢ per gallon with a 20-Day Credit Account
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-white/85">
                Automatic Delivery customers with a credit-approved 20-day account (payable by
                cash or check) receive our posted discount price{' '}
                <strong className="font-semibold text-white">
                  plus an additional 3¢ off per gallon
                </strong>{' '}
                regardless of delivery amount. All other deliveries, including credit card
                payments, are billed at the posted price.
              </p>
              <p className="mt-3 flex items-start gap-2 text-sm text-brass-light">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  <strong className="font-semibold text-white">Never-Run-Out Guarantee:</strong>{' '}
                  If you ever run out of oil as an Automatic Delivery customer, we will
                  promptly deliver your oil and prime your burner at no charge.
                </span>
              </p>
            </div>

            <div className="flex flex-col gap-2.5 sm:flex-row lg:col-span-4 lg:flex-col lg:items-stretch">
              <button
                type="button"
                onClick={() => onOpenForm('auto-20day')}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-brass px-4 py-3 text-sm font-semibold text-pine transition-colors hover:bg-brass-light"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                Open Auto Delivery Application
              </button>
              <button
                type="button"
                onClick={() => onOpenForm('discount-letter')}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/5 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/15"
              >
                Read Full 3¢ Discount Letter
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
