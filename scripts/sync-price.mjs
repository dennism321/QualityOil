#!/usr/bin/env node
/**
 * Copies today's posted price into public/price.json, from one of two sources:
 *
 * 1. A Google Sheet (used whenever PRICE_SHEET_CSV_URL is set). The owner types the
 *    price into cell B2 of a Sheet that is published to the web as CSV
 *    (File > Share > Publish to web > Comma-separated values). The URL looks like
 *    https://docs.google.com/spreadsheets/d/e/<id>/pub?gid=0&single=true&output=csv
 *    and is stored as the repository variable PRICE_SHEET_CSV_URL.
 *    When the Sheet is set, it is the ONLY source: if it can't be read, the site keeps
 *    its current price rather than switching back to the old site's number.
 *
 * 2. The original site, used only while no Sheet is set. The original site (http://www.qualityoil.net/, classic ASP) prints the price on the
 * server, straight into the home page HTML: an h2 heading holding the price (e.g. "$3.78")
 * right after the "Today's Oil Price" title image (images/title_oil_price2.jpg).
 *
 * The owner keeps changing the price the way they do today. This script reads it from
 * that page so the new site always shows the same number.
 *
 * Usage:
 *   node scripts/sync-price.mjs                    # fetch the live source
 *   node scripts/sync-price.mjs --file page.html   # parse a saved home page (testing)
 *   node scripts/sync-price.mjs --sheet-file x.csv # parse a saved Sheet export (testing)
 *
 * Writes public/price.json only when the price changed. Never writes a value it
 * can't read or that falls outside $1.00–$10.00; the site keeps its current file.
 * Prints "changed=true|false" for the GitHub workflow.
 */
import { readFile, writeFile } from 'node:fs/promises';
import { appendFileSync } from 'node:fs';

const SOURCE_URL = process.env.PRICE_SOURCE_URL || 'http://www.qualityoil.net/';
const SHEET_URL = (process.env.PRICE_SHEET_CSV_URL || '').trim();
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

/** Splits one CSV line into cells (handles quoted cells such as "$3.78"). */
function csvCells(line) {
  const cells = [];
  let cur = '';
  let quoted = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (quoted) {
      if (c === '"' && line[i + 1] === '"') { cur += '"'; i++; }
      else if (c === '"') quoted = false;
      else cur += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') { cells.push(cur); cur = ''; }
    else cur += c;
  }
  cells.push(cur);
  return cells.map((x) => x.trim());
}

/** Reads a price cell such as "3.78", "$3.78" or "$ 3.789". Returns null if it isn't one. */
function priceFromCell(text) {
  const m = String(text).match(/^\$?\s*(\d+(?:\.\d{1,3})?)$/);
  if (!m) return null;
  const price = Math.round(Number(m[1]) * 100) / 100;
  return Number.isFinite(price) && price >= MIN_SANE && price <= MAX_SANE ? price : null;
}

/**
 * Finds the price in the published Sheet. The template has the label
 * "Price per gallon" in A2 and the price in B2. To be forgiving, it takes the
 * cell to the right of (or below) the first label that mentions "price";
 * failing that, B2.
 */
export function parseSheetPrice(csv) {
  const rows = csv.replace(/^\uFEFF/, '').split(/\r?\n/).map(csvCells);
  for (let r = 0; r < rows.length; r++) {
    for (let c = 0; c < rows[r].length; c++) {
      if (!/price/i.test(rows[r][c])) continue;
      const right = priceFromCell(rows[r][c + 1] ?? '');
      if (right !== null) return right;
      const below = priceFromCell(rows[r + 1]?.[c] ?? '');
      if (below !== null) return below;
    }
  }
  return priceFromCell(rows[1]?.[1] ?? '');
}

/** Today's date in Connecticut, YYYY-MM-DD. */
function todayInCT() {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York' }).format(new Date());
}

function argFile(flag) {
  const i = process.argv.indexOf(flag);
  return i === -1 ? null : process.argv[i + 1];
}

/** Only accept a Google Sheets address, so a mistyped variable can't point anywhere else. */
function checkSheetUrl(url) {
  let u;
  try {
    u = new URL(url);
  } catch {
    throw new Error('PRICE_SHEET_CSV_URL is not a valid web address');
  }
  if (u.protocol !== 'https:' || u.hostname !== 'docs.google.com' || !u.pathname.startsWith('/spreadsheets/')) {
    throw new Error('PRICE_SHEET_CSV_URL must start with https://docs.google.com/spreadsheets/');
  }
  return u;
}

async function getText(url) {
  const res = await fetch(url, {
    headers: { 'User-Agent': 'QualityOil-site-price-sync' },
    signal: AbortSignal.timeout(30_000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.text();
}

/** Returns { price, source } or { price: null, source, why }. */
async function readPrice() {
  const sheetFile = argFile('--sheet-file');
  const htmlFile = argFile('--file');
  if (sheetFile || (!htmlFile && SHEET_URL)) {
    const source = 'Google Sheet';
    let csv;
    try {
      csv = sheetFile ? await readFile(sheetFile, 'utf8') : await getText(checkSheetUrl(SHEET_URL));
    } catch (err) {
      return { price: null, source, why: `Could not load the price Sheet (${err.message}).` };
    }
    if (/^\s*<(!doctype|html)/i.test(csv)) {
      return {
        price: null,
        source,
        why: 'The Sheet address returned a web page, not CSV. Publish it to the web as "Comma-separated values (.csv)".',
      };
    }
    const price = parseSheetPrice(csv);
    return price === null
      ? { price, source, why: 'No price between $1 and $10 in the Sheet (cell B2). It may be blank or mistyped.' }
      : { price, source };
  }

  const source = 'qualityoil.net';
  let html;
  try {
    html = htmlFile ? await readFile(htmlFile, 'utf8') : await getText(SOURCE_URL);
  } catch (err) {
    return { price: null, source, why: `Could not load ${SOURCE_URL} (${err.message}).` };
  }
  const price = parsePrice(html);
  return price === null
    ? { price, source, why: `No usable price found on ${SOURCE_URL}. The page layout may have changed.` }
    : { price, source };
}

async function main() {
  const { price, source, why } = await readPrice();
  output('source', source);
  if (price === null) {
    warn(`${why} Keeping the current price.json.`);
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
    console.log(`Price unchanged at $${price.toFixed(2)} (${source}).`);
    output('changed', 'false');
    return;
  }

  const next = { pricePerGallon: Number(price.toFixed(2)), updated: todayInCT() };
  await writeFile(PRICE_FILE, JSON.stringify(next, null, 2) + '\n');
  console.log(`Price updated from ${source}: ${current?.pricePerGallon ?? 'none'} -> ${price.toFixed(2)}`);
  output('changed', 'true');
}

main();
