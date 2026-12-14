import { useMemo, useState } from 'react';
import { CalendarClock, CheckCircle2, Info, MapPin, Phone, Search, Truck } from 'lucide-react';
import { COMPANY, TOWNS, type TownInfo } from '../data/siteData';

function lookupTown(raw: string): { match: TownInfo | null; queried: boolean } {
  const q = raw.trim().toLowerCase();
  if (!q) return { match: null, queried: false };

  // Direct ZIP match
  const zipMatch = TOWNS.find((t) => t.zips.some((z) => z === q));
  if (zipMatch) return { match: zipMatch, queried: true };

  // Alias exact or prefix match
  const exact = TOWNS.find((t) => t.aliases.some((a) => a === q));
  if (exact) return { match: exact, queried: true };

  const partial = TOWNS.find((t) =>
    t.aliases.some((a) => a.includes(q) || q.includes(a)),
  );
  if (partial && q.length >= 3) return { match: partial, queried: true };

  return { match: null, queried: true };
}

export function TownsServed() {
  const [selectedId, setSelectedId] = useState<string>('southington');
  const [query, setQuery] = useState<string>('');

  const primaryTowns = useMemo(() => TOWNS.filter((t) => t.tier === 'primary'), []);
  const extendedTowns = useMemo(() => TOWNS.filter((t) => t.tier === 'extended'), []);

  const searchResult = useMemo(() => lookupTown(query), [query]);
  const activeTown = useMemo(() => {
    if (searchResult.queried && searchResult.match) return searchResult.match;
    return TOWNS.find((t) => t.id === selectedId) ?? TOWNS[0];
  }, [searchResult, selectedId]);

  const isSelected = (id: string) => activeTown.id === id && (!searchResult.queried || Boolean(searchResult.match));

  return (
    <section id="towns" className="border-b border-stone-line bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">
            Delivery Area
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Towns We Serve
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-muted">
            Our delivery routes are focused right around Southington to keep service dependable
            and heating oil prices low. Choose your town below to see which delivery options
            are available at your home.
          </p>
        </div>

        {/* Two clear tier cards */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {/* Primary Delivery Area */}
          <div className="flex flex-col rounded-2xl border-2 border-forest/25 bg-forest-soft/45 p-6 sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-forest px-3 py-1 text-xs font-semibold text-white">
                <Truck className="h-3.5 w-3.5 text-brass-light" aria-hidden="true" />
                Auto Delivery &amp; Next-Day Service
              </div>
              <span className="text-xs font-medium text-forest">Primary Area</span>
            </div>

            <h3 className="mt-4 text-2xl font-semibold text-ink">
              Southington &amp; Plainville
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Full local service, including Automatic Delivery, Call-In (C.O.D.) orders, and
              next-day delivery.
            </p>

            <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
              {primaryTowns.map((town) => (
                <li key={town.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setQuery('');
                      setSelectedId(town.id);
                    }}
                    className={`flex w-full items-start gap-2.5 rounded-xl border px-3.5 py-3 text-left transition-colors ${
                      isSelected(town.id)
                        ? 'border-forest bg-white shadow-xs'
                        : 'border-forest/15 bg-white/75 hover:border-forest/40 hover:bg-white'
                    }`}
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-forest"
                      aria-hidden="true"
                    />
                    <span>
                      <span className="block text-sm font-semibold text-ink">
                        {town.displayName}
                      </span>
                      {town.villages && (
                        <span className="mt-0.5 block text-xs text-ink-muted">
                          {town.villages}
                        </span>
                      )}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Extended Delivery Area */}
          <div className="flex flex-col rounded-2xl border border-brass/50 bg-brass-soft/55 p-6 sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-brass-ink px-3 py-1 text-xs font-semibold text-white">
                <CalendarClock className="h-3.5 w-3.5 text-brass-light" aria-hidden="true" />
                Automatic Delivery Only
              </div>
              <span className="text-xs font-medium text-brass-ink">Extended Area</span>
            </div>

            <h3 className="mt-4 text-2xl font-semibold text-ink">
              Scheduled Delivery for Registered Customers
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Registered Automatic Delivery customers receive scheduled deliveries based on
              usage and weather. <strong className="font-medium text-ink">Call-in orders are not offered</strong> in
              our extended delivery area.
            </p>

            <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
              {extendedTowns.map((town) => (
                <li key={town.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setQuery('');
                      setSelectedId(town.id);
                    }}
                    className={`flex w-full items-start gap-2.5 rounded-xl border px-3.5 py-3 text-left transition-colors ${
                      isSelected(town.id)
                        ? 'border-brass-ink bg-white shadow-xs'
                        : 'border-brass/30 bg-white/75 hover:border-brass-ink/50 hover:bg-white'
                    }`}
                  >
                    <CalendarClock
                      className="mt-0.5 h-4 w-4 shrink-0 text-brass-ink"
                      aria-hidden="true"
                    />
                    <span>
                      <span className="block text-sm font-semibold text-ink">
                        {town.displayName}
                      </span>
                      {town.partial && (
                        <span className="mt-0.5 block text-xs text-ink-muted">
                          Call to confirm your street
                        </span>
                      )}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Interactive Town/ZIP Lookup + Schematic Service Area Map */}
        <div className="mt-8 grid items-center gap-8 rounded-2xl border border-stone-line bg-ivory p-6 sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <label
              htmlFor="town-lookup"
              className="block text-sm font-semibold text-ink"
            >
              Check your town or ZIP code
            </label>
            <p className="mt-1 text-xs text-ink-muted">
              Try &ldquo;Southington&rdquo;, &ldquo;Plantsville&rdquo;, &ldquo;06062&rdquo;, &ldquo;Cheshire&rdquo;, or &ldquo;06712&rdquo;.
            </p>
            <div className="relative mt-3">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
                aria-hidden="true"
              />
              <input
                id="town-lookup"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Enter town name or ZIP code..."
                className="w-full rounded-lg border border-stone-line bg-white py-2.5 pl-10 pr-4 text-sm text-ink placeholder:text-ink-muted/70 focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/20"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-ink-muted hover:text-ink"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Result card */}
            {searchResult.queried && !searchResult.match ? (
              <div className="mt-4 rounded-xl border border-stone-line bg-white p-4">
                <div className="flex items-start gap-3">
                  <Info className="mt-0.5 h-5 w-5 shrink-0 text-ink-muted" aria-hidden="true" />
                  <div className="text-sm">
                    <p className="font-semibold text-ink">
                      &ldquo;{query.trim()}&rdquo; is outside our listed delivery area
                    </p>
                    <p className="mt-1 text-ink-muted">
                      We currently serve Southington and Plainville (auto &amp; next-day), plus
                      Cheshire, Prospect, parts of Wolcott, and parts of southern Meriden
                      (auto delivery only). Questions about a border street? Call us at{' '}
                      <a
                        href={COMPANY.phoneHref}
                        className="font-semibold text-forest underline underline-offset-2"
                      >
                        {COMPANY.phoneDisplay}
                      </a>
                      .
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div
                className={`mt-4 rounded-xl border p-4 transition-colors ${
                  activeTown.tier === 'primary'
                    ? 'border-forest/30 bg-white'
                    : 'border-brass/50 bg-white'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <MapPin
                      className={`h-4 w-4 ${
                        activeTown.tier === 'primary' ? 'text-forest' : 'text-brass-ink'
                      }`}
                      aria-hidden="true"
                    />
                    <span className="font-serif text-lg font-semibold text-ink">
                      {activeTown.displayName}
                    </span>
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      activeTown.tier === 'primary'
                        ? 'bg-forest-soft text-forest'
                        : 'bg-brass-soft text-brass-ink'
                    }`}
                  >
                    {activeTown.tier === 'primary'
                      ? 'Auto Delivery & Next-Day'
                      : 'Auto Delivery Only'}
                  </span>
                </div>
                {activeTown.villages && (
                  <p className="mt-1 text-xs font-medium text-forest">{activeTown.villages}</p>
                )}
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {activeTown.note}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-3 text-xs">
                  <span className="text-ink-muted">
                    ZIPs: <span className="font-medium text-ink tabular-nums">{activeTown.zips.join(', ')}</span>
                  </span>
                  <a
                    href={COMPANY.phoneHref}
                    className="inline-flex items-center gap-1 font-semibold text-forest hover:underline"
                  >
                    <Phone className="h-3 w-3" aria-hidden="true" />
                    {COMPANY.phoneDisplay}
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Clean schematic map of central CT service area */}
          <div className="lg:col-span-6">
            <div className="mx-auto max-w-md">
              <svg
                viewBox="0 0 420 310"
                role="img"
                aria-label="Schematic map of Quality Oil delivery towns: Plainville north of Southington, parts of Wolcott west, parts of southern Meriden east, Cheshire south, and Prospect southwest."
                className="h-auto w-full select-none"
              >
                <defs>
                  <pattern
                    id="partialHatch"
                    width="8"
                    height="8"
                    patternUnits="userSpaceOnUse"
                    patternTransform="rotate(45)"
                  >
                    <rect width="8" height="8" fill="#F2E7BE" />
                    <line x1="0" y1="0" x2="0" y2="8" stroke="#C9A83B" strokeWidth="2.5" />
                  </pattern>
                  <pattern
                    id="partialHatchActive"
                    width="8"
                    height="8"
                    patternUnits="userSpaceOnUse"
                    patternTransform="rotate(45)"
                  >
                    <rect width="8" height="8" fill="#EBD894" />
                    <line x1="0" y1="0" x2="0" y2="8" stroke="#8C6D0D" strokeWidth="2.5" />
                  </pattern>
                </defs>

                {/* Subtle surrounding context frame */}
                <rect
                  x="6"
                  y="6"
                  width="408"
                  height="298"
                  rx="16"
                  fill="#F6F3EB"
                  stroke="#E2DCCE"
                />

                {/* Compass */}
                <g transform="translate(384, 32)" fill="#6B726D" fontSize="9" fontWeight="600">
                  <text x="0" y="-8" textAnchor="middle">N</text>
                  <polygon points="0,-4 4,6 0,3 -4,6" fill="#134E22" />
                </g>

                {/* Plainville (North of Southington) — Primary */}
                <g
                  role="button"
                  tabIndex={0}
                  aria-label="Plainville — Auto Delivery and Next-Day Service"
                  onClick={() => {
                    setQuery('');
                    setSelectedId('plainville');
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setQuery('');
                      setSelectedId('plainville');
                    }
                  }}
                  className="cursor-pointer transition-opacity hover:opacity-95 focus:outline-none"
                >
                  <path
                    d="M168 34 L254 34 L254 90 L168 90 Z"
                    fill={isSelected('plainville') ? '#134E22' : '#2C753D'}
                    stroke="#FFFFFF"
                    strokeWidth={isSelected('plainville') ? '3' : '2'}
                  />
                  <text
                    x="211"
                    y="61"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="12"
                    fontWeight="700"
                  >
                    Plainville
                  </text>
                  <text
                    x="211"
                    y="75"
                    textAnchor="middle"
                    fill="#DFC766"
                    fontSize="9"
                    fontWeight="600"
                  >
                    Next-Day &amp; Auto
                  </text>
                </g>

                {/* Wolcott (West of Southington) — Extended, partial */}
                <g
                  role="button"
                  tabIndex={0}
                  aria-label="Parts of Wolcott — Automatic Delivery only"
                  onClick={() => {
                    setQuery('');
                    setSelectedId('wolcott');
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setQuery('');
                      setSelectedId('wolcott');
                    }
                  }}
                  className="cursor-pointer focus:outline-none"
                >
                  {/* Unserved western slice */}
                  <path
                    d="M40 86 L86 86 L86 178 L40 178 Z"
                    fill="#EAE5D8"
                    stroke="#D4CCB8"
                    strokeWidth="1.5"
                    strokeDasharray="4 3"
                  />
                  {/* Served eastern portion bordering Southington */}
                  <path
                    d="M86 86 L152 90 L152 184 L86 178 Z"
                    fill={isSelected('wolcott') ? 'url(#partialHatchActive)' : 'url(#partialHatch)'}
                    stroke={isSelected('wolcott') ? '#6E5509' : '#FFFFFF'}
                    strokeWidth={isSelected('wolcott') ? '2.5' : '2'}
                  />
                  <rect
                    x="88"
                    y="116"
                    width="62"
                    height="34"
                    rx="5"
                    fill="#FAF6E6"
                    fillOpacity="0.92"
                  />
                  <text
                    x="119"
                    y="130"
                    textAnchor="middle"
                    fill="#3D3108"
                    fontSize="9.5"
                    fontWeight="700"
                  >
                    Parts of
                  </text>
                  <text
                    x="119"
                    y="143"
                    textAnchor="middle"
                    fill="#3D3108"
                    fontSize="11"
                    fontWeight="700"
                  >
                    Wolcott
                  </text>
                </g>

                {/* Southington (Center) — Primary */}
                <g
                  role="button"
                  tabIndex={0}
                  aria-label="Southington — Auto Delivery and Next-Day Service"
                  onClick={() => {
                    setQuery('');
                    setSelectedId('southington');
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setQuery('');
                      setSelectedId('southington');
                    }
                  }}
                  className="cursor-pointer focus:outline-none"
                >
                  <path
                    d="M152 90 L268 90 L268 188 L152 184 Z"
                    fill={isSelected('southington') ? '#0E3B19' : '#1B612B'}
                    stroke="#FFFFFF"
                    strokeWidth={isSelected('southington') ? '3' : '2'}
                  />
                  <text
                    x="210"
                    y="128"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="13.5"
                    fontWeight="700"
                  >
                    Southington
                  </text>
                  <text
                    x="210"
                    y="143"
                    textAnchor="middle"
                    fill="#DFC766"
                    fontSize="9"
                    fontWeight="600"
                  >
                    Next-Day &amp; Auto
                  </text>
                  {/* Office pin at Plantsville */}
                  <circle cx="179" cy="164" r="4.5" fill="#DFC766" stroke="#0E3B19" strokeWidth="1.5" />
                  <text
                    x="188"
                    y="167"
                    fill="#FFFFFF"
                    fontSize="8.5"
                    fontWeight="600"
                  >
                    Plantsville HQ
                  </text>
                </g>

                {/* Meriden (East of Southington) — Extended, southern portion only */}
                <g
                  role="button"
                  tabIndex={0}
                  aria-label="Parts of Southern Meriden — Automatic Delivery only"
                  onClick={() => {
                    setQuery('');
                    setSelectedId('meriden');
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setQuery('');
                      setSelectedId('meriden');
                    }
                  }}
                  className="cursor-pointer focus:outline-none"
                >
                  {/* Unserved northern portion */}
                  <path
                    d="M268 110 L378 110 L378 154 L268 154 Z"
                    fill="#EAE5D8"
                    stroke="#D4CCB8"
                    strokeWidth="1.5"
                    strokeDasharray="4 3"
                  />
                  {/* Served southern portion */}
                  <path
                    d="M268 154 L378 154 L378 206 L268 200 Z"
                    fill={isSelected('meriden') ? 'url(#partialHatchActive)' : 'url(#partialHatch)'}
                    stroke={isSelected('meriden') ? '#6E5509' : '#FFFFFF'}
                    strokeWidth={isSelected('meriden') ? '2.5' : '2'}
                  />
                  <text
                    x="323"
                    y="136"
                    textAnchor="middle"
                    fill="#7C776B"
                    fontSize="9.5"
                  >
                    Meriden
                  </text>
                  <rect
                    x="275"
                    y="162"
                    width="96"
                    height="33"
                    rx="5"
                    fill="#FAF6E6"
                    fillOpacity="0.92"
                  />
                  <text
                    x="323"
                    y="175"
                    textAnchor="middle"
                    fill="#3D3108"
                    fontSize="9"
                    fontWeight="700"
                  >
                    Parts of
                  </text>
                  <text
                    x="323"
                    y="188"
                    textAnchor="middle"
                    fill="#3D3108"
                    fontSize="9.5"
                    fontWeight="700"
                  >
                    Southern Meriden
                  </text>
                </g>

                {/* Cheshire (South of Southington) — Extended */}
                <g
                  role="button"
                  tabIndex={0}
                  aria-label="Cheshire — Automatic Delivery only"
                  onClick={() => {
                    setQuery('');
                    setSelectedId('cheshire');
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setQuery('');
                      setSelectedId('cheshire');
                    }
                  }}
                  className="cursor-pointer focus:outline-none"
                >
                  <path
                    d="M152 184 L268 188 L268 272 L152 272 Z"
                    fill={isSelected('cheshire') ? '#D7B64C' : '#E7CF7E'}
                    stroke={isSelected('cheshire') ? '#6E5509' : '#FFFFFF'}
                    strokeWidth={isSelected('cheshire') ? '2.5' : '2'}
                  />
                  <text
                    x="210"
                    y="227"
                    textAnchor="middle"
                    fill="#2F2506"
                    fontSize="12.5"
                    fontWeight="700"
                  >
                    Cheshire
                  </text>
                  <text
                    x="210"
                    y="241"
                    textAnchor="middle"
                    fill="#4F3D08"
                    fontSize="9"
                    fontWeight="600"
                  >
                    Auto Delivery Only
                  </text>
                </g>

                {/* Prospect (West of Cheshire) — Extended */}
                <g
                  role="button"
                  tabIndex={0}
                  aria-label="Prospect — Automatic Delivery only"
                  onClick={() => {
                    setQuery('');
                    setSelectedId('prospect');
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setQuery('');
                      setSelectedId('prospect');
                    }
                  }}
                  className="cursor-pointer focus:outline-none"
                >
                  <path
                    d="M66 208 L152 204 L152 272 L66 272 Z"
                    fill={isSelected('prospect') ? '#D7B64C' : '#E7CF7E'}
                    stroke={isSelected('prospect') ? '#6E5509' : '#FFFFFF'}
                    strokeWidth={isSelected('prospect') ? '2.5' : '2'}
                  />
                  <text
                    x="109"
                    y="237"
                    textAnchor="middle"
                    fill="#2F2506"
                    fontSize="12"
                    fontWeight="700"
                  >
                    Prospect
                  </text>
                  <text
                    x="109"
                    y="251"
                    textAnchor="middle"
                    fill="#4F3D08"
                    fontSize="8.5"
                    fontWeight="600"
                  >
                    Auto Delivery
                  </text>
                </g>
              </svg>

              {/* Map legend */}
              <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[11px] text-ink-muted">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-3 w-3 rounded-xs bg-forest" aria-hidden="true" />
                  Auto &amp; Next-Day
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-3 w-3 rounded-xs bg-[#E7CF7E] ring-1 ring-brass/40" aria-hidden="true" />
                  Auto Delivery Only
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span
                    className="h-3 w-3 rounded-xs ring-1 ring-brass/50"
                    style={{
                      backgroundImage:
                        'repeating-linear-gradient(45deg, #F2E7BE, #F2E7BE 2px, #C9A83B 2px, #C9A83B 4px)',
                    }}
                    aria-hidden="true"
                  />
                  Partial Coverage
                </span>
              </div>
              <p className="mt-1.5 text-center text-[11px] text-ink-muted/80">
                Service area overview (not to scale) · Click any town for details
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
