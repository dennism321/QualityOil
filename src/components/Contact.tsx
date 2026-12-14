import { Clock, MapPin, Navigation, Phone } from 'lucide-react';
import { COMPANY } from '../data/siteData';

export function Contact() {
  return (
    <section id="contact" className="bg-parchment/70 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">
            Get In Touch
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Contact Us
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-muted">
            Call today to set up a delivery, check today&apos;s price, or stop by our office
            to drop off a completed application.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Contact details card */}
          <div className="flex flex-col justify-between rounded-2xl border border-stone-line bg-white p-6 sm:p-8 lg:col-span-5">
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-semibold text-ink">{COMPANY.name}</h3>
                <p className="mt-1 text-sm text-ink-muted">{COMPANY.townNote}</p>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-forest-soft text-forest">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                    Phone
                  </p>
                  <a
                    href={COMPANY.phoneHref}
                    className="mt-0.5 inline-block font-serif text-2xl font-bold text-forest hover:underline tabular-nums"
                  >
                    {COMPANY.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-forest-soft text-forest">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                    Office &amp; Mailing Address
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-ink">{COMPANY.street}</p>
                  <p className="text-sm text-ink-muted">{COMPANY.cityStateZip}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-forest-soft text-forest">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="w-full">
                  <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                    Office Hours
                  </p>
                  <dl className="mt-1.5 space-y-1 text-sm">
                    {COMPANY.hours.map((row) => (
                      <div key={row.days} className="flex justify-between gap-3">
                        <dt className="text-ink-muted">{row.days}</dt>
                        <dd className="font-medium text-ink tabular-nums">{row.time}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3 border-t border-stone-line pt-5">
              <a
                href={COMPANY.phoneHref}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-forest px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-forest-hover"
              >
                <Phone className="h-4 w-4 text-brass-light" aria-hidden="true" />
                Call Now
              </a>
              <a
                href={COMPANY.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-stone-line bg-ivory px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-forest/40 hover:text-forest"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                Get Directions
              </a>
            </div>
          </div>

          {/* Embedded Google Map */}
          <div className="overflow-hidden rounded-2xl border border-stone-line bg-white p-2 shadow-sm lg:col-span-7">
            <iframe
              title="Map showing Quality Oil Co. at 189 Atwater Street, Plantsville, CT 06479"
              src={COMPANY.mapsEmbedUrl}
              className="h-[340px] w-full rounded-xl border-0 sm:h-full sm:min-h-[380px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
