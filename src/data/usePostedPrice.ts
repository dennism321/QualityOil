import { useEffect, useState } from 'react';
import { PRICING } from './siteData';

/**
 * Loads today's posted price from /price.json. That file is kept in step with the
 * price the owner posts on the original qualityoil.net home page by
 * scripts/sync-price.mjs (run hourly by .github/workflows/sync-price.yml). Falls back to PRICING.postedPerGallon if
 * the file is missing, unreadable, or holds an implausible value.
 */
export interface PostedPrice {
  perGallon: number;
  updated?: string; // YYYY-MM-DD as typed in price.json
  fromFile: boolean;
}

const MIN_SANE = 1;
const MAX_SANE = 10;

let cached: Promise<PostedPrice> | null = null;

function loadPrice(): Promise<PostedPrice> {
  const fallback: PostedPrice = { perGallon: PRICING.postedPerGallon, fromFile: false };
  if (!cached) {
    cached = fetch(`${import.meta.env.BASE_URL}price.json`, { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((data: unknown): PostedPrice => {
        const d = data as { pricePerGallon?: unknown; updated?: unknown };
        const p = Number(d.pricePerGallon);
        if (!Number.isFinite(p) || p < MIN_SANE || p > MAX_SANE) return fallback;
        const updated =
          typeof d.updated === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d.updated)
            ? d.updated
            : undefined;
        return { perGallon: Math.round(p * 100) / 100, updated, fromFile: true };
      })
      .catch(() => fallback);
  }
  return cached;
}

export function usePostedPrice(): PostedPrice {
  const [price, setPrice] = useState<PostedPrice>({
    perGallon: PRICING.postedPerGallon,
    fromFile: false,
  });
  useEffect(() => {
    let alive = true;
    loadPrice().then((p) => alive && setPrice(p));
    return () => {
      alive = false;
    };
  }, []);
  return price;
}

/** "2026-12-14" -> "Dec 14" (no timezone shift). */
export function formatUpdated(iso?: string): string | undefined {
  if (!iso) return undefined;
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}
