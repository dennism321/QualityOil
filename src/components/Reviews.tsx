import { ExternalLink, Quote, Star } from 'lucide-react';
import { GOOGLE_REVIEWS_URL, REVIEWS, type Review } from '../data/siteData';

function Stars({ count }: { count: number }) {
  return (
    <div className="flex items-center gap-0.5" role="img" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          aria-hidden="true"
          className={`h-4 w-4 ${i < count ? 'fill-brass text-brass' : 'fill-none text-stone-line'}`}
        />
      ))}
    </div>
  );
}

function ReviewCard({ review, featured = false }: { review: Review; featured?: boolean }) {
  return (
    <figure
      className={`flex h-full flex-col rounded-2xl border border-stone-line bg-white p-6 shadow-sm ${
        featured ? 'lg:p-8' : ''
      }`}
    >
      <Stars count={review.stars} />
      <blockquote
        className={`mt-4 flex-1 leading-relaxed text-ink ${
          featured ? 'text-base sm:text-lg' : 'text-base'
        }`}
      >
        <p>&ldquo;{review.text}&rdquo;</p>
      </blockquote>
      <figcaption className="mt-5 flex items-center justify-between gap-3 border-t border-stone-line pt-4 text-sm">
        <span className="font-semibold text-ink">{review.name}</span>
        <span className="text-xs text-ink-muted">Google review</span>
      </figcaption>
    </figure>
  );
}

export function Reviews() {
  const [featured, ...rest] = REVIEWS;

  return (
    <section id="reviews" className="border-b border-stone-line bg-ivory py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">
              Customer Reviews
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              What Our Neighbors Say
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-muted">
              A few of the reviews our customers have left for us on Google, in their own
              words.
            </p>
          </div>
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-forest px-4 py-2 text-sm font-semibold text-forest transition-colors hover:bg-forest hover:text-white"
          >
            Read all reviews on Google
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          <div className="relative lg:col-span-2 lg:row-span-2">
            <Quote
              aria-hidden="true"
              className="pointer-events-none absolute -left-2 -top-3 h-10 w-10 text-brass-light"
            />
            <ReviewCard review={featured} featured />
          </div>
          {rest.map((review) => (
            <ReviewCard key={review.name} review={review} />
          ))}
        </div>
      </div>
    </section>
  );
}
