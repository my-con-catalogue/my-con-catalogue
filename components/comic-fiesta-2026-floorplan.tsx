import Image from 'next/image'
import type { CatalogueEntry } from '@/lib/queries'

type BoothSpot = { booth: string; x: number; y: number; width?: number; height?: number }

const spots: BoothSpot[] = []
const add = (booth: string, x: number, y: number, width?: number, height?: number) => spots.push({ booth, x, y, width, height })
const addVertical = (prefix: string, numbers: number[], x: number, startY: number, step: number) => {
  numbers.forEach((number, index) => add(`${prefix}${String(number).padStart(2, '0')}`, x, startY + index * step))
}
const addPremiumBallroomColumn = (letter: string, leftX: number, rightX: number, capacity: 18 | 20) => {
  const leftNumbers = Array.from({ length: capacity / 2 }, (_, index) => capacity - index)
  const rightNumbers = Array.from({ length: capacity / 2 }, (_, index) => index + 1)
  for (const [columnX, numbers] of [[leftX, leftNumbers], [rightX, rightNumbers]] as const) {
    numbers.forEach((number, index) => {
      const row = index
      add(`P-${letter}${String(number).padStart(2, '0')}`, columnX, 165 + row * 25 + (row >= 5 ? 12 : 0))
    })
  }
}

// Premium Artbooth · Level 3, Grand Ballroom. Each location matches one
// numbered tile in the source plan; connected catalogue ranges reuse one link.
addVertical('P-M', Array.from({ length: 11 }, (_, index) => index + 1), 77, 134, 24)
addPremiumBallroomColumn('L', 136, 160, 20)
addPremiumBallroomColumn('K', 218, 242, 18)
addPremiumBallroomColumn('J', 298, 322, 20)
addPremiumBallroomColumn('H', 379, 403, 20)
addPremiumBallroomColumn('G', 460, 484, 20)
addPremiumBallroomColumn('F', 541, 565, 20)
addPremiumBallroomColumn('E', 622, 646, 20)
addPremiumBallroomColumn('D', 703, 727, 20)
addPremiumBallroomColumn('C', 784, 808, 18)
addPremiumBallroomColumn('B', 865, 889, 20)
addVertical('P-A', Array.from({ length: 9 }, (_, index) => index + 1), 932, 177, 24)

// Premium Artbooth · Level 3, Hall 7.
const addPremiumHallRow = (letter: string, x: number, y: number, topCount: number, bottomCount = topCount) => {
  for (let number = 1; number <= topCount; number++) add(`P-${letter}${String(number).padStart(2, '0')}`, x + (number - 1) * 26, y, 25, 24)
  for (let index = 0; index < bottomCount; index++) {
    const number = topCount + bottomCount - index
    add(`P-${letter}${String(number).padStart(2, '0')}`, x + index * 26, y + 25, 25, 24)
  }
}
for (let number = 1; number <= 5; number++) add(`P-X${String(number).padStart(2, '0')}`, 1112 + (number - 1) * 26, 120, 25, 25)
for (let number = 6; number <= 9; number++) add(`P-X${String(number).padStart(2, '0')}`, 1382 + (number - 6) * 26, 120, 25, 25)
for (let number = 10; number <= 11; number++) add(`P-X${String(number).padStart(2, '0')}`, 1593 + (number - 10) * 26, 120, 25, 25)
addPremiumHallRow('W', 1124, 188, 5)
addPremiumHallRow('T', 1288, 188, 6)
addPremiumHallRow('Q', 1468, 188, 4)
addPremiumHallRow('V', 1098, 279, 6)
addPremiumHallRow('S', 1288, 279, 6)
addPremiumHallRow('P', 1468, 279, 4)
addPremiumHallRow('U', 1098, 372, 6) // P-U01–12, including corrected P-U05–10 listings.
addPremiumHallRow('R', 1288, 372, 6)
addPremiumHallRow('N', 1468, 372, 4) // P-N stops at 08; P-P is its own eight-booth block.

// Basic Artbooth · Level 3, Hall 7. Numbers run from left to right as printed.
const addBasicHallRow = (letter: string, y: number, numberGroups: Array<{ first: number; last: number; x: number }>) => {
  for (const group of numberGroups) {
    const direction = group.first >= group.last ? -1 : 1
    const count = Math.abs(group.last - group.first) + 1
    for (let index = 0; index < count; index++) {
      const number = group.first + direction * index
      add(`B-${letter}${String(number).padStart(2, '0')}`, group.x + index * 29, y, 27, 21)
    }
  }
}
const basic21Groups = [
  { first: 21, last: 15, x: 1791 }, { first: 14, last: 10, x: 2060 },
  { first: 9, last: 5, x: 2242 }, { first: 4, last: 1, x: 2420 },
]
const basic13Groups = [
  { first: 13, last: 10, x: 2057 }, { first: 9, last: 5, x: 2242 }, { first: 4, last: 1, x: 2420 },
]
addBasicHallRow('Z', 129, [
  { first: 19, last: 18, x: 1850 }, { first: 17, last: 11, x: 1950 },
  { first: 10, last: 5, x: 2192 }, { first: 4, last: 1, x: 2418 },
])
for (const [letter, y] of [['Y', 194], ['X', 225], ['W', 293], ['V', 324], ['U', 393], ['T', 424]] as const) addBasicHallRow(letter, y, basic21Groups)
addBasicHallRow('S', 490, basic13Groups)
addBasicHallRow('R', 521, [
  { first: 12, last: 10, x: 2057 }, { first: 9, last: 5, x: 2242 }, { first: 4, last: 1, x: 2420 },
])
addBasicHallRow('Q', 588, basic13Groups)
addBasicHallRow('P', 620, basic13Groups)
addBasicHallRow('N', 690, [
  { first: 12, last: 10, x: 2057 }, { first: 9, last: 6, x: 2242 }, { first: 5, last: 1, x: 2385 },
])

// Basic Artbooth · Level 1, Hall 6. Booth-number groups and gaps follow the art.
const row28Xs = [
  ...[1530, 1557, 1584, 1611], ...[1680, 1707, 1734, 1761, 1788],
  ...[1846, 1873, 1900, 1927, 1954], ...[2042, 2069, 2096, 2123, 2150],
  ...[2239, 2266, 2293, 2320, 2347], ...[2414, 2441, 2468, 2495],
]
const row28M = [
  ...[1533, 1560, 1587, 1614, 1641, 1668], ...[1765, 1792, 1819, 1846, 1873, 1900, 1927, 1954],
  ...[2044, 2071, 2098, 2125, 2152], ...[2248, 2275, 2302, 2329, 2356, 2383, 2410, 2437, 2464],
]
const row13Xs = [...[2057, 2084, 2111, 2138], ...[2242, 2269, 2296, 2323, 2350], ...[2414, 2441, 2468, 2495]]
const row12Xs = [...[2057, 2084, 2111], ...[2242, 2269, 2296, 2323], ...[2385, 2412, 2439, 2466, 2493]]
const addBasicLevel1Row = (letter: string, y: number, xs: number[]) => {
  const count = xs.length
  xs.forEach((x, index) => add(`B-${letter}${String(count - index).padStart(2, '0')}`, x, y, 27, 21))
}
addBasicLevel1Row('M', 868, row28M)
for (const [letter, y] of [['L', 934], ['K', 967], ['J', 1034], ['H', 1067], ['G', 1136], ['F', 1169]] as const) addBasicLevel1Row(letter, y, row28Xs)
addBasicLevel1Row('E', 1228, row13Xs)
addBasicLevel1Row('D', 1260, row12Xs)
addBasicLevel1Row('C', 1330, row13Xs)
addBasicLevel1Row('B', 1362, row13Xs)
addBasicLevel1Row('A', 1430, row12Xs)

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
