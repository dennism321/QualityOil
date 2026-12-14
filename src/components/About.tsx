import officeTruckImg from '../assets/qualityoil/quality_004.jpg';
import fleetImg from '../assets/qualityoil/quality_002.jpg';
import { COMPANY } from '../data/siteData';

export function About() {
  return (
    <section id="about" className="border-b border-stone-line bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Story */}
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">
              Our Story
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              About Quality Oil Co.
            </h2>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-ink-muted">
              <p>
                {COMPANY.name} was founded in {COMPANY.founded} by{' '}
                <strong className="font-semibold text-ink">{COMPANY.founder}</strong>. As a
                lifelong resident of Southington, he noticed a need for a dependable discount
                oil company right in the community where he grew up.
              </p>
              <p>
                In the spring of 2007, he bought a used 1991 Chevy oil truck and shortly
                after began taking orders for oil deliveries on his cell phone, using the
                kitchen table in his home as an office.
              </p>
              <p>
                Within a few short years, the company grew to several employees and moved to
                our current location at{' '}
                <strong className="font-semibold text-ink">{COMPANY.fullAddress}</strong>.
                Today, Quality Oil Co. still prides itself on delivering exceptionally low
                oil pricing to Southington and surrounding towns through efficient delivery
                routing and low overhead.
              </p>
            </div>

            {/* Grounded factual highlights */}
            <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-stone-line pt-6">
              <div>
                <dt className="text-xs font-medium uppercase tracking-wider text-ink-muted">
                  Founded
                </dt>
                <dd className="mt-1 font-serif text-2xl font-bold text-forest tabular-nums sm:text-3xl">
                  2007
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-wider text-ink-muted">
                  Ownership
                </dt>
                <dd className="mt-1 font-serif text-2xl font-bold text-forest sm:text-3xl">
                  Local
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-wider text-ink-muted">
                  Home Base
                </dt>
                <dd className="mt-1 font-serif text-lg font-bold leading-tight text-forest sm:text-xl">
                  Plantsville, CT
                </dd>
              </div>
            </dl>
          </div>

          {/* Authentic photo stack — kept near native resolution so both remain crisp */}
          <div className="mx-auto flex w-full max-w-[380px] flex-col gap-4 lg:col-span-5 lg:mx-0 lg:ml-auto">
            <figure className="overflow-hidden rounded-2xl border border-stone-line bg-ivory p-2 shadow-sm">
              <img
                src={officeTruckImg}
                loading="lazy"
                decoding="async"
                alt="Quality Oil delivery truck parked in front of the classic white Quality Oil storefront in Plantsville, CT"
                className="aspect-[4/3] w-full rounded-xl object-cover"
              />
              <figcaption className="px-2 pb-1 pt-2 text-xs text-ink-muted">
                Our classic Plantsville storefront and delivery truck.
              </figcaption>
            </figure>

            <figure className="overflow-hidden rounded-2xl border border-stone-line bg-ivory p-2 shadow-sm">
              <img
                src={fleetImg}
                loading="lazy"
                decoding="async"
                alt="Three dark green Quality Oil heating oil delivery trucks lined up"
                className="aspect-[16/9] w-full rounded-xl object-cover"
              />
              <figcaption className="px-2 pb-1 pt-2 text-xs text-ink-muted">
                Our local fleet serving Southington and neighboring towns.
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
