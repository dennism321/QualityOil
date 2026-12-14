import { Clock, ExternalLink, Flame, Wrench } from 'lucide-react';
import bosseLogo from '../assets/qualityoil/bosse_main_logo.png';
import depotTruckImg from '../assets/qualityoil/quality_003.jpg';

export function Services() {
  return (
    <section
      id="services"
      className="border-b border-stone-line bg-parchment/70 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">
              Heating &amp; Air Conditioning
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Equipment Service &amp; Maintenance
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">
              We focus on delivering low-cost home heating oil. For heating and air
              conditioning service needs, we refer customers to{' '}
              <strong className="font-semibold text-ink">
                Bosse Heating and Air Conditioning LLC
              </strong>
              .
            </p>

            <div className="mt-6 rounded-2xl border border-stone-line bg-white p-6">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <img
                  src={bosseLogo}
                loading="lazy"
                decoding="async"
                  alt="Bosse Heating & Air Conditioning LLC"
                  className="h-auto w-[190px] shrink-0"
                />
                <a
                  href="https://www.bosseheating.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-stone-line bg-ivory px-4 py-2.5 text-sm font-semibold text-forest transition-colors hover:border-forest/40 hover:bg-forest-soft"
                >
                  Visit BosseHeating.com
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                Bosse is an independently owned service company that is{' '}
                <strong className="font-medium text-ink">
                  unaffiliated with Quality Oil Co.
                </strong>{' '}
                Their highly skilled, licensed service technicians bring years of experience
                to keep your home comfortable year-round.
              </p>

              <ul className="mt-5 grid gap-3 border-t border-stone-line pt-4 text-sm sm:grid-cols-3">
                <li className="flex items-center gap-2 font-medium text-ink">
                  <Wrench className="h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                  Routine Maintenance
                </li>
                <li className="flex items-center gap-2 font-medium text-ink">
                  <Flame className="h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                  Installations
                </li>
                <li className="flex items-center gap-2 font-medium text-ink">
                  <Clock className="h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                  24-Hr Emergency Service
                </li>
              </ul>
            </div>
          </div>

          {/* Real Quality Oil depot truck photo */}
          <div className="mx-auto w-full max-w-[390px] lg:col-span-5 lg:mx-0 lg:ml-auto">
            <figure className="overflow-hidden rounded-2xl border border-stone-line bg-white p-2 shadow-sm">
              <img
                src={depotTruckImg}
                loading="lazy"
                decoding="async"
                alt="Quality Oil tanker truck parked beside a heating oil storage terminal"
                className="aspect-[7/5] w-full rounded-xl object-cover"
              />
              <figcaption className="px-2 pb-1 pt-2.5 text-xs text-ink-muted">
                Dependable #2 home heating oil supply, delivered by our own local fleet.
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
