#!/usr/bin/env node
/**
 * Copies today's posted price from the original Quality Oil site into public/price.json.
 *
 * The original site (http://www.qualityoil.net/, classic ASP) prints the price on the
 * server, straight into the home page HTML: an h2 heading holding the price (e.g. "$3.78")
 * right after the "Today's Oil Price" title image (images/title_oil_price2.jpg).
 *
 * The owner keeps changing the price the way they do today. This script reads it from
 * that page so the new site always shows the same number.
 *
 * Usage:
 *   node scripts/sync-price.mjs                 # fetch the live home page
 *   node scripts/sync-price.mjs --file page.html # parse a saved copy (for testing)
 *
 * Writes public/price.json only when the price changed. Never writes a value it
 * can't read or that falls outside $1.00–$10.00; the site keeps its current file.
 * Prints "changed=true|false" for the GitHub workflow.
 */
import { readFile, writeFile } from 'node:fs/promises';
import { appendFileSync } from 'node:fs';

const SOURCE_URL = process.env.PRICE_SOURCE_URL || 'http://www.qualityoil.net/';
const PRICE_FILE = new URL('../public/price.json', import.meta.url);
const MIN_SANE = 1;
const MAX_SANE = 10;

function output(key, value) {
  console.log(`${key}=${value}`);
  if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `${key}=${value}\n`);
}

function warn(msg) {
  // Shows as a yellow annotation in GitHub Actions without failing the run.
  console.log(process.env.GITHUB_ACTIONS ? `::warning::${msg}` : `WARNING: ${msg}`);
}

/** Finds the price that follows the "oil price" title image on the home page. */
export function parsePrice(html) {
  const anchor = html.search(/title_oil_price/i);
  if (anchor === -1) return null;
  const m = html.slice(anchor, anchor + 600).match(/\bh2\b[^>]*>\s*\$\s*(\d+(?:\.\d{1,3})?)(?![\d.])/i);
  if (!m) return null;
  const price = Math.round(Number(m[1]) * 100) / 100;
  return Number.isFinite(price) && price >= MIN_SANE && price <= MAX_SANE ? price : null;
}

/** Today's date in Connecticut, YYYY-MM-DD. */
function todayInCT() {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York' }).format(new Date());
}

async function getHtml() {
  const i = process.argv.indexOf('--file');
  if (i !== -1) return readFile(process.argv[i + 1], 'utf8');
  const res = await fetch(SOURCE_URL, {
    headers: { 'User-Agent': 'QualityOil-site-price-sync' },
    signal: AbortSignal.timeout(30_000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} from ${SOURCE_URL}`);
  return res.text();
}

async function main() {
  let html;
  try {
    html = await getHtml();
  } catch (err) {
    warn(`Could not load ${SOURCE_URL} (${err.message}). Keeping the current price.json.`);
    output('changed', 'false');
    return;
  }

  const price = parsePrice(html);
  if (price === null) {
    warn(`No usable price found on ${SOURCE_URL}. The page layout may have changed. Keeping the current price.json.`);
    output('changed', 'false');
    return;
  }

  let current = null;
  try {
    current = JSON.parse(await readFile(PRICE_FILE, 'utf8'));
  } catch {
    /* missing or broken file: rewrite it */
  }

  output('price', price.toFixed(2));
  if (current && Number(current.pricePerGallon) === price) {
    console.log(`Price unchanged at $${price.toFixed(2)}.`);
    output('changed', 'false');
    return;
  }

  const next = { pricePerGallon: Number(price.toFixed(2)), updated: todayInCT() };
  await writeFile(PRICE_FILE, JSON.stringify(next, null, 2) + '\n');
  console.log(`Price updated: ${current?.pricePerGallon ?? 'none'} -> ${price.toFixed(2)}`);
  output('changed', 'true');
}

main();
