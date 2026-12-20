import { useEffect, useState } from 'react';
import { PRICING } from './siteData';

/**
 * Loads today's posted price.
 *
 * 1. The owner's Google Sheet, read straight from the visitor's browser, so a change
 *    in the Sheet shows on the site within a few minutes (Google refreshes the
 *    published copy on its own schedule) with no rebuild. Its "Publish to web" CSV
 *    address is baked in at build time from VITE_PRICE_SHEET_CSV_URL (the Pages
 *    workflow passes the PRICE_SHEET_CSV_URL repository variable).
 * 2. /price.json, which the "Sync price" workflow copies from the same Sheet every
 *    15 minutes. Used when the Sheet can't be reached, is slow, or holds a bad value.
 * 3. PRICING.postedPerGallon, if neither gives a price between $1 and $10.
 */
export interface PostedPrice {
  perGallon: number;
  updated?: string; // YYYY-MM-DD from price.json, when it matches the price shown
  fromFile: boolean; // true when the price came from the Sheet or price.json
}

const MIN_SANE = 1;
const MAX_SANE = 10;
const SHEET_TIMEOUT_MS = 4000;
const SHEET_URL = (import.meta.env.VITE_PRICE_SHEET_CSV_URL as string | undefined)?.trim() || '';

function sane(p: number): number | null {
  return Number.isFinite(p) && p >= MIN_SANE && p <= MAX_SANE ? Math.round(p * 100) / 100 : null;
}

function priceFromCell(text: string | undefined): number | null {
  const m = String(text ?? '').trim().match(/^\$?\s*(\d+(?:\.\d{1,3})?)$/);
  return m ? sane(Number(m[1])) : null;
}

function csvCells(line: string): string[] {
  const cells: string[] = [];
  let cur = '';
  let quoted = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (quoted) {
      if (c === '"' && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else if (c === '"') quoted = false;
      else cur += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') {
      cells.push(cur);
      cur = '';
    } else cur += c;
  }
  cells.push(cur);
  return cells;
}

/** Same rule as scripts/sync-price.mjs: the cell right of (or below) a "price" label, else B2. */
export function parseSheetPrice(csv: string): number | null {
  if (/^\s*</.test(csv)) return null; // an HTML page (sign-in or error), not CSV
  const rows = csv.replace(/^\uFEFF/, '').split(/\r?\n/).map(csvCells);
  for (let r = 0; r < rows.length; r++) {
    for (let c = 0; c < rows[r].length; c++) {
      if (!/price/i.test(rows[r][c])) continue;
      const right = priceFromCell(rows[r][c + 1]);
      if (right !== null) return right;
      const below = priceFromCell(rows[r + 1]?.[c]);
      if (below !== null) return below;
    }
  }
  return priceFromCell(rows[1]?.[1]);
}

async function fromSheet(): Promise<number | null> {
  if (!SHEET_URL.startsWith('https://docs.google.com/spreadsheets/')) return null;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), SHEET_TIMEOUT_MS);
  try {
    const r = await fetch(SHEET_URL, { cache: 'no-store', credentials: 'omit', signal: ctrl.signal });
    return r.ok ? parseSheetPrice(await r.text()) : null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function fromFile(): Promise<{ price: number; updated?: string } | null> {
  try {
    const r = await fetch(`${import.meta.env.BASE_URL}price.json`, { cache: 'no-store' });
    if (!r.ok) return null;
    const d = (await r.json()) as { pricePerGallon?: unknown; updated?: unknown };
    const price = sane(Number(d.pricePerGallon));
    if (price === null) return null;
    const updated =
      typeof d.updated === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d.updated) ? d.updated : undefined;
    return { price, updated };
  } catch {
    return null;
  }
}

const FALLBACK: PostedPrice = { perGallon: PRICING.postedPerGallon, fromFile: false };

let current: PostedPrice = FALLBACK;
let started = false;
const listeners = new Set<(p: PostedPrice) => void>();

function publish(p: PostedPrice) {
  current = p;
  listeners.forEach((fn) => fn(p));
}

/** Shows price.json as soon as it arrives, then the Sheet's price when (if) it answers. */
function startLoading() {
  if (started) return;
  started = true;
  const file = fromFile();
  let sheetWon = false;
  file.then((f) => {
    if (f && !sheetWon) publish({ perGallon: f.price, updated: f.updated, fromFile: true });
  });
  fromSheet().then(async (sheet) => {
    if (sheet === null) return;
    sheetWon = true;
    const f = await file;
    // price.json's date only applies if it already holds this price.
    publish({ perGallon: sheet, updated: f?.price === sheet ? f.updated : undefined, fromFile: true });
  });
}

export function usePostedPrice(): PostedPrice {
  const [price, setPrice] = useState<PostedPrice>(current);
  useEffect(() => {
    listeners.add(setPrice);
    setPrice(current);
    startLoading();
    return () => {
      listeners.delete(setPrice);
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
