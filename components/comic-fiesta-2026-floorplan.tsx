import Image from 'next/image'
import type { CatalogueEntry } from '@/lib/queries'

type BoothSpot = { booth: string; x: number; y: number; width?: number; height?: number }

const spots: BoothSpot[] = []
const add = (booth: string, x: number, y: number, width = 22, height = 22) => spots.push({ booth, x, y, width, height })
const addRow = (prefix: string, numbers: number[], xs: number[], y: number | number[], width = 25, height = 21) => {
  numbers.forEach((number, index) => add(`${prefix}${String(number).padStart(2, '0')}`, xs[index], Array.isArray(y) ? y[index] : y, width, height))
}
const evenRows = [166, 188, 210, 232, 254, 306, 328, 350, 372, 394]
const shortRows = [188, 210, 232, 254, 306, 328, 350, 372, 394]
const addBallroomColumn = (letter: string, leftX: number, rightX: number, rows: number[]) => {
  const capacity = rows.length * 2
  rows.forEach((y, index) => {
    add(`P-${letter}${String(capacity - index).padStart(2, '0')}`, leftX, y, 21, 21)
    add(`P-${letter}${String(index + 1).padStart(2, '0')}`, rightX, y, 21, 21)
  })
}

// Premium Artbooth · Level 3, Grand Ballroom. Each column has its own printed row alignment.
addRow('P-M', [1,2,3,4,5,6,7,8,9,10,11], Array(11).fill(80), [136,158,180,202,224,246,268,290,312,334,356], 21, 21)
addBallroomColumn('L', 138, 159, evenRows)
addBallroomColumn('K', 218, 239, shortRows)
addBallroomColumn('J', 297, 319, evenRows)
addBallroomColumn('H', 377, 398, evenRows)
addBallroomColumn('G', 456, 478, evenRows)
addBallroomColumn('F', 536, 558, evenRows)
addBallroomColumn('E', 615, 637, evenRows)
addBallroomColumn('D', 695, 716, evenRows)
addBallroomColumn('C', 774, 796, shortRows)
addBallroomColumn('B', 854, 876, evenRows)
addRow('P-A', [1,2,3,4,5,6,7,8,9], Array(9).fill(934), [177,199,221,243,265,287,309,331,353], 21, 21)

// Premium Artbooth · Level 3, Hall 7. Booth positions are listed independently for each printed block.
addRow('P-X', [1,2,3,4,5], [1113,1138,1163,1189,1214], 120, 24, 24)
addRow('P-X', [6,7,8,9], [1383,1408,1434,1459], 120, 24, 24)
addRow('P-X', [10,11], [1594,1619], 120, 24, 24)
addRow('P-W', [1,2,3,4,5], [1124,1150,1175,1201,1226], 187)
addRow('P-W', [10,9,8,7,6], [1124,1150,1175,1201,1226], 213)
addRow('P-T', [1,2,3,4,5,6], [1285,1310,1336,1361,1387,1412], 187)
addRow('P-T', [12,11,10,9,8,7], [1285,1310,1336,1361,1387,1412], 213)
addRow('P-Q', [1,2,3,4], [1469,1494,1520,1545], 187)
addRow('P-Q', [8,7,6,5], [1469,1494,1520,1545], 213)
addRow('P-V', [1,2,3,4,5,6], [1099,1124,1150,1175,1201,1226], 279)
addRow('P-V', [12,11,10,9,8,7], [1099,1124,1150,1175,1201,1226], 304)
addRow('P-S', [1,2,3,4,5,6], [1285,1310,1336,1361,1387,1412], 279)
addRow('P-S', [12,11,10,9,8,7], [1285,1310,1336,1361,1387,1412], 304)
addRow('P-P', [1,2,3,4], [1469,1494,1520,1545], 279)
addRow('P-P', [8,7,6,5], [1469,1494,1520,1545], 304)
addRow('P-U', [1,2,3,4,5,6], [1099,1124,1150,1175,1201,1226], 371)
addRow('P-U', [12,11,10,9,8,7], [1099,1124,1150,1175,1201,1226], 396)
addRow('P-R', [1,2,3,4,5,6], [1285,1310,1336,1361,1387,1412], 371)
addRow('P-R', [12,11,10,9,8,7], [1285,1310,1336,1361,1387,1412], 396)
addRow('P-N', [1,2,3,4], [1469,1494,1520,1545], 371)
addRow('P-N', [8,7,6,5], [1469,1494,1520,1545], 396)

// Basic Artbooth · Level 3, Hall 7. These are the actual tile coordinates for each row.
addRow('B-Z', [19,18,17,16,15,14,13,12,11,10,9,8,7,6,5,4,3,2,1], [1850,1880,1952,1982,2012,2042,2072,2102,2131,2191,2221,2250,2280,2340,2370,2400,2430,2459,2489], 130)
const x21a = [1793,1822,1852,1882,1912,1942,1972,2031,2061,2091,2121,2150,2210,2240,2270,2300,2329,2389,2418,2448,2478]
addRow('B-Y', [21,20,19,18,17,16,15,14,13,12,11,10,9,8,7,6,5,4,3,2,1], x21a, 197)
addRow('B-X', [21,20,19,18,17,16,15,14,13,12,11,10,9,8,7,6,5,4,3,2,1], [1793,1822,1852,1882,1912,1942,1971,2031,2061,2091,2121,2150,2210,2239,2270,2299,2329,2388,2418,2448,2478], 225)
addRow('B-W', [21,20,19,18,17,16,15,14,13,12,11,10,9,8,7,6,5,4,3,2,1], [1792,1822,1852,1882,1912,1942,1971,2031,2061,2091,2121,2150,2210,2239,2270,2299,2329,2388,2418,2448,2478], 294)
addRow('B-V', [21,20,19,18,17,16,15,14,13,12,11,10,9,8,7,6,5,4,3,2,1], [1792,1822,1852,1882,1912,1942,1971,2031,2061,2091,2121,2150,2210,2239,2270,2299,2329,2388,2419,2448,2478], 322)
addRow('B-U', [21,20,19,18,17,16,15,14,13,12,11,10,9,8,7,6,5,4,3,2,1], [1792,1822,1852,1882,1912,1942,1971,2031,2061,2091,2121,2150,2210,2239,2270,2299,2329,2388,2419,2448,2478], 391)
addRow('B-T', [21,20,19,18,17,16,15,14,13,12,11,10,9,8,7,6,5,4,3,2,1], [1792,1822,1852,1882,1912,1942,1971,2031,2061,2091,2121,2150,2210,2239,2270,2299,2329,2388,2419,2448,2478], 419)
const x13 = [2059,2089,2118,2148,2207,2237,2267,2297,2327,2384,2414,2444,2474]
addRow('B-S', [13,12,11,10,9,8,7,6,5,4,3,2,1], x13, 491)
addRow('B-R', [12,11,10,9,8,7,6,5,4,3,2,1], [2059,2089,2118,2208,2238,2267,2297,2327,2384,2414,2444,2474], 519)
addRow('B-Q', [13,12,11,10,9,8,7,6,5,4,3,2,1], x13, 591)
addRow('B-P', [13,12,11,10,9,8,7,6,5,4,3,2,1], x13, 619)
addRow('B-N', [12,11,10,9,8,7,6,5,4,3,2,1], [2059,2089,2118,2207,2238,2267,2297,2386,2416,2446,2476,2506], 691)

// Basic Artbooth · Level 1, Hall 6. Each row has its own coordinates because the sections are offset.
const n28 = Array.from({length: 28}, (_, i) => 28 - i)
const n13 = Array.from({length: 13}, (_, i) => 13 - i)
const n12 = Array.from({length: 12}, (_, i) => 12 - i)
addRow('B-M', n28, [1532,1562,1591,1621,1651,1681,1770,1800,1830,1860,1889,1919,1949,1979,2038,2068,2098,2128,2158,2218,2247,2277,2306,2336,2396,2426,2456,2486], 869)
addRow('B-L', n28, [1532,1562,1591,1621,1681,1711,1740,1770,1801,1860,1889,1919,1949,1979,2039,2068,2098,2128,2157,2218,2247,2277,2307,2336,2396,2426,2456,2486], 936)
addRow('B-K', n28, [1532,1562,1591,1621,1681,1710,1740,1770,1800,1860,1889,1919,1949,1979,2038,2068,2098,2128,2158,2218,2247,2277,2307,2336,2396,2426,2455,2486], 964)
addRow('B-J', n28, [1532,1562,1591,1621,1681,1711,1740,1770,1800,1860,1889,1920,1949,1979,2038,2068,2098,2128,2157,2217,2247,2277,2306,2336,2396,2426,2455,2486], 1033)
addRow('B-H', n28, [1532,1562,1591,1621,1681,1711,1740,1770,1801,1860,1889,1919,1949,1979,2038,2068,2098,2128,2157,2217,2247,2276,2306,2336,2396,2426,2456,2486], 1061)
addRow('B-G', n28, [1532,1562,1591,1621,1681,1711,1740,1770,1800,1860,1889,1919,1949,1979,2038,2068,2098,2128,2157,2217,2247,2277,2306,2336,2396,2426,2456,2486], 1130)
addRow('B-F', n28, [1532,1562,1591,1621,1681,1711,1740,1770,1801,1860,1889,1919,1949,1979,2038,2068,2098,2128,2157,2218,2247,2276,2306,2336,2396,2426,2455,2486], 1158)
addRow('B-E', n13, [2066,2096,2126,2155,2215,2245,2274,2304,2334,2392,2421,2451,2481], 1230)
addRow('B-D', n12, [2066,2096,2125,2215,2244,2274,2304,2334,2392,2422,2451,2481], 1258)
addRow('B-C', n13, [2066,2096,2125,2155,2215,2244,2274,2304,2334,2392,2422,2451,2481], 1330)
addRow('B-B', n13, [2066,2096,2126,2155,2215,2244,2274,2304,2334,2392,2422,2451,2481], 1358)
addRow('B-A', n12, [2066,2096,2126,2215,2244,2274,2304,2394,2424,2454,2483,2513], 1430)

function catalogueBoothCodes(value: string) {
  const match = value.match(/^([PB])-([A-Z])(\d{2})(?:-(\d{2}))?$/i)
  if (!match) return []
  const [, region, letter, firstValue, lastValue] = match
  const first = Number(firstValue)
  const last = Number(lastValue ?? firstValue)
  return Array.from({ length: last - first + 1 }, (_, index) => `${region.toUpperCase()}-${letter.toUpperCase()}${String(first + index).padStart(2, '0')}`)
}

export function ComicFiesta2026Floorplan({ entries }: { entries: readonly CatalogueEntry[] }) {
  const entryByBooth = new Map<string, CatalogueEntry>()
  for (const entry of entries) {
    for (const booth of catalogueBoothCodes(entry.booth)) entryByBooth.set(booth, entry)
  }
  const mappedKeys = new Set(spots.map((spot) => spot.booth))
  const unplacedEntries = entries.filter((entry) => {
    const codes = catalogueBoothCodes(entry.booth)
    return codes.length === 0 || codes.some((code) => !mappedKeys.has(code))
  })

  return (
    <div className="rounded-2xl border border-border bg-white shadow-sm">
      <div data-floorplan-canvas className="relative aspect-[2684/1505] w-full">
        <Image
          src="/events/comic-fiesta-2026-floorplan.webp"
          alt="Comic Fiesta 2026 floorplan showing Premium and Basic Artbooths on Level 3 and Level 1, plus cosplay booths"
          fill
          sizes="(max-width: 1152px) 100vw, 1152px"
          className="object-fill"
        />
        <svg viewBox="0 0 2684 1505" preserveAspectRatio="none" className="absolute inset-0 size-full" role="group" aria-label="Interactive Comic Fiesta 2026 artbooth map">
          <path
            d="M311 826 H1127 V1178 H311 Z M383 789 H481 V826 H383 Z M666 771 H774 V826 H666 Z M966 789 H1063 V826 H966 Z"
            fill="#64748b"
            fillOpacity="0.78"
            fillRule="evenodd"
            pointerEvents="none"
            aria-label="Cosplay booth area unavailable"
          />
          {spots.map((spot) => {
            const entry = entryByBooth.get(spot.booth)
            return entry ? (
              <a key={spot.booth} href={`/events/${entry.eventSlug}/catalogues/${entry.id}`} aria-label={`${spot.booth}: ${entry.artistName}, open catalogue`}>
                <title>{`${spot.booth} · ${entry.artistName} — open catalogue`}</title>
                <rect x={spot.x} y={spot.y} width={spot.width ?? 22} height={spot.height ?? 22} rx="2" className="fill-amber-300/30 stroke-amber-100 transition-colors hover:fill-amber-300/75 focus:fill-amber-300/75" strokeWidth="2" />
              </a>
            ) : null
          })}
        </svg>
      </div>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border px-4 py-3 text-sm text-muted-foreground">
        <span className="inline-flex items-center gap-2"><span className="size-3 rounded-sm border-2 border-amber-200 bg-amber-300/40" aria-hidden="true" /> Catalogue listed — click a highlighted booth</span>
        <span className="inline-flex items-center gap-2"><span className="size-3 rounded-sm bg-slate-500/80" aria-hidden="true" /> Cosplay booth area not mapped</span>
        <span>Connected booth ranges highlight each included tile and open the same catalogue.</span>
      </div>
      {unplacedEntries.length > 0 && (
        <section aria-label="Catalogue listings without matching floorplan labels" className="border-t border-border px-4 py-4">
          <h3 className="font-bold">Catalogue listings not labeled on this floorplan</h3>
          <p className="mt-1 text-sm text-muted-foreground">These archive booth numbers do not appear on the supplied map, so they are listed here without a guessed position.</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {unplacedEntries.map((entry) => (
              <li key={entry.id}>
                <a href={`/events/${entry.eventSlug}/catalogues/${entry.id}`} className="inline-flex rounded-full border border-border bg-card px-3 py-1.5 text-sm font-medium hover:border-primary hover:text-primary">
                  {entry.booth} · {entry.artistName}
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}
